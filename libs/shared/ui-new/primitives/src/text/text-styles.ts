import { tv } from '@boktor-apps/shared/ui-new/tokens';

export const textStyles = tv({
  base: 'font-body text-pretty wrap-break-word',
  variants: {
    size: { body: 'text-body', label: 'text-label', caption: 'text-caption' },
    tone: { default: 'text-default', muted: 'text-muted' },
    width: { full: '', reading: 'max-w-reading' },
  },
  defaultVariants: { size: 'body', tone: 'default', width: 'full' },
});
