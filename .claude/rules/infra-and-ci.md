---
paths:
  - 'apps/*-infra/**'
  - 'libs/shared/infra/**'
  - '.github/**'
---

# Infrastructure and CI

Ask before you change these files.

- A push to `develop` or `main` deploys the apps in the matrix of `boktor-apps-deploy.yml` to AWS, after the e2e tests pass. Run
  `bunx nx synth <app>-infra` to check a change. Do not run `deploy` yourself.
- Before and after a refactor, compare the synthesized templates in `cdk.out`. A changed logical ID or bucket name makes AWS replace
  the resource. With `RemovalPolicy.DESTROY`, AWS also deletes the data in it.
- PRs target `develop`, which is also `defaultBase` in `nx.json`. In CI, set the base of `nx affected` to the target branch of the PR,
  because a stacked PR targets a different branch.
- `.bun-version` is the only place that pins the Bun version, and `.nvmrc` is the only place that pins the Node version. Each job that
  installs packages reads both files and runs `bun install --frozen-lockfile`, which fails when `package.json` and `bun.lock` do not agree.
- Bun 1.5.0 changes `bun.lock`, and its frozen install does not install all the locked versions. Before you change `.bun-version`, run
  `bun install` with the new version and check that `bun.lock` does not change.
- `github.base_ref` is empty when a push starts the workflow. For a push, use `github.ref`.
- `boktor-apps-checks.yml` checks each PR, and `boktor-apps-deploy.yml` calls it before a deploy. Its `pull_request` trigger has no
  branch filter, because a stacked PR targets the branch of another PR.
- A GitHub ruleset for `main` and `develop` requires the last job, `pr-checks`, and the portfolio `validate` job of
  `boktor-apps-infra-synth.yml`. Do not rename them. When you add a job, add it to the `needs` and to the script of `pr-checks`. Lint,
  typecheck, test, build, Lighthouse, the stories and the generators run only on PRs, so a deploy expects the result `skipped` for
  them.
- `boktor-apps-infra-synth.yml` runs `synth` for the affected infra projects. Its one job has the fixed name
  `validate (boktor-portfolio, boktor-portfolio)`, which the ruleset requires, and covers all infra projects. Do not add an `if` to the
  job or a path filter to the workflow: the check must report on each PR. Without an affected infra project, the job passes without a synth.
- `targetDefaults` in `nx.json` defines the `synth`, `diff` and `deploy` targets. An infra project gets each one with one line in its
  `project.json`: `"synth": { "dependsOn": ["build", "<app>:build"] }`. A change to these defaults changes every deploy.
- A CDK stack uploads the build of an app, but does not import it. Put that app in the `implicitDependencies` of the infra project, or
  Nx does not synth the stack when the app changes.
- This repository is public, so a PR can run any code in `boktor-apps-checks.yml`. Do not give it secrets or write permissions, and do not use
  `pull_request_target`. Pass values such as branch names to a `run:` script through `env:`.
- The `lighthouse` job audits the affected web apps. Its limits are in `tools/lighthouse/lighthouserc.cjs`.
- The `stories` job tests every story of the design system in Chromium and WebKit. When a PR does not affect the design system, the job
  passes without a test.
- The `generators` job runs `tools/scripts/test-generators.mjs`, which creates temporary projects and runs the PR checks on them. When
  you add a check for PRs, add it to that script.
- The `inputs` of the target `test-generators`, in `tools/nx-plugin/project.json`, list the files that start this work. For other PRs,
  the job passes without a test. When a generator or a check reads a new file, add the file to that list.
- `E2E_EXCLUDE` lists the e2e projects that have only a placeholder test.
- A PR tests the affected e2e projects. A deploy tests all of them, because it can contain an earlier push whose tests failed.
- The `e2e`, `stories` and `generators` jobs use `ubuntu-24.04`, because Playwright 1.52 does not support the Ubuntu 26.04 of
  `ubuntu-latest`. Change them back after a Playwright upgrade.
- The `e2e-report` job makes one HTML report for each e2e project, because Playwright cannot merge reports from different configs. A
  failure in this job does not stop a deploy.
- Deploys of one branch run one after the other, so that an older commit cannot replace a newer one.
- `boktor-apps-storybook.yml` publishes the Storybook of the design system to GitHub Pages, after a push to `develop` that changes one
  of its `paths`. When `shared-storybook` imports a module outside `libs/shared/ui-new`, or that folder moves, change the `paths`. Do not
  use `nx affected` there: GitHub cancels a waiting run when a newer one arrives, and the changes of the canceled run would be lost.

## Releases

- `boktor-apps-release.yml` opens a PR from a new `release/<date>-<run number>` branch to `main` each Monday, or when you start it by
  hand. It does nothing when a `release/` PR to `main` is open, or when `develop` has no new commits.
- Merge a release PR with a merge commit. A GitHub ruleset permits no other method for `main`. After a squash merge, Git does not know
  that `main` contains the commits of `develop`, and the next release has conflicts.
- GitHub reads the schedule only from the workflow file on `main`.
- The checks of a PR that this workflow opens start only after a person selects "Approve workflows to run" on the PR.
- When you commit a fix to a release branch, also merge the fix into `develop`.
