import { tv } from '@boktor-apps/shared/ui-new/tokens';
import { backdropStyles as dialogBackdropStyles } from '../dialog/dialog-styles';

const SAFE_TOP = 'pt-[calc(var(--spacing-surface)+env(safe-area-inset-top))]';
const SAFE_BOTTOM = 'pb-[calc(var(--spacing-surface)+env(safe-area-inset-bottom))]';
const SAFE_LEFT = 'pl-[calc(var(--spacing-surface)+env(safe-area-inset-left))]';
const SAFE_RIGHT = 'pr-[calc(var(--spacing-surface)+env(safe-area-inset-right))]';

const SIDE_PANEL = 'inset-y-0 w-80 max-w-[calc(100%-3rem)]';
const SHEET = 'inset-x-0 mx-auto max-h-[85%] w-full max-w-reading border';

const SWIPE_RELEASE = 'data-ending-style:duration-[calc(var(--drawer-swipe-strength)*var(--transition-duration-moderate))]';

export const backdropStyles = tv({
  extend: dialogBackdropStyles,
  base: ['opacity-[calc(1-var(--drawer-swipe-progress))] data-swiping:duration-0', SWIPE_RELEASE],
});

export const viewportStyles = tv({ base: 'fixed inset-0 z-50 overflow-hidden' });

/** The closed position is 3rem outside the screen, so that the shadow is outside too. */
export const popupStyles = tv({
  base: [
    'absolute flex flex-col overflow-y-auto overscroll-contain border-default bg-surface-raised p-surface text-default outline-none',
    'font-body shadow-raised transition-transform duration-moderate ease-standard data-swiping:select-none',
    SWIPE_RELEASE,
  ],
  variants: {
    swipeDirection: {
      left: [
        `left-0 border-r ${SIDE_PANEL} ${SAFE_TOP} ${SAFE_BOTTOM} ${SAFE_LEFT} [transform:translateX(var(--drawer-swipe-movement-x))]`,
        'data-ending-style:[transform:translateX(calc(-100%-3rem))] data-starting-style:[transform:translateX(calc(-100%-3rem))]',
      ],
      right: [
        `right-0 border-l ${SIDE_PANEL} ${SAFE_TOP} ${SAFE_BOTTOM} ${SAFE_RIGHT} [transform:translateX(var(--drawer-swipe-movement-x))]`,
        'data-ending-style:[transform:translateX(calc(100%+3rem))] data-starting-style:[transform:translateX(calc(100%+3rem))]',
      ],
      up: [
        `top-0 rounded-b-surface border-t-0 ${SHEET} ${SAFE_TOP} ${SAFE_LEFT} ${SAFE_RIGHT} [transform:translateY(var(--drawer-swipe-movement-y))]`,
        'data-ending-style:[transform:translateY(calc(-100%-3rem))] data-starting-style:[transform:translateY(calc(-100%-3rem))]',
      ],
      down: [
        `bottom-0 rounded-t-surface border-b-0 ${SHEET} ${SAFE_BOTTOM} ${SAFE_LEFT} ${SAFE_RIGHT} [transform:translateY(var(--drawer-swipe-movement-y))]`,
        'data-ending-style:[transform:translateY(calc(100%+3rem))] data-starting-style:[transform:translateY(calc(100%+3rem))]',
      ],
    },
  },
});

/** The negative margins move the scrollbar to the edge of the drawer, and leave space for the focus ring of the content. */
export const bodyStyles = tv({
  base: [
    '-mx-surface mt-inline min-h-0 flex-auto overflow-y-auto overscroll-contain px-surface pt-1 pb-surface last:-mb-surface',
    'focus-visible:focus-ring focus-visible:-outline-offset-2',
  ],
});
