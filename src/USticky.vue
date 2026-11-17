<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './sticky.types';

const props = withDefaults(defineProps<Props>(), {
  offsetTop: 0,
  disabled: false,
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const sentinelRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const stuck = ref(false);

const offset = computed(() =>
  typeof props.offsetTop === 'number' ? `${props.offsetTop}px` : props.offsetTop,
);

const contentStyle = computed(() =>
  props.disabled
    ? undefined
    : {
        position: 'sticky' as const,
        top: offset.value,
        ...(props.zIndex === undefined ? {} : { zIndex: String(props.zIndex) }),
      },
);

let observer: IntersectionObserver | null = null;

const resolveRoot = (): Element | null => {
  if (typeof props.target === 'string') {
    return document.querySelector(props.target);
  }
  return props.target ?? null;
};

const observe = (): void => {
  observer?.disconnect();
  observer = null;
  if (typeof IntersectionObserver === 'undefined' || !sentinelRef.value) return;
  const root = resolveRoot();
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      const next = !entry.isIntersecting;
      if (next === stuck.value) return;
      stuck.value = next;
      emit('change', next);
    },
    { root, threshold: [0] },
  );
  observer.observe(sentinelRef.value);
};

watch(
  () => [props.target, props.disabled],
  () => {
    if (props.disabled) {
      stuck.value = false;
      observer?.disconnect();
      observer = null;
      return;
    }
    observe();
  },
);

onMounted(() => {
  if (!props.disabled) observe();
});

onBeforeUnmount(() => {
  observer?.disconnect();
  observer = null;
});

defineExpose({ stuck, contentRef });
</script>

<template>
  <div class="u-sticky">
    <div ref="sentinelRef" class="u-sticky__sentinel" aria-hidden="true" />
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
  position: relative;
}

.u-sticky__sentinel {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

.u-sticky__content {
  background: var(--uilo-color-surface-primary, var(--uilo-color-bg-subtle));
}

.u-sticky__content.is-stuck {
  box-shadow: var(--uilo-shadow-sm, none);
}
</style>
