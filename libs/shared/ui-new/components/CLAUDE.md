# Design system components

The components of the design system: elements with interaction state, or with parts that work together, such as a dialog.

- A component may import `tokens`, primitives and other components.
- The accessible behavior comes from Base UI. See `libs/shared/docs/adr/0001-build-the-design-system-on-base-ui.md`.
- Create a component with `bunx nx g ./tools/nx-plugin:element <name> --layer=component --part=<first part>`. The part is `root` by
  default. Then replace its `div` with the part of Base UI, as in `DialogPopup`, and add the other parts to `parts.ts`.
- `.claude/rules/ui.md` has the pattern for a new element. `Dialog` is the example.
- Each part is one export of a namespace, such as `Dialog.Title`. One part, such as `Dialog.Content`, combines the others into the
  default layout. A product uses the single parts to replace or animate one of them.
- `src/field/control-styles.ts` is the look of every input control. Use it for a new one, such as the trigger of a select.
- `Checkbox.Label` makes the box large enough for a finger. Without visible text, use `Checkbox.Content` with an `aria-label`.
- `Drawer` keeps its content out of the safe areas of a phone only when the page has `viewport-fit=cover` in its viewport `meta` tag.
- `src/popup-list` has the look of each list that opens in a popup. Change it there, so that all these lists stay the same.
- Give `items` to `Select.Root`. Without it, the trigger shows the value of the chosen option, not its text.
- A tooltip does not open on a touch screen, and a screen reader does not read it. Never put necessary information only in a tooltip:
  give the trigger an `aria-label`, and put the text next to the control. For a long explanation, use a button that opens a `Dialog`.

## Animate a part with Motion

- Control `open`, put the parts in `AnimatePresence`, set `keepMounted` on the portal, and give a `motion` element to `render`.
- Add the class `transition-none`. Without it, the default CSS transition and Motion change the same values.
- `apps/shared-storybook/src/product-example/AnimatedDialog.tsx` is a complete example.
- Do not move `Drawer.Popup` with Motion, because a swipe writes the same `transform`. Move `Drawer.Viewport`: see
  `AnimatedDrawer.tsx`.
- `Select` keeps its closed list on the page. Animate `Select.Popup` with `open`, without `AnimatePresence`: see `AnimatedSelect.tsx`.
