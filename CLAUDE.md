<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and
  dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`,
  `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed
  CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if
  unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring
  or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax

<!-- nx configuration end-->

## Agent skills

### Issue tracker

Issues live in Linear (workspace Boktor Apps, team `BOK`) and are managed through the linear-server MCP tools. See
`docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels, applied as Linear issue labels in the BOK team. See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context: one glossary and set of ADRs per product, plus repo-wide ADRs at the root. See `docs/agents/domain.md`.

## Linting

Linting uses oxlint with a single root `.oxlintrc.json` (there is no ESLint). Run `bun run lint` (or `bun run lint:fix`); the husky
pre-commit hook runs the same command and blocks commits on errors. Nx module boundaries and `depConstraints` are enforced by
`@nx/enforce-module-boundaries`, loaded from `@nx/eslint-plugin` as an oxlint JS plugin. That rule reads Nx's cached project graph and
silently skips itself when none exists, which is why the lint script runs `nx show projects` first.

## Type checking

Run `bun run typecheck` to check every app and lib with TypeScript 7 (`tools/scripts/typecheck.mjs`). TS 7 is installed as
`typescript-7` alongside TypeScript 6, because Nx, ts-jest, ts-loader 9 and typescript-eslint don't support TS 7 yet; `tsc` and the
`typescript` package are TypeScript 6.

- `tsconfig.base.json` sets `rootDir` to the workspace root. TS 6+ defaults it to each project's folder, and the path aliases point at
  other projects' source, which fails with TS6059.
- Spec configs keep `moduleResolution: node10` for ts-jest, with `ignoreDeprecations: "6.0"`, so TS 7 doesn't check them.
- `lio-desktop` and `lio-services` build with ts-loader in transpile-only mode, which strips `rootDir`; their `tsconfig.app.json` has
  no `outDir`, because with one TS 6 fails those builds (TS5011/TS6059).
- Don't add `baseUrl`, alias paths without `./`, or `esModuleInterop: false` to tsconfigs: TS 7 rejects them.
