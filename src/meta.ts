/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'USticky',
  category: 'layout',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '吸顶',
      description:
        '基于 CSS sticky 与 IntersectionObserver 的吸顶容器，支持偏移、层级、滚动容器与状态事件。',
    },
    'en-US': {
      title: 'Sticky',
      description:
        'Sticky container based on CSS sticky and IntersectionObserver with offset, z-index, scroll container and state events.',
    },
  },
} as const;
