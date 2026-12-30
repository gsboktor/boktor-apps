# Build the design system on Base UI

Accessible elements such as a dialog or a menu need focus, keyboard and screen reader behavior that is slow to write correctly. The
design system takes this behavior from Base UI, a library without styles, and adds our tokens and default styles. We chose Base UI
because its `render` prop replaces any element, so a product can add Motion animations and its own design without a copy of the
component.

## Considered options

- **React Aria:** comparisons usually rate it best for accessibility, but its API is quite different from the `render` pattern.
- **Radix:** still maintained, but published comparisons in 2026 say that its releases have slowed.
- **Our own behavior code:** full control, but we would own every keyboard and screen reader defect.

## Consequences

- Products import only from the design system, never from Base UI. A later change of library then stays inside the design system.
- The props that come from Base UI, such as `render`, are part of our public API, so such a change would still not be free.
