import { tv } from '@boktor-apps/shared/ui-new/tokens';
import { controlStyles } from './control-styles';

export const rootStyles = tv({ base: 'flex w-full min-w-0 flex-col gap-inline font-body text-default' });

export const labelStyles = tv({ base: 'w-fit max-w-full text-label font-medium' });

/** A theme can make a control completely round. Several lines of text do not fit in that shape. */
export const textAreaStyles = tv({
  extend: controlStyles,
  base: 'block resize-y rounded-[min(var(--radius-control),var(--radius-surface))] py-2',
});

export const descriptionStyles = tv({ base: 'text-label text-muted' });

export const errorStyles = tv({
  base: 'flex items-start gap-1.5 text-label text-danger [&_svg]:mt-0.5 [&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
});
