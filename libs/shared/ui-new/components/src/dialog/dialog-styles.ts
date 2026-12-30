import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const backdropStyles = tv({
  base: [
    'fixed inset-0 z-50 bg-backdrop transition-opacity duration-moderate ease-standard',
    'data-ending-style:opacity-0 data-starting-style:opacity-0',
  ],
});

export const viewportStyles = tv({
  base: 'fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center overflow-y-auto overscroll-contain p-gutter',
});

export const popupStyles = tv({
  base: [
    '@container relative w-full max-w-md border border-default bg-surface-raised p-surface text-default outline-none',
    'rounded-surface font-body shadow-raised transition-[opacity,scale] duration-moderate ease-standard',
    'data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
  ],
});

export const titleStyles = tv({ base: 'pr-10 font-heading text-heading font-prominent tracking-heading' });

export const descriptionStyles = tv({ base: 'mt-inline text-sm text-muted' });

export const actionsStyles = tv({ base: 'mt-surface flex flex-col-reverse gap-inline @sm:flex-row @sm:justify-end' });
