import { useRender } from '@base-ui/react/use-render';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { linkStyles } from './link-styles';

export type LinkProps = ComponentPropsWithoutRef<'a'> & VariantProps<typeof linkStyles> & { render?: useRender.RenderProp };

/** Set `isStandalone` on a link that is not part of a sentence. It then has the full touch size. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ isStandalone, render, className, ...props }, ref) {
  return useRender({
    defaultTagName: 'a',
    render,
    ref,
    props: { className: linkStyles({ isStandalone, className }), ...props },
  });
});
