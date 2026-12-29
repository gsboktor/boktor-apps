# shared/ui/hooks

Display hooks: `useOutOfBounds` (click outside), `useRenderDirection` (open up or down) and `useScrollDirection`.

- `useOutOfBounds` also calls the callback when the ref has no element. It listens for `mousedown`, not `click`.
- `useRenderDirection` returns refs, not state. A new direction does not render the component again. The direction is `Direction.UP`
  when the element is in the lower half of the window. The `id` parameter has no effect.
- `useScrollDirection` listens to the element in `scrollContainerRef`, not to the window. Without the ref, it does nothing.
