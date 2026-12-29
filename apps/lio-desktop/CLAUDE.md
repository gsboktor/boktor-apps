# lio-desktop

The Electron app that shows the lio web app in a desktop window.

- An unpackaged app loads http://localhost:4202, so start `bunx nx serve lio` first. A packaged app loads `../lio/index.html`.
- `ELECTRON_IS_DEV` (`1` or `0`) overrides development mode, which opens the developer tools.
- The preload script adds `window.electron` (`getAppVersion`, `platform`) to the page. The web app does not use it yet.
- Links that open a new window open in the default browser.
- Automatic updates are off: `main.ts` does not start them, and `updateServerUrl` is a placeholder.
- Known problem: `package` fails, because electron-builder needs a `version` in the root `package.json`.
