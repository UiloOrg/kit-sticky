<script setup lang="ts">
import { computed, ref } from 'vue';

import { USticky } from '@uilo/kit-sticky';

const stickyA = ref<InstanceType<typeof USticky> | null>(null);
const stuckA = ref(false);
const stuckC = ref(false);
const offsetC = computed(() => stickyA.value?.contentRef?.offsetHeight ?? 0);
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky ref="stickyA" mode="fixed" :offset-top="0" @change="(value) => (stuckA = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckA }">Sticky A (fixed)</div>
      </USticky>
      <p v-for="index in 10" :key="`a-${index}`">Plain content A{{ index }}</p>
      <USticky mode="fixed" :offset-top="offsetC" @change="(value) => (stuckC = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckC }">Sticky C (fixed)</div>
      </USticky>
      <p v-for="index in 10" :key="`c-${index}`">Plain content C{{ index }}</p>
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

.demo-scroll p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
  transition: background-color 0.2s ease;
}

.demo-header.is-stuck {
  background: var(--uilo-color-brand-100);
}
</style>
