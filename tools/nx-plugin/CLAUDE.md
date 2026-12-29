# nx-plugin

The Nx plugin of this repository: the generator for React apps, the check of their Vite configuration, and the `lighthouse` target.

- `bunx nx g @boktor-apps/nx-plugin:application <name> --purpose="<one sentence>"` creates an app. The name gives the product, so it
  must start with the name of a product. The product is a `scope:` tag in `.oxlintrc.json`.
- The generator calls the generator of `@nx/react` and then applies our rules. It restores `package.json` and `nx.json`, because the
  `@nx/react` generator upgrades packages and turns on the build cache. The cache key does not contain the `NX_PUBLIC_` variables, so a
  deploy could publish old values.
- The starter code is in `src/generators/application/files`. The files of `@nx/react` break our lint rules, and TypeScript 7 rejects
  their `tsconfig.json`.
- It does not create an e2e project or an infra project.
- `shared-vite-config` is a sync generator. `bun run lint` checks it with `nx sync:check`, and `bun run lint:fix` applies it with
  `nx sync`. It replaces the complete `vite.config.mts` and keeps only the port. Its exceptions are in `sync.generatorOptions` in
  `nx.json`.
- `src/index.ts` exports only the part that makes the `lighthouse` target. Nx loads it for each command, so do not import `@nx/react`
  there.
- Nx finds the plugin through its alias in `tsconfig.base.json`.
