# shared/ui/scroll-carousel

`ScrollCarousel`: a horizontal row of items that the user drags, with an animated entrance.

- `animationDelay` is in milliseconds. `staggerDelay` is in seconds.
- The drag limits change only when the component mounts and when the window changes size. They do not change when `items` changes.
- The `snap` prop has no effect.
