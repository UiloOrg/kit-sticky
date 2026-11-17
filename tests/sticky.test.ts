import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import USticky from '../src/USticky.vue';

const callbacks: IntersectionObserverCallback[] = [];

class StubObserver {
  root = null;
  rootMargin = '';
  thresholds = [];
  constructor(callback: IntersectionObserverCallback) {
    callbacks.push(callback);
  }
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

afterEach(() => {
  callbacks.length = 0;
  vi.unstubAllGlobals();
});

describe('USticky', () => {
  it('应用偏移与层级样式', () => {
    const wrapper = mount(USticky, {
      props: { offsetTop: 12, zIndex: 5 },
      slots: { default: () => '内容' },
    });
    const content = wrapper.find('.u-sticky__content');
    expect(content.attributes('style')).toContain('position: sticky');
    expect(content.attributes('style')).toContain('top: 12px');
    expect(content.attributes('style')).toContain('z-index: 5');
    expect(content.text()).toBe('内容');
  });

  it('禁用时不应用 sticky 样式', () => {
    const wrapper = mount(USticky, { props: { disabled: true } });
    expect(wrapper.find('.u-sticky__content').attributes('style')).toBeUndefined();
  });

  it('吸附状态变化发出 change', async () => {
    vi.stubGlobal('IntersectionObserver', StubObserver);
    const wrapper = mount(USticky, { attachTo: document.body });
    await vi.waitFor(() => {
      expect(callbacks.length).toBeGreaterThan(0);
    });
    callbacks[0]?.(
      [{ isIntersecting: false } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
    await vi.waitFor(() => {
      expect(wrapper.emitted('change')?.[0]).toEqual([true]);
    });
    expect(wrapper.find('.u-sticky__content').classes()).toContain('is-stuck');
  });
});
