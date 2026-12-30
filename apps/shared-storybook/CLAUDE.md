# Shared Storybook

The Storybook of the design system, which shows each element and tests it in a browser.

- Start it with `bunx nx storybook shared-storybook`. The address is `http://localhost:6006`.
- Run all stories as tests with `bunx nx test-storybook shared-storybook`. This needs Chromium: `bunx playwright install chromium`.
- A story stays next to its element, in `libs/shared/ui-new`. A story that breaks a WCAG 2.2 AA rule fails its test.
- `implicitDependencies` in `project.json` connects the app to the modules, because Nx does not see the file pattern in `main.ts`.
- `.storybook/storybook.lock` belongs to Storybook. Commit it, and do not edit it.

## Storybook MCP

Storybook gives agents its stories and its tests through MCP, but only while it runs. Add it once on your computer:

```sh
claude mcp add --transport http storybook http://localhost:6006/mcp
```
