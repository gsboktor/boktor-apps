import { useRender } from '@base-ui/react/use-render';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { textStyles } from './text-styles';

export type TextProps = ComponentPropsWithoutRef<'p'> & VariantProps<typeof textStyles> & { render?: useRender.RenderProp };

export const Text = forwardRef<HTMLElement, TextProps>(function Text({ size, tone, width, render, className, ...props }, ref) {
  return useRender({
    defaultTagName: 'p',
    render,
    ref,
    props: { className: textStyles({ size, tone, width, className }), ...props },
  });
});
