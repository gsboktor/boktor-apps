# nx-plugin

The Nx generators of this repository. Each one creates code that passes CI without changes.

- `bunx nx test-generators nx-plugin` creates temporary projects, runs the checks of a PR on them, and removes them. It needs a working
  tree without changes, Chrome, and Chromium from `bunx playwright install chromium`.
- When you add a generator, or a folder or a runtime to `library`, add it to `tools/scripts/test-generators.mjs`.
- `application` calls the generator of Nx and then corrects the result. Keep it small: correct only what fails a check or breaks a
  rule.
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
- `library` creates a library in a product that exists. `src/library/folders.ts` has the runtimes and the starter code of each folder.
- `library` writes all files from templates. The generators of Nx add packages, ESLint, a build target and a README, and almost every
  file that remains would need a correction.
- `library` writes `CLAUDE.md` and the alias after it formats the code. Prettier would wrap a long purpose and change every alias.
- The starter code of a library is only an example with a test, because a `test` target without tests fails. A `types` library has no
  code that runs, so it has no `test` target.
- A library uses Jest with Babel, as the other libraries do. Vitest runs only the stories.
- `library` does not create modules of the design system. Use `element`.
- Known problem: the React lint rules also apply to a `runtime:node` library in `features`, `data-access` or `utils`, because
  `.oxlintrc.json` finds Node code by its folder name. A function with a name such as `useTransaction` gets a false error there.
