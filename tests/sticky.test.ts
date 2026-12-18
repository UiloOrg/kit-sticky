import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

import { USticky } from '../src';

afterEach(() => {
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
    expect(content.attributes('style')).toContain('top: calc(calc(12 * var(--uilo-unit))');
    expect(content.attributes('style')).toContain('z-index: 5');
    expect(content.text()).toBe('内容');
  });

  it('禁用时不应用 sticky 样式', () => {
    const wrapper = mount(USticky, { props: { disabled: true } });
    expect(wrapper.find('.u-sticky__content').attributes('style')).toBeUndefined();
  });

  it('强制 sticky 模式不降级为 fixed', () => {
    vi.stubGlobal('CSS', { supports: () => false });
    const wrapper = mount(USticky, { props: { mode: 'sticky', offsetTop: 8 } });
    const style = wrapper.find('.u-sticky__content').attributes('style');
    expect(style).toContain('position: sticky');
    expect(style).toContain('top: calc(calc(8 * var(--uilo-unit))');
  });

  it('不支持 sticky 或强制 fixed 时使用 fixed 兼容模式', async () => {
    vi.stubGlobal('CSS', { supports: () => false });
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;';
    for (let i = 0; i < 8; i++) {
      host.appendChild(
        Object.assign(document.createElement('p'), {
          textContent: `行${i}`,
          style: 'height:40px;margin:0;',
        }),
      );
    }
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode: 'auto', offsetTop: 8 },
      slots: { default: () => '标题' },
      attachTo: host,
    });
    host.insertBefore(wrapper.element, host.firstChild);
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(wrapper.find('.u-sticky__content').attributes('style')).toContain('position: fixed');
    expect(wrapper.find('.u-sticky__placeholder').exists()).toBe(true);
  });

  it('吸附状态变化发出 change', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;';
    for (let i = 0; i < 8; i++) {
      host.appendChild(
        Object.assign(document.createElement('p'), {
          textContent: `行${i}`,
          style: 'height:40px;margin:0;',
        }),
      );
    }
    document.body.appendChild(host);
    const wrapper = mount(USticky, { slots: { default: () => '标题' }, attachTo: host });
    host.insertBefore(wrapper.element, host.firstChild);
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);
    expect(wrapper.find('.u-sticky__content').classes()).toContain('is-stuck');
  });
});

describe('fixed 模式跟随滚动容器', () => {
  const setup = (mode: 'fixed') => {
    const host = document.createElement('div');
    host.style.cssText = 'margin-top:500px;height:200px;overflow:auto;';
    for (let i = 0; i < 10; i++) {
      host.appendChild(
        Object.assign(document.createElement('p'), {
          textContent: `行${i}`,
          style: 'height:40px;margin:0;',
        }),
      );
    }
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode, offsetTop: 0 },
      slots: { default: () => '标题' },
      attachTo: host,
    });
    host.insertBefore(wrapper.element, host.children[1]);
    return { host, wrapper };
  };

  it('内部容器吸顶后元素钉在容器可视区内', async () => {
    const { host, wrapper } = setup('fixed');
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));

    const content = wrapper.find('.u-sticky__content').element.getBoundingClientRect();
    const hostRect = host.getBoundingClientRect();
    expect(wrapper.find('.u-sticky__placeholder').exists()).toBe(true);
    expect(content.top).toBeCloseTo(hostRect.top, 0);
    expect(content.left).toBeCloseTo(hostRect.left, 0);
    expect(content.width).toBeCloseTo(hostRect.width, 0);
  });

  it('容器随页面滚动时元素跟随容器', async () => {
    const { host, wrapper } = setup('fixed');
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));

    window.scrollTo({ top: 200 });
    await new Promise((resolve) => setTimeout(resolve, 200));
    const content = wrapper.find('.u-sticky__content').element.getBoundingClientRect();
    const hostRect = host.getBoundingClientRect();
    expect(content.top).toBeCloseTo(hostRect.top, 0);
    window.scrollTo({ top: 0 });
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  it('接近容器底部时元素被推走', async () => {
    const { host, wrapper } = setup('fixed');
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    const content = wrapper.find('.u-sticky__content').element;
    const bottom = content.getBoundingClientRect().bottom;
    const hostRect = host.getBoundingClientRect();
    expect(bottom).toBeLessThanOrEqual(hostRect.bottom + 1);
  });
});

