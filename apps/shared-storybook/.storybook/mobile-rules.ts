import { expect } from 'storybook/test';
import { FOCUS_GUARD } from './focus-guard';

const MIN_TOUCH_SIZE = 44;
const CONTROLS = [
  'a[href], button, input, select, textarea',
  '[role="button"], [role="checkbox"], [role="tab"], [role^="menuitem"], [role="option"]',
].join(', ');
const SMALL_PHONE = { name: 'Small phone', type: 'mobile', styles: { width: '320px', height: '568px' } } as const;

const isPhoneTest = import.meta.env.MODE === 'test' && window.matchMedia('(pointer: coarse)').matches;

/** Base UI puts a hidden native input next to a control such as a checkbox. No user touches it. */
const HIDDEN_INPUT = 'input[aria-hidden="true"]';

const hasWordsOutsideLinks = (element: Element): boolean => {
  const words = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, ({ parentElement, textContent }) =>
    !parentElement?.closest('a') && /\p{L}/u.test(textContent ?? '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
  );
  return words.nextNode() !== null;
};

const isInline = (element: Element): boolean => getComputedStyle(element).display === 'inline';

const findTextBlock = (element: Element): Element | null => {
  const parent = element.parentElement;
  return parent && isInline(parent) ? findTextBlock(parent) : parent;
};

/** WCAG permits a small link inside a sentence, because a larger one would change the height of the line. */
const isLinkInSentence = (element: Element): boolean => {
  if (!element.matches('a[href]') || !isInline(element)) return false;
  const textBlock = findTextBlock(element);
  return textBlock !== null && hasWordsOutsideLinks(textBlock);
};

const needsTouchSize = (element: HTMLElement): boolean =>
  element.checkVisibility() && !element.matches(`${FOCUS_GUARD}, ${HIDDEN_INPUT}`) && !isLinkInSentence(element);

/** A finger can also touch the label around a control. */
const findTouchTarget = (control: HTMLElement): HTMLElement => control.closest('label') ?? control;

export const viewportOptions = { smallPhone: SMALL_PHONE };

export const initialViewport = isPhoneTest ? { viewport: { value: 'smallPhone', isRotated: false } } : {};

/** `offsetWidth` and `offsetHeight` ignore transforms, so an animation that is not finished does not change the result. */
export const checkMobileRules = async (): Promise<void> => {
  if (!isPhoneTest) return;
  await expect(document.documentElement.scrollWidth, 'sideways scroll').toBeLessThanOrEqual(window.innerWidth);
  const controls = [...document.querySelectorAll<HTMLElement>(CONTROLS)].filter(needsTouchSize);
  for (const control of controls) {
    const target = findTouchTarget(control);
    const size = Math.min(target.offsetWidth, target.offsetHeight);
    await expect(size, `touch size of "${target.textContent || control.ariaLabel}"`).toBeGreaterThanOrEqual(MIN_TOUCH_SIZE);
  }
};
