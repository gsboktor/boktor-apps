import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const stackStyles = tv({
  base: 'flex',
  variants: {
    direction: { column: 'flex-col', row: 'flex-row flex-wrap items-center' },
    gap: { inline: 'gap-inline', surface: 'gap-surface', gutter: 'gap-gutter', section: 'gap-section' },
  },
  defaultVariants: { direction: 'column', gap: 'inline' },
});
