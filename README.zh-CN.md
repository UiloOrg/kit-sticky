<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# USticky 吸顶

[English](https://github.com/UiloOrg/kit-sticky/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

基于 CSS sticky 与 IntersectionObserver 的吸顶容器，支持偏移、层级、滚动容器与状态事件。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-sticky](https://github.com/UiloOrg/kit-sticky)
- 文档：[uiloorg.github.io/kit/zh-CN/components/sticky](https://uiloorg.github.io/kit/zh-CN/components/sticky)

## 安装

```bash
pnpm add @uilo/kit-sticky
```

## 使用

```ts
import { USticky } from '@uilo/kit-sticky';
```

## 示例

### 滚动容器内吸顶

```vue
<script setup lang="ts">
import { USticky } from '@uilo/kit-sticky';
</script>

<template>
  <div class="demo-sticky">
    <div class="demo-scroll">
      <USticky :offset-top="0">
        <div class="demo-header">吸顶标题</div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 12" :key="index">内容第 {{ index }} 行，向下滚动查看吸顶效果。</p>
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
  border-bottom: var(--uilo-size-1) solid var(--uilo-color-border-default);
}

.demo-body p {
  margin: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 吸附状态反馈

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
          <span>吸顶标题</span>
          <span class="demo-state" :class="{ 'is-stuck': stuck }">
            {{ stuck ? '已吸附' : '未吸附' }}
          </span>
        </div>
      </USticky>
      <div class="demo-body">
        <p v-for="index in 14" :key="index">
          内容第 {{ index }} 行，吸附状态变化会实时显示在标题内。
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
```

### 偏移与层级

```vue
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
```

### 粘性与内容交错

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
        <div class="demo-header" :class="{ 'is-stuck': stuckA }">粘性 A</div>
      </USticky>
      <p v-for="index in 10" :key="`a-${index}`">非粘性内容 A{{ index }}</p>
      <USticky :offset-top="offsetC" @change="(value) => (stuckC = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckC }">粘性 C</div>
      </USticky>
      <p v-for="index in 10" :key="`c-${index}`">非粘性内容 C{{ index }}</p>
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
```

### 指定滚动容器

```vue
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
```

### fixed 兼容模式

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
        <div class="demo-header" :class="{ 'is-stuck': stuckA }">粘性 A(fixed)</div>
      </USticky>
      <p v-for="index in 10" :key="`a-${index}`">非粘性内容 A{{ index }}</p>
      <USticky mode="fixed" :offset-top="offsetC" @change="(value) => (stuckC = value)">
        <div class="demo-header" :class="{ 'is-stuck': stuckC }">粘性 C(fixed)</div>
      </USticky>
      <p v-for="index in 10" :key="`c-${index}`">非粘性内容 C{{ index }}</p>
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
```

## API

### 属性

| 属性         | 类型                    | 默认值   | 说明                                                                                                                                                                           |
| ------------ | ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `offsetTop?` | `number \| string`      | `0`      | 吸顶时距顶部的距离（数字按 px 处理）。                                                                                                                                         |
| `zIndex?`    | `number`                | `—`      | 吸顶层级。                                                                                                                                                                     |
| `disabled?`  | `boolean`               | `false`  | 是否禁用吸顶。                                                                                                                                                                 |
| `target?`    | `string \| HTMLElement` | `—`      | 滚动容器选择器或元素；默认使用视口。                                                                                                                                           |
| `mode?`      | `StickyMode`            | `'auto'` | 吸顶实现方式：自动优先 CSS sticky，不支持时降级为 fixed；也可强制 CSS 或 fixed。 fixed 相对视口定位：目标为页面时直接钉在视口；目标为滚动容器时通过 transform 跟随容器可视区。 |

### 事件

| 事件     | 参数               | 说明           |
| -------- | ------------------ | -------------- |
| `change` | `[stuck: boolean]` | 吸附状态变化。 |

### 实例方法

| 方法         | 类型                  | 说明           |
| ------------ | --------------------- | -------------- |
| `stuck`      | `boolean`             | 当前是否吸附。 |
| `contentRef` | `HTMLElement \| null` | 内容元素。     |

### 插槽

| 插槽      | 参数 | 说明   |
| --------- | ---- | ------ |
| `default` | —    | 内容。 |

### 类型定义

#### `StickyMode`

吸顶实现方式。

```ts
'auto' | 'sticky' | 'fixed';
```
