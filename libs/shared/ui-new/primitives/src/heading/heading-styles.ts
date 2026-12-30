import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const headingStyles = tv({
  base: 'font-heading font-prominent tracking-heading text-balance wrap-break-word text-default',
  variants: { size: { title: 'text-title', heading: 'text-heading', body: 'text-body' } },
  defaultVariants: { size: 'heading' },
});
