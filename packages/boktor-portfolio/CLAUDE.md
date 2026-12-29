# boktor-portfolio app

The React app for georgeboktor.me: the routes, the toasts, the menu shortcut and the analytics.

- To add a route, add it to `router.tsx` in three places: the import, the `Route`, and the page title in `route_title`. Then add it to
  `MenuOverlay`.
- Command+G or Control+G opens and closes the menu. The handler is in `app.tsx`.
- `styles.css` defines the fonts and the CSS variables that the portfolio modules use.
- `main.tsx` sets the `pdfjs` worker to `/pdf.worker.mjs`. The webpack config copies that file and the `cmaps` folder.
- Without `NX_PUBLIC_POSTHOG_KEY`, PostHog writes two console warnings and the app works.
- The default build configuration is `development`, which is not optimized. The live website uses `production`.

## Known problems

- Only the keyboard shortcut opens the menu. A phone has no control for it.
- `router.tsx` also renders an empty `ToastContainer`. The toasts are in the `ToastList` in `app.tsx`.
- Nothing uses `constants/Colors.ts`.
