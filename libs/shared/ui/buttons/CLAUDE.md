# shared/ui/buttons

Buttons with a label and an optional icon on the left: `PrimaryButton` (filled) and `SecondaryButton` (underlined text).

- The hover gradient of `PrimaryButton` needs the CSS variable `--gradient-shadow`. Only `nomopomo` defines it, in `globalStyles.ts`.
  To turn off the gradient, set `withGradient` to `false`.
- The element IDs are fixed: `b-id`, `b-gradient` and `secondary-b-id`. Two buttons on one page have the same IDs.
