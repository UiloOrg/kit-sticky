import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'USticky',
      slug: 'sticky',
      siteId: 'kit',
      sitePath: 'components/sticky',
      category: { 'zh-CN': '布局', 'en-US': 'Layout' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'StatesDemo',
        'OffsetsDemo',
        'StackDemo',
        'TargetDemo',
        'FixedDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
