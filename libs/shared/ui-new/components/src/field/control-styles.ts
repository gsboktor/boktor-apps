import { tv } from '@boktor-apps/shared/ui-new/tokens';

/**
 * The look of every control that takes input, such as a text input or the trigger of a select. The text is at least 16 px on touch,
 * because iOS zooms the page for smaller text.
 */
export const controlStyles = tv({
  base: [
    'min-h-control w-full min-w-0 rounded-control border border-field bg-field px-[calc(var(--spacing-control-x)*0.75)]',
    'font-body text-label text-default placeholder:text-placeholder placeholder:opacity-100',
    'transition-[border-color,box-shadow] duration-quick ease-standard focus-visible:focus-ring',
    'aria-invalid:border-(color:--text-color-danger) aria-invalid:inset-ring aria-invalid:inset-ring-(color:--text-color-danger)',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
    'pointer-coarse:min-h-[44px] pointer-coarse:text-[max(var(--text-body),16px)]',
  ],
});
