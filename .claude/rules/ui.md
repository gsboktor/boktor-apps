---
paths:
  - '**/*.tsx'
---

# UI

- Follow `docs/react/react-best-practices.md` for components, hooks, state, effects and memoization.
- Look in `libs/shared/ui-new` before you create a component. Do not use the old `libs/shared/ui` in new code.
- A `ui` component gets its data and callbacks from props. A `feature` or an `app` connects the component to state.
- Use semantic HTML: `button` for an action and `a` for navigation. Every control works with a keyboard and has an accessible name.
- Style new code with Tailwind CSS and `tv` from `@boktor-apps/shared/ui-new/tokens`. Do not use `styled-components`.
- Each product chooses its state library, and its `CLAUDE.md` names it. For a new product, ask which library to use.

## Elements of the design system

These rules apply to `libs/shared/ui-new`. Follow `Button` for a primitive and `Dialog` for a component.

- Create the element with `bunx nx g ./tools/nx-plugin:element <name> --layer=primitive|component`, then extend its files.
- Wrap the element in `forwardRef`. Its props extend the props of the Base UI part or the HTML element, and it passes on all of them.
- Put the classes in a `<name>-styles.ts` file with `tv` from the `tokens` module. Combine them with the classes of the consumer
  through `withClassName`, so that a class of the consumer wins.
- Use only role tokens for color, corners, shadows and fonts, and for spacing that has a role, such as `p-surface`. Give every icon a
  prop that replaces it.
- Do not hold application state. Let the consumer control interaction state, such as `open`.
- Write a story for each variant and state. Test with `play`: the keyboard, the ref, and that `className`, `style` and other props
  reach the element. The accessibility and phone checks run automatically.
- Export the element from `src/index.ts`. Products never import Base UI directly.
