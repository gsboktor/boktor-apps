/** The look of every list that opens in a popup. `Menu` and `Select` use it, so that their lists look the same. */
import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const popupListPositionerStyles = tv({ base: 'z-50 outline-none' });

/** The minimum width is the width of the trigger, but the list never becomes wider than the screen. A long list scrolls inside the popup. */
export const popupListStyles = tv({
  base: [
    'max-h-(--available-height) max-w-[min(20rem,var(--available-width))] min-w-[min(max(10rem,var(--anchor-width)),var(--available-width))]',
    'origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-surface border border-default bg-surface-raised p-1.5',
    'font-body text-default shadow-popup outline-none transition-[opacity,scale] duration-quick ease-standard',
    'data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
  ],
});

/**
 * The corners follow the corners of the popup. An item that is chosen and highlighted keeps its color and gets a ring inside. The ring
 * has the color of the text, because the focus color of a theme can be equal to the color of a chosen item.
 */
export const popupListItemStyles = tv({
  base: [
    'flex min-h-[calc(var(--spacing-control)*0.8)] cursor-pointer items-center gap-inline px-2.5 py-1 text-label outline-none select-none',
    'scroll-my-1.5 rounded-[calc(var(--radius-surface)-0.375rem)] not-first:mt-0.5 pointer-coarse:min-h-[44px]',
    '[&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
    'data-highlighted:not-data-checked:not-data-selected:bg-highlight data-disabled:cursor-default data-disabled:opacity-50',
    'data-checked:bg-selected data-checked:text-on-selected data-selected:bg-selected data-selected:text-on-selected',
    '[--color-focus:currentcolor] [--focus-offset:calc(var(--focus-width)*-1)]',
    'data-checked:data-highlighted:focus-ring data-selected:data-highlighted:focus-ring',
  ],
});

/** It keeps its space while the item is not chosen, so that the width of the list does not change. */
export const popupListIndicatorStyles = tv({ base: 'invisible ml-auto data-checked:visible data-selected:visible' });

export const popupListGroupLabelStyles = tv({ base: 'px-2.5 py-1.5 text-caption font-medium text-muted' });

export const popupListSeparatorStyles = tv({ base: '-mx-1.5 my-1.5 border-t border-default' });