describe('多粘性元素初始在可视区下方', () => {
  const setupTwo = () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;';
    const mounts: HTMLElement[] = [];
    for (let g = 0; g < 2; g++) {
      const point = document.createElement('div');
      host.appendChild(point);
      mounts.push(point);
      for (let i = 0; i < 8; i++) {
        host.appendChild(
          Object.assign(document.createElement('p'), {
            textContent: `${g === 0 ? 'A' : 'C'}${i}`,
            style: 'height:40px;margin:0;',
          }),
        );
      }
    }
    document.body.appendChild(host);
    const wrappers = mounts.map((point, index) =>
      mount(USticky, {
        props: { offsetTop: index === 0 ? 0 : 22 },
        slots: { default: () => (index === 0 ? '粘性 A' : '粘性 C') },
        attachTo: point,
      }),
    );
    return { host, wrappers };
  };

  it('未滚动时不误判吸附', async () => {
    const { wrappers } = setupTwo();
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(wrappers[1].find('.u-sticky__content').classes()).not.toContain('is-stuck');
    expect(wrappers[1].emitted('change')).toBeUndefined();
  });

  it('滚动到 C 位置才吸附,滚回恢复', async () => {
    const { host, wrappers } = setupTwo();
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(wrappers[1].find('.u-sticky__content').classes()).toContain('is-stuck');
    host.scrollTop = 0;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(wrappers[1].find('.u-sticky__content').classes()).not.toContain('is-stuck');
  });

  it('中途位置 C 保持随流(fixed 跟随不提前钉住)', async () => {
    const { host, wrappers } = setupTwo();
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = 160;
    await new Promise((resolve) => setTimeout(resolve, 200));
    const content = wrappers[1].find('.u-sticky__content').element as HTMLElement;
    expect(content.style.position).not.toBe('fixed');
    expect(content.getBoundingClientRect().top).toBeGreaterThan(
      host.getBoundingClientRect().top + 30,
    );
  });
});

describe('fixed 跟随与容器形状', () => {
  const setupStyled = (extra: string) => {
    const host = document.createElement('div');
    host.style.cssText = `margin-top:500px;height:200px;overflow:auto;${extra}`;
    for (let i = 0; i < 10; i++) {
      host.appendChild(
        Object.assign(document.createElement('p'), {
          textContent: `行${i}`,
          style: 'height:40px;margin:0;',
        }),
      );
    }
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode: 'fixed', offsetTop: 0 },
      slots: { default: () => '标题' },
      attachTo: host,
    });
    host.insertBefore(wrapper.element, host.children[1]);
    return { host, wrapper };
  };

  it('宽度不覆盖滚动条', async () => {
    const { host, wrapper } = setupStyled('width:120px;');
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    const width = (
      wrapper.find('.u-sticky__content').element as HTMLElement
    ).getBoundingClientRect().width;
    expect(width).toBeCloseTo(host.clientWidth, 0);
  });

  it('吸顶时按容器圆角裁剪', async () => {
    const { host, wrapper } = setupStyled('border-radius:8px;');
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    const style = (wrapper.find('.u-sticky__content').element as HTMLElement).style;
    expect(style.clipPath).toContain('round');
    expect(style.clipPath).toContain('8px 8px');
    expect(style.clipPath).toContain('0px 0px');
  });

  it('接近容器底部时改用下圆角', async () => {
    const { host, wrapper } = setupStyled('border-radius:8px;');
    await new Promise((resolve) => setTimeout(resolve, 100));
    // 使 sticky 恰好贴容器底:内容尾部即将滚出
    host.scrollTop = host.scrollHeight - 1;
    await new Promise((resolve) => setTimeout(resolve, 200));
    const style = (wrapper.find('.u-sticky__content').element as HTMLElement).style;
    expect(style.clipPath).toContain('round');
  });
});

