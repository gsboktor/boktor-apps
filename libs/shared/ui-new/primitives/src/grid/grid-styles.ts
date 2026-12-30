import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const gridStyles = tv({
  base: 'grid gap-gutter',
  variants: {
    minColumnWidth: {
      sm: 'grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))]',
      md: 'grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]',
      lg: 'grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))]',
    },
  },
  defaultVariants: { minColumnWidth: 'md' },
});
