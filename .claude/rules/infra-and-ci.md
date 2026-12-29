---
paths:
  - 'packages/*-infra/**'
  - 'libs/shared/infra/**'
  - '.github/**'
---

# Infrastructure and CI

Ask before you change these files.

- A push to `develop` or `main` deploys the apps in the matrix of `boktor-apps-deploy.yml` to AWS, after the e2e tests pass. Run
  `bunx nx synth <app>-infra` to check a change. Do not run `deploy` yourself.
- Before and after a refactor, compare the synthesized templates in `cdk.out`. A changed logical ID or bucket name makes AWS replace
  the resource. With `RemovalPolicy.DESTROY`, AWS also deletes the data in it.
- PRs target `develop`, but `defaultBase` in `nx.json` is `main`. In CI, set the base of `nx affected` to the target branch of the PR.
- `github.base_ref` is empty when a push starts the workflow. For a push, use `github.ref`.
- `boktor-apps-checks.yml` checks each PR, and `boktor-apps-deploy.yml` calls it before a deploy. Its `pull_request` trigger has no
  branch filter, because a stacked PR targets the branch of another PR.
- Branch protection needs only the last job, `pr-checks`. Do not rename it. When you add a job, add it to the `needs` and to the script
  of `pr-checks`. Lint, typecheck, test and build run only on PRs, so a deploy expects the result `skipped` for them.
- This repository is public, so a PR can run any code in that workflow. Do not give it secrets or write permissions, and do not use
  `pull_request_target`. Pass values such as branch names to a `run:` script through `env:`.
- `E2E_EXCLUDE` lists the e2e projects of deprecated products, and projects that have only a placeholder test.
- A PR tests the affected e2e projects. A deploy tests all of them, because it can contain an earlier push whose tests failed.
- The `e2e` job uses `ubuntu-24.04`, because Playwright 1.52 does not support the Ubuntu 26.04 of `ubuntu-latest`. Change it back after
  a Playwright upgrade.
- The `e2e-report` job makes one HTML report for each e2e project, because Playwright cannot merge reports from different configs. A
  failure in this job does not stop a deploy.
- Deploys of one branch run one after the other, so that an older commit cannot replace a newer one.
