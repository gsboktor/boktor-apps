import { useRender } from '@base-ui/react/use-render';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { stackStyles } from './stack-styles';

export type StackProps = ComponentPropsWithoutRef<'div'> & VariantProps<typeof stackStyles> & { render?: useRender.RenderProp };

export const Stack = forwardRef<HTMLElement, StackProps>(function Stack({ direction, gap, render, className, ...props }, ref) {
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: { className: stackStyles({ direction, gap, className }), ...props },
  });
});
