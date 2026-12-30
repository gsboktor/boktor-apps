import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { headingStyles } from './heading-styles';

export type HeadingProps = ComponentPropsWithoutRef<'h1'> &
  VariantProps<typeof headingStyles> & {
    level: 1 | 2 | 3 | 4 | 5 | 6;
  };

/** `level` gives the place in the outline of the page, and `size` gives the look. Neither one changes the other. */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading({ level, size, className, ...props }, ref) {
  const Tag = `h${level}` as const;
  return <Tag ref={ref} className={headingStyles({ size, className })} {...props} />;
});
