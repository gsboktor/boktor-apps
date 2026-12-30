import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const positionerStyles = tv({ base: 'z-50' });

/** The corners have a maximum, because a theme can make its controls completely round. */
export const popupStyles = tv({
  base: [
    'max-w-[min(16rem,var(--available-width))] origin-(--transform-origin) rounded-[min(var(--radius-control),0.5rem)] bg-primary px-2.5 py-1.5',
    'font-body text-caption text-on-primary transition-[opacity,scale] duration-quick ease-standard data-instant:transition-none',
    'data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
  ],
});
