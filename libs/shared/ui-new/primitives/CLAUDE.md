# Design system primitives

The primitives of the design system: single elements without interaction state, such as a button or a grid.

- A primitive may import `tokens` and other primitives, but never `components`.
- `libs/shared/GLOSSARY.md` defines the difference between a primitive and a component.
- Create a primitive with `bunx nx g ./tools/nx-plugin:element <name> --layer=primitive`. Then change the `div` to the correct element.
- `.claude/rules/ui.md` has the pattern for a new element. `Button` is the example.
- `buttonStyles` gives a link the look of a button. Do not use `<Button render={<a />}>` for this: Base UI gives it the role `button`.
- `isLoading` keeps the focus on the button, so a keyboard user does not lose the position.
- `render` replaces the HTML element of `Text`, `Link`, `Stack`, `Grid` and `Container`: `<Stack render={<ul />}>`. It is the same prop
  as in Base UI. `Heading` has no `render`, because `level` selects its element.
