import { createTV } from 'tailwind-variants/config';

/** `tv` must know the names of our role tokens. Without them, it keeps both classes when a product replaces one of ours. */
export const tv = createTV({
  twMergeConfig: {
    extend: {
      theme: {
        font: ['body', 'heading', 'control'],
        'font-weight': ['prominent'],
        text: ['title', 'heading', 'body', 'label', 'caption'],
        leading: ['body'],
        container: ['page', 'reading'],
        tracking: ['heading'],
        radius: ['control', 'surface'],
        shadow: ['control', 'control-pressed', 'popup', 'raised'],
        spacing: ['control', 'control-x', 'inline', 'surface', 'gutter', 'section', 'press', 'icon'],
        ease: ['standard'],
      },
      classGroups: {
        duration: [{ duration: ['quick', 'moderate'] }],
        'stroke-w': [{ stroke: ['icon'] }],
        'outline-style': ['focus-ring'],
      },
    },
  },
});
