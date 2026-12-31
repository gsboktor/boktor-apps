---
paths:
  - '**/tsconfig*.json'
  - '**/project.json'
  - '**/webpack.config.js'
  - '**/vite.config.mts'
  - '.oxlintrc.json'
  - 'nx.json'
  - 'package.json'
  - 'tools/**'
---

# Tooling

## Lint

- `.oxlintrc.json` is the only lint configuration. There is no ESLint.
- `@nx/enforce-module-boundaries` runs as an oxlint JS plugin. It reads the cached Nx project graph and silently skips itself when
  there is no graph. The lint script runs `nx show projects` first for this reason.
- `import` must stay in the top-level `plugins` list. Without it, `import/no-cycle` silently reports nothing.
- `tools/oxlint/comments-plugin.mjs` reports inline comments, also in styled-components CSS. It permits tool directives, and a JSDoc at
  the top of a file or directly above a function or a top-level statement. It does not read YAML, HTML or CSS files.
- `tools/scripts/check-modules.mjs` checks the tags, the reasons in disable comments, and `docs/module-index.md`.
- No file is exempt from a lint rule because of its age. Repair the code instead of adding a file to `.oxlintrc.json`. The only
  exception is the list for `no-restricted-imports`, below.
- `no-restricted-imports` rejects imports of the old `@boktor-apps/shared/ui/*` and of `styled-components`. Its `excludeFiles` list
  names the modules that used them when the rule started. The list may only become shorter: remove a module when it uses neither.
- A later override replaces the options of the same rule. To restrict one more import, add a pattern to the existing
  `no-restricted-imports` entry and do not add a second entry.
- The React rules apply to each `.tsx` and `.jsx` file, and to each `.ts` file in `apps/` and `libs/` that is not Node code. A new
  React module needs no change to `.oxlintrc.json`.
- The `excludeFiles` list of the React rules finds Node code by its folder name: `apps/*-desktop`, `apps/*-e2e`, `apps/*-infra`,
  `apps/*-services`, `libs/*/infra` and `libs/*-services`. The React rules give false reports there, and change some errors to
  warnings. Give new Node code a name that matches. If no name matches, add a pattern to the list.
- After you change a lint rule, add a violation temporarily and check that lint reports it.

## TypeScript versions

- `typescript` and `tsc` are TypeScript 6. Nx, ts-jest, ts-loader 9 and typescript-eslint need it.
- `typescript-7` is TypeScript 7.
- `bun run typecheck` is the only type check. It checks every `tsconfig.app.json` and `tsconfig.lib.json` with TypeScript 7, and every
  `tsconfig.spec.json` with TypeScript 6. If a folder has none of these, as in a Playwright project, it checks `tsconfig.json` with
  TypeScript 7. It finds the configs of a new project without a change to the script.
- Spec configs for ts-jest keep `moduleResolution: node10`, with `ignoreDeprecations: "6.0"`. TypeScript 7 rejects `node10`.
- `@nx/vite/plugin` adds a `typecheck` target to each Vite app and has no option to remove it. `targetDefaults` in `nx.json` makes this
  target run the same script for the folder of the app.
- Do not add `baseUrl`, alias paths without `./`, or `esModuleInterop: false`. TypeScript 7 rejects them.
- `tsconfig.base.json` sets `rootDir` to the workspace root, because the aliases point to source files in other projects. Without it,
  TypeScript 6 fails with TS6059.
- ts-loader in transpile-only mode removes `rootDir`. In an app that builds this way, do not add `outDir` to `tsconfig.app.json`: the
  build then fails with TS5011 or TS6059.

## Vite

- Each React app gets its configuration from `reactAppConfig` in `tools/vite/react-app-config.mts`. Put only the differences of the app
  in its `vite.config.mts`.
- Browser code reads variables from `process.env`, not from `import.meta.env`, because Jest cannot read `import.meta`. Only names that
  start with `NX_PUBLIC_` are available.
- An SVG import gives the file URL as the default export and the component as `ReactComponent`. `svg-components.mts` does this.
- `reactAppConfig` contains the Tailwind plugin, which does not change a CSS file without Tailwind. `preload-font.mts` loads the Latin
  file of a Fontsource variable font early, so that the text does not first appear in a different font.
- Put a file that needs a fixed address in the `public` folder of the app. `public/assets/a.png` has the address `/assets/a.png`.
- Vite 7 needs Node 20.19 or 22.12. The repository uses Node 22: run `nvm use`.
- NestJS APIs stay on webpack, with the `@nx/webpack:webpack` executor.

## Storybook

- `apps/shared-storybook` is the only Storybook. Its target `test-storybook` runs each story as a test in Chromium and WebKit. Its name
  is not `test`, because the CI job that runs `test` has no browser. For this reason, `nx.json` has a second `@nx/vitest` entry.
- All Storybook packages must have the same version. `@nx/storybook` 22 supports only versions below 11.

## Lighthouse

- `targetDefaults` in `nx.json` defines the `lighthouse` target. An app gets it with `"lighthouse": {}` in the `targets` of its
  `project.json`. Run the audit with `bunx nx lighthouse <app>`.
- `tools/lighthouse/lighthouserc.cjs` has the default limits, which the starter page of the Nx generator passes. By default, the audit
  opens only `/`. Use `APP_SETTINGS` in that file to add the other pages of an app, or to make its limits stricter.
- Do not lower a limit to make a PR pass.
- A performance score below its limit is only a warning, because it changes between runs. The other limits stop the PR.
- The deprecated apps have no `lighthouse` target.
- Nx does not connect files in `tools/` to a project. Add such a folder to the `inputs` of the target that uses it, or a change to it
  does not start the checks of the apps.
