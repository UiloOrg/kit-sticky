<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';
</script>

<template>
  <div class="demo-gallery">
    <div class="demo-scroll">
      <USticky :offset-top="0">
        <div class="demo-header">Sticky</div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 8" :key="index">Row {{ index }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-scroll {
  width: 320px;
  height: 180px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
}

.demo-header {
  padding: var(--uilo-space-2);
  background: var(--uilo-color-bg-subtle);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}
</style>
