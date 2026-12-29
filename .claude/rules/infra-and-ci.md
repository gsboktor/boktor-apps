---
paths:
  - 'packages/*-infra/**'
  - 'libs/shared/infra/**'
  - '.github/**'
---

# Infrastructure and CI

Ask before you change these files.

- A push to `develop` or `main` deploys to AWS. Run `bunx nx synth <app>-infra` to check a change. Do not run `deploy` yourself.
- Before and after a refactor, compare the synthesized templates in `cdk.out`. A changed logical ID or bucket name makes AWS replace
  the resource. The website buckets use `RemovalPolicy.DESTROY`, so their contents are deleted.
- PRs target `develop`, but `defaultBase` in `nx.json` is `main`. In CI, set the base of `nx affected` to the target branch of the PR.
- `github.base_ref` is empty when a push starts the workflow. For a push, use `github.ref`.
