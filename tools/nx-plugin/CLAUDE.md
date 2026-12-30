# nx-plugin

The Nx generators of this repository. Each one creates code that passes CI without changes.

- A generator calls the generator of Nx and then corrects the result. Keep it small: correct only what fails a check or breaks a rule.
- `application` creates a React app. The name must start with the name of a product, which is a folder in `libs/`.
- `application` restores `package.json` and `nx.json`, because the `@nx/react` generator upgrades packages and changes settings.
- `nx.json` turns off the build cache of a generated app. The cache key does not contain the `NX_PUBLIC_` variables, so a deploy could
  publish old values.
- `application` replaces the starter files with `src/application/files`. The files of `@nx/react` break our lint rules, and TypeScript
  7 rejects their `tsconfig.json`.
- An app of `application` starts with the design system. Its `src/styles.css` reaches the tokens with a relative path, which is correct
  for every app because an app is always directly in `apps/`. The Tailwind plugin is in `tools/vite/react-app-config.mts`.
- `application` does not create an e2e project or an infra project.
- `bunx nx g ./tools/nx-plugin:element <name> --layer=primitive|component` creates an element of the design system, with its styles,
  its story and its export.
- `element` makes a `div` for both layers. It does not use a part of Base UI, because no part works for every component: many parts
  need a specific parent, and the root of a dialog or a menu has no HTML element.
