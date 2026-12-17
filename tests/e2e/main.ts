import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FixedDemo from '../../examples/FixedDemo.vue';
import TargetDemo from '../../examples/TargetDemo.vue';

import StickyCoverageDemo from './StickyCoverageDemo.vue';

createApp(BasicDemo).mount('#app');

if (new URLSearchParams(window.location.search).has('coverage')) {
  for (const [id, component] of [
    ['fixed', FixedDemo],
    ['target', TargetDemo],
    ['sticky-coverage', StickyCoverageDemo],
  ] as const) {
    const container = document.createElement('div');
    container.id = id;
    document.body.appendChild(container);
    createApp(component).mount(container);
  }
}
