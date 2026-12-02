import type {
  Props as UStickyProps,
  Emits as UStickyEmits,
  Slots as UStickySlots,
} from './USticky.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USticky?: UiloComponentDefault<UStickyProps, UStickyEmits, UStickySlots>;
  }
}
