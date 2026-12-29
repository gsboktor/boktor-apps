# shared/ui/assets

Icons, logos and textures: the `Noise` image, and SVGs such as `AddIcon`, `Close`, `Clock` and `ArrowDown`.

- `@boktor-apps/shared/ui/assets` exports only `Noise`. Its address is `Noise.default`.
- `@boktor-apps/shared/ui/assets/svgs` exports each SVG two times: `AddIcon` is the address of the file, and `AddIconComponent` is a
  React component. `src/svg/index.ts` has the full list.
- The SVG imports work only in an app that uses `withSvgr()` in its webpack config.
- The noise texture also exists as an SVG, with the names `NoiseE` and `NoiseComponent`.
