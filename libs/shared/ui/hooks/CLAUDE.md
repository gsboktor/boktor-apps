# shared/ui/hooks

A display hook: `useOutOfBounds` calls a function when the user presses the mouse outside an element.

- `useOutOfBounds` also calls the callback when the ref has no element. It listens for `mousedown`, not `click`.
