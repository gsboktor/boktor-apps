# nx-plugin

The Nx generators of this repository. Each one creates a project that passes CI without changes.

- A generator calls the generator of Nx and then corrects the result. Keep it small: correct only what fails a check or breaks a rule.
- `application` creates a React app. The name must start with the name of a product, which is a folder in `libs/`.
- `application` restores `package.json` and `nx.json`, because the `@nx/react` generator upgrades packages and can turn on the build
  cache. The cache key does not contain the `NX_PUBLIC_` variables, so a deploy could publish old values.
- `application` replaces the starter files with `src/application/files`. The files of `@nx/react` break our lint rules, and TypeScript
  7 rejects their `tsconfig.json`.
- `application` does not create an e2e project or an infra project.
