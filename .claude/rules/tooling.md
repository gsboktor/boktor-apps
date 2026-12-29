---
paths:
  - '**/tsconfig*.json'
  - '**/project.json'
  - '**/webpack.config.js'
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
- The last blocks in `.oxlintrc.json` that turn a rule `off` are the exception list. It contains files that broke the rule before the
  rule existed. Only remove files from it. When you repair a file, remove it in the same commit.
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

## Webpack

- Each React webpack app must use `withSvgr()` from `tools/webpack/with-svgr.js`. Nx 22 does not convert SVG files to components.
- Set `config.output.clean = true` in each webpack config. Nx 22 does not clean the output folder.
