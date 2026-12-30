# Design tokens

The named design values of the design system, and its Tailwind CSS setup.

- `src/styles.css` starts Tailwind and lists the source folders of all design system modules. An app imports this file in its own CSS
  file with a relative path, because Tailwind does not know the TypeScript aliases.
- Tailwind finds the classes in the folder of the app automatically. The app must add an `@source` line for each other product folder.
- Do not add `@source not` for the stories. It always wins, so Storybook could not add them again. The CSS of a product can therefore
  contain some classes that only stories use.
