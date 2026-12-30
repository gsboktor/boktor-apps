# Shared Storybook

The Storybook of the design system, which shows each element and tests it in a browser.

- Start it with `bunx nx storybook shared-storybook`. The address is `http://localhost:6006`.
- The published version is at `https://gsboktor.github.io/boktor-apps/`. It shows `develop`. It is public: do not put private data in a
  story.
- Run all stories as tests with `bunx nx test-storybook shared-storybook`. This needs two browsers:
  `bunx playwright install chromium webkit`. For one browser, add `-- --project='webkit-*'`.
- A story stays next to its element, in `libs/shared/ui-new`. A story that breaks a WCAG 2.2 AA rule fails its test.
- The toolbar switches the theme, the mode and the screen size.
- The tests run each story in Chromium and in WebKit, the engine of Safari. Each browser runs it three times: in light mode, in dark
  mode, and on a touch screen that is 320 px wide. The last run fails when the page scrolls sideways, or when a visible control or link
  is smaller than 44 px. A label around a control counts as part of it, and a link inside a sentence can be smaller. See
  `.storybook/mobile-rules.ts`.
- `maxWorkers` limits the pages that each browser opens at the same time. With too many pages, connections break: files do not load, or
  a browser does not start.
- `optimizeDeps.force` prepares the packages again for each run. With an old cache, Vite reloads the page when a story imports a new
  part of a package, and files do not load.
- The tests do not compare pictures. Look at a new element in both browsers.
- The story `Gallery` shows the elements on one page. Use it to compare themes.
- `src/product-example` shows how a product adds its own look and animation. Shared modules do not import it, and do not import
  `motion`.
- `src/themes` holds Editorial, an example of the theme of a product. It replaces the font, the spacing and other role tokens. No
  product imports it.
- `implicitDependencies` in `project.json` connects the app to the modules, because Nx does not see the file pattern in `main.ts`.
- `.storybook/storybook.lock` belongs to Storybook. Commit it, and do not edit it.

## Storybook MCP

Storybook gives agents its stories and its tests through MCP, but only while it runs. Add it once on your computer:

```sh
claude mcp add --transport http storybook http://localhost:6006/mcp
```