describe('吸顶贴合圆角', () => {
  const setupRadius = () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;border-radius:12px;';
    for (let i = 0; i < 10; i++) {
      host.appendChild(
        Object.assign(document.createElement('p'), {
          textContent: `行${i}`,
          style: 'height:40px;margin:0;',
        }),
      );
    }
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { offsetTop: 0 },
      slots: { default: () => '标题' },
      attachTo: host,
    });
    host.insertBefore(wrapper.element, host.firstChild);
    return { host, wrapper };
  };

  it('吸顶时上角使用容器圆角', async () => {
    const { host, wrapper } = setupRadius();
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(
      (wrapper.find('.u-sticky__content').element as HTMLElement).style.borderRadius,
    ).toContain('12px');
  });

  it('滚回后清除自身圆角', async () => {
    const { host, wrapper } = setupRadius();
    await new Promise((resolve) => setTimeout(resolve, 100));
    host.scrollTop = host.scrollHeight;
    await new Promise((resolve) => setTimeout(resolve, 200));
    host.scrollTop = 0;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect((wrapper.find('.u-sticky__content').element as HTMLElement).style.borderRadius).toBe('');
  });
});

describe('吸附线与圆角贴合规则', () => {
  it('第二粘性元素在其吸顶线处触发,而非容器顶', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;';
    const mounts: HTMLElement[] = [];
    for (let g = 0; g < 2; g++) {
      const point = document.createElement('div');
      host.appendChild(point);
      mounts.push(point);
      for (let i = 0; i < 8; i++) {
        host.appendChild(
          Object.assign(document.createElement('p'), {
            textContent: `${g === 0 ? 'A' : 'C'}${i}`,
            style: 'height:40px;margin:0;',
          }),
        );
      }
    }
    document.body.appendChild(host);
    const wrappers = mounts.map((point, index) =>
      mount(USticky, {
        props: { offsetTop: index === 0 ? 0 : 22 },
        slots: { default: () => (index === 0 ? '粘性 A' : '粘性 C') },
        attachTo: point,
      }),
    );
    await new Promise((resolve) => setTimeout(resolve, 100));
    const state = () => wrappers[1].find('.u-sticky__content').classes().includes('is-stuck');
    // C 吸顶线 = 容器顶 + 22;C1 顶在线上方(未到)时不吸附
    host.scrollTop = 280;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(state()).toBe(false);
    host.scrollTop = 330;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(state()).toBe(true);
  });
});

