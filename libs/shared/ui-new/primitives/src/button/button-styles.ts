import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const buttonStyles = tv({
  base: [
    'inline-flex max-w-full cursor-pointer items-center justify-center gap-inline border border-transparent text-center select-none',
    'rounded-control font-control font-medium [&_svg]:size-4 [&_svg]:shrink-0',
    'transition-[background-color,border-color,color,box-shadow,translate] duration-quick ease-standard active:translate-y-press',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    'data-disabled:pointer-events-none data-disabled:opacity-50 pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]',
  ],
  variants: {
    variant: {
      primary: 'bg-primary text-on-primary shadow-control hover:bg-primary/90 active:shadow-control-pressed',
      secondary: 'border-default bg-surface-raised text-default shadow-control hover:bg-surface-muted active:shadow-control-pressed',
      ghost: 'text-default hover:bg-surface-muted',
      danger: 'bg-danger text-on-danger shadow-control hover:bg-danger/90 active:shadow-control-pressed',
    },
    size: {
      sm: 'min-h-[calc(var(--spacing-control)*0.8)] px-[calc(var(--spacing-control-x)*0.75)] text-sm',
      md: 'min-h-control px-control-x text-sm',
      lg: 'min-h-[calc(var(--spacing-control)*1.2)] px-[calc(var(--spacing-control-x)*1.5)] text-base',
      icon: 'size-control text-sm',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});
