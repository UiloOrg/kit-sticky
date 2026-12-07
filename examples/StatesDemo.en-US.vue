<script setup lang="ts">
import { ref } from 'vue';

import { USticky } from '@uilo/kit-sticky';

const stuck = ref(false);
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky :offset-top="0" @change="(value) => (stuck = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuck }">
          <span>Sticky header</span>
          <span class="demo-state" :class="{ 'is-stuck': stuck }">
            {{ stuck ? 'Stuck' : 'Not stuck' }}
          </span>
        </div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 14" :key="index">
          Row {{ index }} — the stuck state updates live inside the header.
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
  transition: background-color 0.2s ease;
}

.demo-header.is-stuck {
  background: var(--uilo-color-brand-100);
}

.demo-state {
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-state.is-stuck {
  background: var(--uilo-color-brand-700);
  color: var(--uilo-color-text-inverse);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
