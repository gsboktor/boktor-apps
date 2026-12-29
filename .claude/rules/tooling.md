---
paths:
  - '**/tsconfig*.json'
  - '**/project.json'
  - '**/webpack.config.js'
  - '**/vite.config.mts'
  - '**/lighthouserc.cjs'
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
- No file is exempt from a lint rule because of its age. Repair the code instead of adding a file to `.oxlintrc.json`.
- After you change a lint rule, add a violation temporarily and check that lint reports it.

## TypeScript versions

- `typescript` and `tsc` are TypeScript 6. Nx, ts-jest, ts-loader 9 and typescript-eslint need it.
- `typescript-7` is TypeScript 7. `bun run typecheck` uses it to check every app and library.
- Spec configs keep `moduleResolution: node10` for ts-jest, with `ignoreDeprecations: "6.0"`. TypeScript 7 does not check them.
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
- Put a file that needs a fixed address in the `public` folder of the app. `public/assets/a.png` has the address `/assets/a.png`.
- Vite 7 needs Node 20.19 or 22.12. The repository uses Node 22: run `nvm use`.
- NestJS APIs stay on webpack, with the `@nx/webpack:webpack` executor.

## Lighthouse

- Each active React app has an empty `lighthouse` target in its `project.json`, and its pages and limits in `lighthouserc.cjs`. The
  command is in the `targetDefaults` of `nx.json`. Add both to a new React app. Run it with `bunx nx lighthouse <app>`.
- The limits are the scores of today, so that a change cannot make them worse. When you improve a score, raise its limit in the same
  commit. Do not lower a limit to make a PR pass.
- A performance score below its limit is only a warning, because it changes between runs. The other limits stop the PR.
- Nx does not connect files in `tools/` to a project. Add such a folder to the `inputs` of the target that uses it in `nx.json`, or a
  change to it does not start the checks of the apps.
