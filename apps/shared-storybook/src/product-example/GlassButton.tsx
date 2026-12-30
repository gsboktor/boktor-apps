import { Button } from '@boktor-apps/shared/ui-new/primitives';
import type { ButtonProps } from '@boktor-apps/shared/ui-new/primitives';
import { tv, withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';

const glassStyles = tv({
  base: [
    'rounded-full border-white/40 bg-black/45 text-white backdrop-blur-md backdrop-saturate-150 hover:bg-black/55',
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_8px_24px_rgb(0_0_0/0.25)]',
  ],
});

export const GlassButton = forwardRef<HTMLButtonElement, ButtonProps>(function GlassButton({ className, ...props }, ref) {
  return <Button ref={ref} variant="ghost" className={withClassName(glassStyles, className)} {...props} />;
});
