<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';

const sections = [
  { id: 'sticky-target-a', title: '第一组标题' },
  { id: 'sticky-target-b', title: '第二组标题' },
  { id: 'sticky-target-c', title: '第三组标题' },
];
</script>

<template>
  <div class="demo-sticky">
    <div id="demo-sticky-scroll" class="demo-scroll">
      <section v-for="section in sections" :key="section.id" class="demo-section">
        <USticky :target="'#demo-sticky-scroll'" :offset-top="0">
          <div class="demo-header">{{ section.title }}</div>
        </USticky>
        <p v-for="index in 10" :key="`${section.id}-${index}`">
          {{ section.title }}内容 {{ index }} 行，滚动时各组标题依次吸附。
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: min(100%, var(--uilo-size-360));
}

.demo-scroll {
  height: calc(260 * var(--uilo-unit));
  overflow: auto;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-section {
  padding-bottom: var(--uilo-space-3);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.demo-section p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
