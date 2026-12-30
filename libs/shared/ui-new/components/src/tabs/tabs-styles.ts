import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const rootStyles = tv({ base: 'font-body text-default' });

/** The tabs stay in one row. When there is no space, the row scrolls and the page does not. */
export const listStyles = tv({
  base: 'relative flex gap-1 overflow-x-auto overscroll-x-contain border-b border-default pb-1.5 [scrollbar-width:thin]',
});

/**
 * The scroll margin keeps a part of the next tab visible, so that a user sees that the row continues. The row cuts off everything outside
 * it, so the focus ring is inside the tab.
 */
export const tabStyles = tv({
  base: [
    'inline-flex min-h-[calc(var(--spacing-control)*0.8)] shrink-0 cursor-pointer scroll-mx-8 items-center justify-center gap-inline',
    'rounded-control px-[calc(var(--spacing-control-x)*0.75)] font-control text-label font-medium whitespace-nowrap text-muted select-none',
    '[&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
    'transition-colors duration-quick ease-standard hover:not-data-active:bg-highlight hover:not-data-active:text-default',
    'data-active:bg-selected data-active:text-on-selected data-active:[--color-focus:currentcolor]',
    '[--focus-offset:calc(var(--focus-width)*-1)] focus-visible:focus-ring data-disabled:pointer-events-none data-disabled:opacity-50',
    'pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]',
  ],
});

/** The line is a border and not a background, because the high contrast mode of Windows removes backgrounds. */
export const indicatorStyles = tv({
  base: [
    'absolute bottom-0 left-(--active-tab-left) w-(--active-tab-width) border-b-2 border-primary',
    'transition-[left,width] duration-moderate ease-standard',
  ],
});

export const panelStyles = tv({ base: 'mt-surface rounded-surface focus-visible:focus-ring' });
