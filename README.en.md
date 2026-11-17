# USticky Sticky

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Sticky container based on CSS sticky and IntersectionObserver with offset, z-index, scroll container and state events.

- Category：Layout
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-sticky
```

Import styles：

```ts
import '@uilo/kit-sticky/style.css';
```

## Usage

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

## API

### Props

| Prop         | Type      | Default      | Description                 |
| ------------ | --------- | ------------ | --------------------------- |
| `offsetTop?` | `number   | string`      | `0`                         | Offset from the top (numbers are px).                           |
| `zIndex?`    | `number`  | `—`          | Stacking order when stuck.  |
| `disabled?`  | `boolean` | `false`      | Whether sticky is disabled. |
| `target?`    | `string   | HTMLElement` | `—`                         | Scroll container selector or element; defaults to the viewport. |

### Events

| Event    | Payload            | Description                           |
| -------- | ------------------ | ------------------------------------- |
| `change` | `[stuck: boolean]` | Emitted when the stuck state changes. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | Content.    |

## Examples

- `BasicDemo.en-US.vue`: Sticky inside a scroll container
