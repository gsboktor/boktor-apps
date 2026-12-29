# ui/components

The portfolio's UI elements: text, `Bullet`, `HoverCard`, `PageHeader`, `StyledHoverButton`, `ToastList` and logos.

- `AnimatedBlurBox` replaces its default styles when it gets a `style` prop. It does not merge them. Pass every style that you need.
- `Bullet` ignores a hover that starts while it collapses. `useBulletAnimation` contains the sequence. Its effect depends on `content`,
  so the sequence also starts again when the text appears or disappears.
- `StyledHoverButton` downloads its link only when the label is exactly `get a resume`.
- `HoverCard` calls `addItem` with its `id` when the mouse enters. It reacts to the mouse only, not to keyboard focus.
- `ToastList` removes each toast after 4 seconds through `onDismiss`.
- The colors need the CSS variables `--color-accent` and `--color-accent-semi-transparent` from the app's `styles.css`.
- The logos are SVG components. They need `svgComponents()` in the Vite config of the app, which `reactAppConfig` adds. `BuiltLogo` is
  different: it is the URL of a PNG file.