describe('USticky 视口与圆角边界', () => {
  it('视口 fixed 模式按视口定位并响应窗口 resize', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;top:0;left:0;width:200px;height:100px;overflow:visible;';
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode: 'fixed', offsetTop: '8px', zIndex: 7 },
      slots: { default: () => h('div', { style: 'height: 20px;' }, '标题') },
      attachTo: host,
    });
    try {
      await vi.waitFor(() => {
        const content = wrapper.find('.u-sticky__content').element as HTMLElement;
        expect(content.classList.contains('is-stuck')).toBe(true);
        expect(content.style.position).toBe('fixed');
      });
      const content = wrapper.find('.u-sticky__content').element as HTMLElement;
      expect(content.style.top).toContain('8px');
      expect(content.style.zIndex).toBe('7');
      expect(wrapper.emitted('change')?.[0]).toEqual([true]);

      window.dispatchEvent(new Event('resize'));
      expect(content.style.position).toBe('fixed');
    } finally {
      wrapper.unmount();
      host.remove();
    }
  });

  it('fixed 跟随容器且内容铺满高度时四角使用容器圆角', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;border-radius:8px;width:200px;';
    const point = document.createElement('div');
    const spacer = document.createElement('div');
    spacer.style.height = '100px';
    host.appendChild(point);
    host.appendChild(spacer);
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode: 'fixed', offsetTop: 0 },
      slots: { default: () => h('div', { style: 'height: 200px;' }, '铺满') },
      attachTo: point,
    });
    try {
      host.scrollTop = host.scrollHeight;
      host.dispatchEvent(new Event('scroll'));
      await vi.waitFor(() => {
        const content = wrapper.find('.u-sticky__content').element as HTMLElement;
        expect(content.classList.contains('is-stuck')).toBe(true);
        expect(content.style.clipPath).toContain('round');
      });
      expect((wrapper.find('.u-sticky__content').element as HTMLElement).style.clipPath).toContain(
        '8px',
      );
    } finally {
      wrapper.unmount();
      host.remove();
    }
  });

  it('fixed 跟随容器时在底部仅使用下圆角', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:200px;overflow:auto;border-radius:8px;width:200px;';
    const point = document.createElement('div');
    host.appendChild(point);
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { mode: 'fixed', offsetTop: 190 },
      slots: { default: () => h('div', { style: 'height: 20px;' }, '底部') },
      attachTo: point,
    });
    try {
      await vi.waitFor(() => {
        const content = wrapper.find('.u-sticky__content').element as HTMLElement;
        expect(content.classList.contains('is-stuck')).toBe(true);
        expect(content.style.clipPath).toContain('round');
      });
      expect((wrapper.find('.u-sticky__content').element as HTMLElement).style.clipPath).toContain(
        '8px',
      );
    } finally {
      wrapper.unmount();
      host.remove();
    }
  });

  it('target 选择器指向滚动容器并监听滚动', async () => {
    const host = document.createElement('div');
    host.id = `sticky-target-${Math.random().toString(36).slice(2)}`;
    host.style.cssText = 'height:120px;overflow:auto;width:160px;';
    const line = document.createElement('div');
    line.style.cssText = 'height:400px;margin:0;';
    host.appendChild(line);
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { target: `#${host.id}`, offsetTop: 0 },
      slots: { default: () => h('div', { style: 'height: 20px;' }, '标题') },
      attachTo: host,
    });
    try {
      host.insertBefore(wrapper.element, host.firstChild);
      host.scrollTop = host.scrollHeight;
      host.dispatchEvent(new Event('scroll'));
      await vi.waitFor(() => {
        expect(wrapper.find('.u-sticky__content').classes()).toContain('is-stuck');
      });
      expect(wrapper.emitted('change')?.[0]).toEqual([true]);
    } finally {
      wrapper.unmount();
      host.remove();
    }
  });

  it('禁用与恢复会停止并重启滚动监听', async () => {
    const host = document.createElement('div');
    host.style.cssText = 'height:120px;overflow:auto;width:160px;';
    const point = document.createElement('div');
    host.appendChild(point);
    const line = document.createElement('div');
    line.style.cssText = 'height:400px;margin:0;';
    host.appendChild(line);
    document.body.appendChild(host);
    const wrapper = mount(USticky, {
      props: { target: host, offsetTop: 0 },
      slots: { default: () => h('div', { style: 'height: 20px;' }, '标题') },
      attachTo: point,
    });
    try {
      await wrapper.setProps({ disabled: true });
      const content = wrapper.find('.u-sticky__content').element as HTMLElement;
      expect(content.style.position).toBe('');
      expect(content.classList.contains('is-stuck')).toBe(false);
      await wrapper.setProps({ disabled: false });
      host.scrollTop = host.scrollHeight;
      host.dispatchEvent(new Event('scroll'));
      await vi.waitFor(() => {
        expect(wrapper.find('.u-sticky__content').classes()).toContain('is-stuck');
      });
    } finally {
      wrapper.unmount();
      host.remove();
    }
  });
});
