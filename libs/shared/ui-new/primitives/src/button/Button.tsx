import { Button as BaseButton } from '@base-ui/react/button';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { LoaderCircle } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { buttonStyles } from './button-styles';

export type ButtonProps = ComponentPropsWithoutRef<typeof BaseButton> &
  VariantProps<typeof buttonStyles> & {
    isLoading?: boolean;
    loadingIcon?: ReactNode;
  };

const DEFAULT_LOADING_ICON = <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />;

/** While it loads, the button ignores clicks but keeps the focus, so that a keyboard user does not lose the position. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
    size,
    isLoading = false,
    loadingIcon = DEFAULT_LOADING_ICON,
    disabled = false,
    focusableWhenDisabled = isLoading,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <BaseButton
      ref={ref}
      aria-busy={isLoading || undefined}
      disabled={disabled || isLoading}
      focusableWhenDisabled={focusableWhenDisabled}
      className={withClassName((options) => buttonStyles({ variant, size, ...options }), className)}
      {...props}
    >
      {isLoading ? loadingIcon : null}
      {children}
    </BaseButton>
  );
});
