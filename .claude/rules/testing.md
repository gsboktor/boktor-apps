---
paths:
  - '**/*.spec.ts'
  - '**/*.spec.tsx'
  - '**/*.test.ts'
  - '**/*.test.tsx'
  - 'apps/*-e2e/**'
  - '**/jest.config.*'
---

# Testing

| Test             | Use it for                             | What it does                                                                                   |
| ---------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Surface test** | `feature` and `data-access` modules    | Uses the module only through its public exports. Replaces external systems with fake adapters. |
| **Unit test**    | `util` modules, and complex pure logic | Calls one function with different inputs.                                                      |
| **Story test**   | Elements of the design system          | Runs a Storybook story in a browser, with its interactions and an accessibility check.         |
| **E2e test**     | The main journeys of a user in an app  | Uses the running app in a browser with Playwright.                                             |

- The surface test is the default. Add a unit test when a surface test cannot easily reach all the cases.
- Test behavior that a user or a caller can see. A test must still pass after a refactor that keeps the behavior.
- Find elements by role or label: `getByRole`, `getByLabel`. This also checks accessibility.
- Use fake adapters for external systems. Do not mock modules inside this repository.
- For a bug, first write a test that fails because of the bug.
- E2e tests start their app through `webServer` in `playwright.config.ts`. Each test creates its own data and does not depend on order.
- A PR that affects the design system runs every story in Chromium and WebKit: in light mode, in dark mode and on a phone screen.
- In CI, e2e tests use Playwright's `--shard` option. A PR tests the affected projects in Chromium. A deploy first tests every project
  that CI does not exclude, in Chromium, Firefox and WebKit.
- `boktor-apps-checks.yml` runs the e2e tests. It needs the projects `chromium`, `firefox` and `webkit` in each Playwright config, and
  the blob report that `nxE2EPreset` writes when `CI` is set. Its `E2E_EXCLUDE` variable lists the e2e projects that CI does not run.
- A shard without tests passes. Without `--shard`, Playwright fails when it finds no tests.
- The `test` target of a project fails when the project has no tests. `passWithNoTests: true` in its Jest configuration turns this off.
  The setting is only for the modules that had no tests when the rule started. The list may only become shorter: remove the setting
  when you add the first test. Do not use it in a new module.
