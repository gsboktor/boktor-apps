# Design tokens

The named design values of the design system, and its Tailwind CSS setup.

## Use it in an app

- Import `src/styles.css` in the CSS file of the app, with a relative path, because Tailwind does not know the TypeScript aliases.
- Import `src/public-sans.css` too, except when the app has its own font. The app then does not contain the Public Sans files.
- Tailwind finds the classes in the folder of the app automatically. Add an `@source` line for each other product folder.

## Make a theme

- A theme is one CSS file in the product that gives new values to role tokens: `:root { --color-primary: ...; }`. Use
  `[data-theme='name']` when a page needs more than one theme. See the trial themes in `apps/shared-storybook/src/themes`.
- `light-dark(a, b)` holds the values of both modes. `data-mode` on an element selects one. Without it, the device decides.
- To change the font, set `--font-body`, `--font-heading` and `--font-control`. The last two copy `--font-body` only in the default
  theme.

## Constraints

- The base tokens are the values of Tailwind, such as `--color-neutral-950`. The role tokens are in `role-tokens.css`. Elements of the
  design system use only role tokens for color, corners, shadows and fonts.
- Tailwind copies a `--shadow-*` value into the class at build time, so a theme cannot change it. Set `--depth-control`,
  `--depth-control-pressed`, `--depth-popup` and `--depth-raised` instead.
- `src/tv.ts` lists the names of the role tokens that are not colors. Add each new name to it, or a product cannot replace that class.
- `focus-visible:focus-ring` draws the focus ring of every control. A theme changes it with `--focus-width` and `--focus-offset`.
- `field`, `border-field` and `placeholder` belong to every control that takes input. `highlight` is the item under the pointer or the
  keyboard, and `selected` is the chosen item, in every list.
- Spacing has role tokens for the places that a theme can make denser: `control`, `control-x`, `inline` (between small items),
  `surface` (inside a card), `gutter` (page edge and grid columns) and `section`. Use a step of the scale, such as `mt-3`, for the
  rest.
- Do not change `--spacing` in a theme. It scales every step, also those that must stay equal.
- `--radius-full` replaces the endless radius of Tailwind. With that radius, WebKit draws the focus ring of a round element as a
  square.
- Do not use the `dark:` variant of Tailwind. It reads only the device setting and ignores `data-mode`.
- A font and a font weight must not have the same token name. Both make a class that starts with `font-`, and only one works.
- Do not add `@source not` for the stories. It always wins, so Storybook could not add them again. The CSS of a product can therefore
  contain some classes that only stories use.
- The story `Tokens/Contrast` checks each pair of text and surface, and the border of a field, in every theme. Add each new pair to it.
