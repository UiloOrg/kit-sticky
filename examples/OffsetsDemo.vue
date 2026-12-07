<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky :offset-top="16" :z-index="5">
        <div class="demo-header">吸顶并留出 16px 偏移</div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 14" :key="index">
          内容第 {{ index }} 行，标题吸附后与容器顶部保持距离。
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: min(100%, var(--uilo-size-360));
}

.demo-scroll {
  height: var(--uilo-size-220);
  overflow: auto;
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  box-shadow: var(--uilo-shadow-sm);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
