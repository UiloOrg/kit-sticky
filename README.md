# USticky Sticky

English | [简体中文](https://github.com/UiloOrg/kit-sticky/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Sticky container based on CSS sticky and IntersectionObserver with offset, z-index, scroll container and state events.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-sticky](https://github.com/UiloOrg/kit-sticky)
- Documentation：[uilo.dev/components/sticky](https://uilo.dev/components/sticky)

## Install

```bash
pnpm add @uilo/kit-sticky
```

## Usage

```ts
import { USticky } from '@uilo/kit-sticky';
```

## Examples

### Sticky inside a scroll container

```vue
<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky :offset-top="0">
        <div class="demo-header">Sticky header</div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 12" :key="index">
          Row {{ index }} — scroll down to see the sticky header.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: 360px;
}

.demo-scroll {
  height: 220px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Stuck state feedback

```vue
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
  width: 360px;
}

.demo-scroll {
  height: 220px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: 1px solid var(--uilo-color-border-default);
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
```

### Offset and stacking

```vue
<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky :offset-top="16" :z-index="5">
        <div class="demo-header">Sticky header with 16px offset</div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 14" :key="index">
          Row {{ index }} — the header keeps a gap from the container top while stuck.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: 360px;
}

.demo-scroll {
  height: 220px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  box-shadow: var(--uilo-shadow-sm);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Alternating sticky blocks

```vue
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
      <USticky ref="stickyA" :offset-top="0" @change="(value) => (stuckA = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckA }">Sticky A</div>
      </USticky>
      <p v-for="index in 10" :key="`a-${index}`">Plain content A{{ index }}</p>
      <USticky :offset-top="offsetC" @change="(value) => (stuckC = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckC }">Sticky C</div>
      </USticky>
      <p v-for="index in 10" :key="`c-${index}`">Plain content C{{ index }}</p>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: 360px;
}

.demo-scroll {
  height: 220px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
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
  border-bottom: 1px solid var(--uilo-color-border-default);
  transition: background-color 0.2s ease;
}

.demo-header.is-stuck {
  background: var(--uilo-color-brand-100);
}
</style>
```

### Scroll target

```vue
<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';

const sections = [
  { id: 'sticky-target-a', title: 'Group 1 header' },
  { id: 'sticky-target-b', title: 'Group 2 header' },
  { id: 'sticky-target-c', title: 'Group 3 header' },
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
          {{ section.title }} row {{ index }} — headers stack in turn while scrolling.
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo-sticky {
  width: 360px;
}

.demo-scroll {
  height: 260px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-section {
  padding-bottom: var(--uilo-space-3);
}

.demo-header {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-weight: var(--uilo-font-weight-medium);
  background: var(--uilo-color-bg-subtle);
  border-bottom: 1px solid var(--uilo-color-border-default);
}

.demo-section p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Fixed mode fallback

```vue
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
  width: 360px;
}

.demo-scroll {
  height: 220px;
  overflow: auto;
  border: 1px solid var(--uilo-color-border-default);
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
  border-bottom: 1px solid var(--uilo-color-border-default);
  transition: background-color 0.2s ease;
}

.demo-header.is-stuck {
  background: var(--uilo-color-brand-100);
}
</style>
```

## API

### Props

| Prop         | Type                    | Default  | Description                                                                                                                                                                                                               |
| ------------ | ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `offsetTop?` | `number \| string`      | `0`      | Offset from the top (numbers are px).                                                                                                                                                                                     |
| `zIndex?`    | `number`                | `—`      | Stacking order when stuck.                                                                                                                                                                                                |
| `disabled?`  | `boolean`               | `false`  | Whether sticky is disabled.                                                                                                                                                                                               |
| `target?`    | `string \| HTMLElement` | `—`      | Scroll container selector or element; defaults to the viewport.                                                                                                                                                           |
| `mode?`      | `StickyMode`            | `'auto'` | Sticky strategy: auto prefers CSS sticky and falls back to fixed; can force either mode. With fixed, viewport targets pin to the viewport and scroll-container targets follow the container's visible area via transform. |

### Events

| Event    | Payload            | Description                           |
| -------- | ------------------ | ------------------------------------- |
| `change` | `[stuck: boolean]` | Emitted when the stuck state changes. |

### Exposed API

| Method       | Type                  | Description              |
| ------------ | --------------------- | ------------------------ |
| `stuck`      | `boolean`             | Whether currently stuck. |
| `contentRef` | `HTMLElement \| null` | Content element.         |

### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Content.    |

### Type definitions

#### `StickyMode`

Sticky implementation mode.

```ts
'auto' | 'sticky' | 'fixed';
```
