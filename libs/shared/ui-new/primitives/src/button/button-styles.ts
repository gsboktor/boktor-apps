import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const buttonStyles = tv({
  base: [
    'inline-flex max-w-full cursor-pointer items-center justify-center gap-2 border border-transparent text-center select-none',
    'rounded-control font-control font-medium [&_svg]:size-4 [&_svg]:shrink-0',
    'transition-[background-color,border-color,color,box-shadow,translate] duration-quick ease-standard active:translate-y-press',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    'data-disabled:pointer-events-none data-disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11',
  ],
  variants: {
    variant: {
      primary: 'bg-primary text-on-primary shadow-control hover:bg-primary/90 active:shadow-control-pressed',
      secondary: 'border-default bg-surface-raised text-default shadow-control hover:bg-surface-muted active:shadow-control-pressed',
      ghost: 'text-default hover:bg-surface-muted',
      danger: 'bg-danger text-on-danger shadow-control hover:bg-danger/90 active:shadow-control-pressed',
    },
    size: {
      sm: 'min-h-8 px-3 text-sm',
      md: 'min-h-control px-4 text-sm',
      lg: 'min-h-12 px-6 text-base',
      icon: 'size-control text-sm',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});
