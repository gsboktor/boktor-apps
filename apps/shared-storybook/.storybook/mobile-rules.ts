import { expect } from 'storybook/test';
import { FOCUS_GUARD } from './focus-guard';

const MIN_TOUCH_SIZE = 44;
const CONTROLS = 'button, input, select, textarea, [role="button"], [role="tab"], [role="menuitem"]';
const SMALL_PHONE = { name: 'Small phone', type: 'mobile', styles: { width: '320px', height: '568px' } } as const;

const isPhoneTest = import.meta.env.MODE === 'test' && window.matchMedia('(pointer: coarse)').matches;

const isVisibleControl = (element: HTMLElement): boolean => element.checkVisibility() && !element.matches(FOCUS_GUARD);

export const viewportOptions = { smallPhone: SMALL_PHONE };

export const initialViewport = isPhoneTest ? { viewport: { value: 'smallPhone', isRotated: false } } : {};

/** `offsetWidth` and `offsetHeight` ignore transforms, so an animation that is not finished does not change the result. */
export const checkMobileRules = async (): Promise<void> => {
  if (!isPhoneTest) return;
  await expect(document.documentElement.scrollWidth, 'sideways scroll').toBeLessThanOrEqual(window.innerWidth);
  const controls = [...document.querySelectorAll<HTMLElement>(CONTROLS)].filter(isVisibleControl);
  for (const control of controls) {
    const size = Math.min(control.offsetWidth, control.offsetHeight);
    await expect(size, `touch size of "${control.textContent || control.ariaLabel}"`).toBeGreaterThanOrEqual(MIN_TOUCH_SIZE);
  }
};
