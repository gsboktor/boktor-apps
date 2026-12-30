import { useRender } from '@base-ui/react/use-render';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { gridStyles } from './grid-styles';

export type GridProps = ComponentPropsWithoutRef<'div'> & VariantProps<typeof gridStyles> & { render?: useRender.RenderProp };

/** Shows as many equal columns as fit in the width of its container, and one column when none fits. */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid({ minColumnWidth, render, className, ...props }, ref) {
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: { className: gridStyles({ minColumnWidth, className }), ...props },
  });
});
