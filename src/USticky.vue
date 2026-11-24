<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './sticky.types';

const props = withDefaults(defineProps<Props>(), {
  offsetTop: 0,
  disabled: false,
  mode: 'auto',
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const sentinelRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const stuck = ref(false);
const fixedLeft = ref(0);
const fixedWidth = ref(0);
const contentHeight = ref(0);

const supportsSticky =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('position', 'sticky');

const useFallback = computed(
  () => props.mode === 'fixed' || (props.mode === 'auto' && !supportsSticky),
);

const offset = computed(() =>
  typeof props.offsetTop === 'number' ? `${props.offsetTop}px` : props.offsetTop,
);

const contentStyle = computed(() => {
  if (props.disabled) return undefined;
  const zIndex = props.zIndex === undefined ? {} : { zIndex: String(props.zIndex) };
  const radius = radiusStyle.value ? { borderRadius: radiusStyle.value } : {};
  if (useFallback.value) {
    if (!stuck.value) return undefined;
    if (followMode.value) {
      return {
        position: 'fixed' as const,
        boxSizing: 'border-box' as const,
        ...followStyle.value,
        ...zIndex,
      };
    }
    return {
      position: 'fixed' as const,
      top: offset.value,
      left: `${fixedLeft.value}px`,
      width: `${fixedWidth.value}px`,
      ...radius,
      ...zIndex,
    };
  }
  return { position: 'sticky' as const, top: offset.value, ...radius, ...zIndex };
});

const offsetPx = computed(() => {
  if (typeof props.offsetTop === 'number') return props.offsetTop;
  const parsed = Number.parseFloat(props.offsetTop);
  return Number.isNaN(parsed) ? 0 : parsed;
});

const updateFixedMetrics = (): void => {
  const el = contentRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  fixedLeft.value = rect.left;
  fixedWidth.value = rect.width;
  contentHeight.value = rect.height;
};

let followRoot: Element | null = null;

const followStyle = ref<Record<string, string>>({
  top: '0px',
  left: '0px',
  width: '0px',
  transform: 'translateY(0px)',
});

const containerRadii = (root: Element): [string, string, string, string] => {
  const style = getComputedStyle(root);
  return [
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ];
};

// 占位滚动条会隔开内容与容器右缘弧线,右侧角不参与圆角适配
const hasLayoutScrollbar = (root: Element): boolean => {
  const el = root as HTMLElement;
  return el.clientWidth < el.offsetWidth - el.clientLeft * 2;
};

const edgeRadius = (root: Element, atTop: boolean, atBottom: boolean): string => {
  if (!atTop && !atBottom) return '';
  const [topLeft, topRight, bottomRight, bottomLeft] = containerRadii(root);
  const noScrollbar = !hasLayoutScrollbar(root);
  const rightTop = atTop && noScrollbar ? topRight : '0';
  const rightBottom = atBottom && noScrollbar ? bottomRight : '0';
  const radius =
    atTop && atBottom
      ? `${topLeft} ${rightTop} ${rightBottom} ${bottomLeft}`
      : atTop
        ? `${topLeft} ${rightTop} 0 0`
        : `0 0 ${rightBottom} ${bottomLeft}`;
  return radius === '0 0 0 0' ? '' : radius;
};

const syncFollow = (): void => {
  const root = followRoot;
  const el = contentRef.value;
  if (!root || !el) return;
  const rect = root.getBoundingClientRect();
  const contentTop = rect.top + root.clientTop;
  const pinTop = contentTop + offsetPx.value;
  const pinBottom = contentTop + root.clientHeight - el.offsetHeight;
  const top = Math.min(pinTop, pinBottom);
  // 只有实际贴着容器边(而非贴自身吸顶位)才适配该边圆角
  const atTop = Math.abs(top - contentTop) < 0.5;
  const atBottom = Math.abs(top + el.offsetHeight - (contentTop + root.clientHeight)) < 0.5;
  const radius = edgeRadius(root, atTop, atBottom);
  followStyle.value = {
    top: '0px',
    left: `${rect.left + root.clientLeft}px`,
    width: `${root.clientWidth}px`,
    transform: `translateY(${top}px)`,
    ...(radius === '0' ? {} : { clipPath: `inset(0 0 0 0 round ${radius})` }),
  };
};

const startFollow = (root: Element): void => {
  if (followRoot) stopFollow();
  followRoot = root;
  syncFollow();
};

const stopFollow = (): void => {
  followRoot = null;
  followStyle.value = { top: '0px', left: '0px', width: '0px', transform: 'translateY(0px)' };
};

const followMode = ref(false);

const refreshFallback = (): void => {
  if (!useFallback.value || !stuck.value || props.disabled) {
    followMode.value = false;
    stopFollow();
    return;
  }
  const root = resolveRoot();
  if (root) {
    followMode.value = true;
    updateFixedMetrics();
    startFollow(root);
    return;
  }
  followMode.value = false;
  updateFixedMetrics();
};

const syncFallbackListeners = (): void => {
  window.removeEventListener('resize', updateFixedMetrics);
  if (useFallback.value && !props.disabled) {
    window.addEventListener('resize', updateFixedMetrics, { passive: true });
  }
};
let watchedRoot: Element | null = null;

const findScrollParent = (element: Element | null): Element | null => {
  let current = element?.parentElement ?? null;
  while (current && current !== document.body) {
    const style = getComputedStyle(current);
    if (/(auto|scroll|overlay)/.test(style.overflowY)) return current;
    current = current.parentElement;
  }
  return null;
};

const resolveRoot = (): Element | null => {
  if (typeof props.target === 'string') {
    return document.querySelector(props.target);
  }
  return props.target ?? findScrollParent(sentinelRef.value);
};

const syncStuck = (): void => {
  const sentinel = sentinelRef.value;
  if (!sentinel) return;
  const bounds = watchedRoot?.getBoundingClientRect();
  const rootTop = bounds ? bounds.top : 0;
  // 吸附线是自身吸顶位(容器顶 + 自身 offset),而非容器顶
  const line = rootTop + offsetPx.value;
  const next = sentinel.getBoundingClientRect().top < line;
  if (next === stuck.value) return;
  stuck.value = next;
  refreshFallback();
  emit('change', next);
};

const radiusStyle = ref('');

const syncRadius = (): void => {
  const el = contentRef.value;
  if (!el) return;
  if (!stuck.value || followMode.value || !watchedRoot) {
    radiusStyle.value = '';
    return;
  }
  const er = el.getBoundingClientRect();
  const rr = watchedRoot.getBoundingClientRect();
  const contentTop = rr.top + watchedRoot.clientTop;
  const contentBottom = contentTop + watchedRoot.clientHeight;
  const atTop = Math.abs(er.top - contentTop) < 1;
  const atBottom = Math.abs(er.bottom - contentBottom) < 1;
  radiusStyle.value = edgeRadius(watchedRoot, atTop, atBottom);
};

let radiusFrame = 0;

// 滚动事件时刻 sticky 元素的布局可能尚未重定位,几何是中间态;
// 双 rAF 等浏览器完成 sticky 重定位后再读取,事件时刻的过期值会被覆盖。
const scheduleRadius = (): void => {
  cancelAnimationFrame(radiusFrame);
  radiusFrame = requestAnimationFrame(() => {
    radiusFrame = requestAnimationFrame(() => {
      radiusFrame = 0;
      syncRadius();
    });
  });
};

const handleScroll = (): void => {
  syncStuck();
  if (followRoot) syncFollow();
  scheduleRadius();
};

const handleResize = (): void => {
  syncStuck();
  if (followRoot) syncFollow();
  if (useFallback.value && stuck.value && !followMode.value) updateFixedMetrics();
  scheduleRadius();
};

const startWatching = (): void => {
  stopWatching();
  watchedRoot = resolveRoot();
  watchedRoot?.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize);
  syncStuck();
  scheduleRadius();
};

const stopWatching = (): void => {
  if (watchedRoot) {
    watchedRoot.removeEventListener('scroll', handleScroll);
    watchedRoot = null;
  }
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', handleResize);
};

watch(
  () => [props.target, props.disabled, props.mode],
  () => {
    syncFallbackListeners();
    if (props.disabled) {
      stuck.value = false;
      stopWatching();
      refreshFallback();
      radiusStyle.value = '';
      return;
    }
    startWatching();
    refreshFallback();
  },
);

onMounted(() => {
  syncFallbackListeners();
  if (!props.disabled) {
    startWatching();
    refreshFallback();
  }
});

onBeforeUnmount(() => {
  stopWatching();
  stopFollow();
  cancelAnimationFrame(radiusFrame);
  window.removeEventListener('resize', updateFixedMetrics);
});

defineExpose({ stuck, contentRef });
</script>

<template>
  <div class="u-sticky">
    <div ref="sentinelRef" class="u-sticky__sentinel" aria-hidden="true" />
    <div
      v-if="useFallback && stuck"
      class="u-sticky__placeholder"
      :style="{ height: `${contentHeight}px` }"
      aria-hidden="true"
    />
    <div
      ref="contentRef"
      class="u-sticky__content"
      :class="{ 'is-stuck': stuck }"
      :style="contentStyle"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.u-sticky {
  display: contents;
}

.u-sticky__sentinel {
  width: 0;
  height: 0;
  pointer-events: none;
}

.u-sticky__content {
  background: var(--uilo-color-bg-surface, var(--uilo-color-bg-subtle));
}

.u-sticky__content.is-stuck {
  box-shadow: var(--uilo-shadow-sm, none);
}
</style>
