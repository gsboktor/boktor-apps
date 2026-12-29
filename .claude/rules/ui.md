---
paths:
  - '**/*.tsx'
---

# UI

- Follow `docs/react/react-best-practices.md` for components, hooks, state, effects and memoization.
- Look in `libs/shared/ui` before you create a component.
- A `ui` component gets its data and callbacks from props. A `feature` or an `app` connects the component to state.
- Use semantic HTML: `button` for an action and `a` for navigation. Every control works with a keyboard and has an accessible name.
- Each product chooses its state and style libraries, and its `CLAUDE.md` names them. For a new product, ask which libraries to use.
