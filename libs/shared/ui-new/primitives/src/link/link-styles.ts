import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const linkStyles = tv({
  base: [
    'text-accent underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:focus-ring',
    '[&_svg]:inline-block [&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
  ],
  variants: {
    isStandalone: {
      true: 'inline-flex w-fit items-center gap-inline font-control text-label pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]',
    },
  },
});
