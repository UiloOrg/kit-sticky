<script setup lang="ts">
import { ref } from 'vue';

import { USticky, type StickyMode } from '@uilo/kit-sticky';

const disabled = ref(false);
const mode = ref<StickyMode>('fixed');
const target = ref('#cov-target-a');
const mounted = ref(true);
const changeLog = ref('');

const onChange = (stuck: boolean): void => {
  changeLog.value = `${changeLog.value}${stuck ? 'stuck' : 'free'}|`;
};
const toggleDisabled = (): void => {
  disabled.value = !disabled.value;
};
const toggleTarget = (): void => {
  target.value = target.value === '#cov-target-a' ? '#cov-target-b' : '#cov-target-a';
};
const toggleMode = (): void => {
  mode.value = mode.value === 'fixed' ? 'sticky' : 'fixed';
};
const toggleMounted = (): void => {
  mounted.value = !mounted.value;
};
</script>

<template>
  <div id="coverage-sticky" class="coverage-sticky">
    <div id="cov-target-a" class="coverage-scroll">
      <USticky
        v-if="mounted"
        :mode="mode"
        :target="target"
        offset-top="8px"
        :disabled="disabled"
        @change="onChange"
      >
        <div class="coverage-header">响应式吸顶</div>
      </USticky>
      <p v-for="index in 14" :key="`a-${index}`">A 区内容 {{ index }}</p>
    </div>
    <div id="cov-target-b" class="coverage-scroll">
      <p v-for="index in 14" :key="`b-${index}`">B 区内容 {{ index }}</p>
    </div>
    <p class="coverage-change-log">{{ changeLog }}</p>
    <button id="cov-toggle-disabled" type="button" @click="toggleDisabled">禁用切换</button>
    <button id="cov-toggle-target" type="button" @click="toggleTarget">目标切换</button>
    <button id="cov-toggle-mode" type="button" @click="toggleMode">模式切换</button>
    <button id="cov-toggle-mounted" type="button" @click="toggleMounted">卸载切换</button>
  </div>

  <div id="coverage-viewport" class="coverage-viewport">
    <div class="coverage-spacer">页面滚动占位</div>
    <USticky mode="fixed" :offset-top="0" :z-index="10">
      <div class="coverage-header">视口固定吸顶</div>
    </USticky>
    <div class="coverage-tail">
      <p v-for="index in 40" :key="`tail-${index}`">页面底部内容 {{ index }}</p>
    </div>
  </div>

  <div id="coverage-radius" class="coverage-radius-box">
    <USticky mode="fixed" :offset-top="8">
      <div class="coverage-radius-sticky">四角圆角适配</div>
    </USticky>
  </div>

  <div id="coverage-radius-bottom" class="coverage-radius-box coverage-radius-box--bottom">
    <USticky mode="fixed" :offset-top="40">
      <div class="coverage-radius-sticky">底部圆角适配</div>
    </USticky>
  </div>
</template>

<style scoped>
.coverage-sticky,
.coverage-viewport {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: min(100%, var(--uilo-size-360));
}

.coverage-scroll {
  height: var(--uilo-size-160);
  overflow: auto;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.coverage-scroll p,
.coverage-tail p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}

.coverage-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.coverage-spacer {
  height: var(--uilo-size-240);
}

.coverage-radius-box {
  width: var(--uilo-size-240);
  height: var(--uilo-size-40);
  overflow: auto;
  box-sizing: content-box;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
}

.coverage-radius-box--bottom {
  height: var(--uilo-size-72);
}

.coverage-radius-sticky {
  display: flex;
  height: var(--uilo-size-40);
  align-items: center;
  padding: 0 var(--uilo-space-3);
  background: var(--uilo-color-bg-subtle);
}
</style>
