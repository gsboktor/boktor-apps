---
paths:
  - '**/*.tsx'
---

# UI

- Look in `libs/shared/ui` before you create a component.
- A `ui` component gets its data and callbacks from props. A `feature` or an `app` connects the component to state.
- Move logic out of a component into a hook or a function when the component grows or when the logic needs its own test.
- Use semantic HTML: `button` for an action and `a` for navigation. Every control works with a keyboard and has an accessible name.
- The React apps use Jotai for state and styled-components for styles. `lio` is the exception for styles: it uses Tailwind.
