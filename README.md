# USticky Sticky

English | [简体中文](https://github.com/UiloOrg/kit-sticky/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Sticky container based on CSS sticky and IntersectionObserver with offset, z-index, scroll container and state events.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-sticky](https://github.com/UiloOrg/kit-sticky)

## Install

```bash
pnpm add @uilo/kit-sticky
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

## Examples

- `BasicDemo.en-US.vue`: Sticky inside a scroll container
- `StatesDemo.en-US.vue`: Stuck state feedback
- `OffsetsDemo.en-US.vue`: Offset and stacking
- `StackDemo.en-US.vue`: Alternating sticky blocks
- `TargetDemo.en-US.vue`: Scroll target
- `FixedDemo.en-US.vue`: Fixed mode fallback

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

吸顶实现方式。

```ts
'auto' | 'sticky' | 'fixed';
```
