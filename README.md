# USticky 吸顶

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

基于 CSS sticky 与 IntersectionObserver 的吸顶容器，支持偏移、层级、滚动容器与状态事件。

- 分类：布局
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-sticky
```

按需引入样式：

```ts
import '@uilo/kit-sticky/style.css';
```

## 使用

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

### 属性

| 属性         | 类型      | 默认值       | 说明           |
| ------------ | --------- | ------------ | -------------- |
| `offsetTop?` | `number   | string`      | `0`            | 吸顶时距顶部的距离（数字按 px 处理）。 |
| `zIndex?`    | `number`  | `—`          | 吸顶层级。     |
| `disabled?`  | `boolean` | `false`      | 是否禁用吸顶。 |
| `target?`    | `string   | HTMLElement` | `—`            | 滚动容器选择器或元素；默认使用视口。   |

### 事件

| 事件     | 参数               | 说明           |
| -------- | ------------------ | -------------- |
| `change` | `[stuck: boolean]` | 吸附状态变化。 |

### 插槽

| 插槽      | 说明   |
| --------- | ------ |
| `default` | 内容。 |

## 示例

- `BasicDemo.vue`：基础用法
