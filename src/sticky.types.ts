/** 吸顶实现方式。 */
export type StickyMode = 'auto' | 'sticky' | 'fixed';

/** 吸顶属性。
 * @en Sticky props. */
export interface Props {
  /**
   * 吸顶时距顶部的距离（数字按 px 处理）。
   * @default 0
   * @en Offset from the top (numbers are px).
   */
  offsetTop?: number | string;
  /** 吸顶层级。
   * @en Stacking order when stuck. */
  zIndex?: number;
  /**
   * 是否禁用吸顶。
   * @default false
   * @en Whether sticky is disabled.
   */
  disabled?: boolean;
  /** 滚动容器选择器或元素；默认使用视口。
   * @en Scroll container selector or element; defaults to the viewport. */
  target?: string | HTMLElement;
  /**
   * 吸顶实现方式：自动优先 CSS sticky，不支持时降级为 fixed；也可强制 CSS 或 fixed。
   * fixed 相对视口定位：目标为页面时直接钉在视口；目标为滚动容器时通过 transform 跟随容器可视区。
   * @default 'auto'
   * @en Sticky strategy: auto prefers CSS sticky and falls back to fixed; can force either mode.
   * With fixed, viewport targets pin to the viewport and scroll-container targets follow the
   * container's visible area via transform.
   */
  mode?: StickyMode;
}

/** 吸顶事件。
 * @en Sticky events. */
export interface Emits {
  /** 吸附状态变化。
   * @en Emitted when the stuck state changes. */
  change: [stuck: boolean];
}

/** 吸顶插槽。
 * @en Sticky slots. */
export interface Slots {
  /** 内容。
   * @en Content. */
  default: () => unknown;
}

/** 吸顶暴露。
 * @en Sticky expose. */
export interface Expose {
  /** 当前是否吸附。
   * @en Whether currently stuck. */
  stuck: boolean;
  /** 内容元素。
   * @en Content element. */
  contentRef: HTMLElement | null;
}
