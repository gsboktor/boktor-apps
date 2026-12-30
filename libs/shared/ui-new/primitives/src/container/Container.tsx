import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { containerStyles } from './container-styles';

export type ContainerProps = ComponentPropsWithoutRef<'div'> & { render?: useRender.RenderProp };

export const Container = forwardRef<HTMLElement, ContainerProps>(function Container({ render, className, ...props }, ref) {
  return useRender({ defaultTagName: 'div', render, ref, props: { className: containerStyles({ className }), ...props } });
});
