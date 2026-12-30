import { tv } from '@boktor-apps/shared/ui-new/tokens';

/** The first line of the text and the box have the same height, so they stay aligned when the text has more lines. */
export const labelStyles = tv({
  base: [
    'relative flex w-fit max-w-full cursor-pointer items-start gap-inline py-1 font-body text-label text-default',
    'has-data-disabled:cursor-not-allowed has-data-disabled:text-muted',
    'pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px] pointer-coarse:py-3',
  ],
});

/** A theme can make a control completely round. The limit keeps the box different from a radio button. */
export const rootStyles = tv({
  base: [
    'inline-flex size-5 shrink-0 cursor-pointer items-center justify-center border border-field bg-field text-on-primary',
    'rounded-[min(var(--radius-control),0.375rem)] transition-[background-color,border-color,box-shadow] duration-quick ease-standard',
    'data-checked:bg-primary data-checked:not-aria-invalid:border-primary',
    'data-indeterminate:bg-primary data-indeterminate:not-aria-invalid:border-primary',
    'aria-invalid:border-(color:--text-color-danger) aria-invalid:inset-ring aria-invalid:inset-ring-(color:--text-color-danger)',
    'focus-visible:focus-ring data-disabled:cursor-not-allowed data-disabled:opacity-50',
  ],
});

export const indicatorStyles = tv({
  base: [
    'inline-flex transition-[opacity,scale] duration-quick ease-standard [&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
    'data-ending-style:scale-75 data-ending-style:opacity-0 data-starting-style:scale-75 data-starting-style:opacity-0',
  ],
});
