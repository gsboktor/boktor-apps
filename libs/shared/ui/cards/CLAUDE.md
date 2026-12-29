# shared/ui/cards

Cards: `ChipCard` (tag or chip), `SelectionCard` (option with a toggle), `AnimatedToggle` and `getComplementaryColors`.

- `ChipCard` requires `onActionClick` but never calls it. To handle a click on the icon, pass `onClick` in `actionButtonAttr`.
- `getComplementaryColors` returns a CSS gradient. It needs a color with six hex digits, such as `#d3d3d3`. The `mainColor` of
  `ChipCard` has the same limit.
- `SelectionCard` is a `div` with a click handler. It does not work with a keyboard.
- `AnimatedToggle` only displays a state. It has no click handler.
