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
