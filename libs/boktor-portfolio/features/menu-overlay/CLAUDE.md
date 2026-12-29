# features/menu-overlay

`MenuOverlay`: the full-screen navigation menu.

- The app decides when to show it, with `showMenuAtom`. A click outside the menu items, or a selection, closes it.
- To add a route to the menu, add a `MenuItem`. Its `animationDelay` is 0.1 seconds more than the delay of the item before it.
- The overlay needs the CSS variable `--menu-mask-to-right` from `packages/boktor-portfolio/src/styles.css`.
