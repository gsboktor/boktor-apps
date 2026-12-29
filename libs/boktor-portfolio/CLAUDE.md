# boktor-portfolio

George Boktor's public portfolio website, at https://georgeboktor.me.

## Apps

- `packages/boktor-portfolio`: the React app, built with webpack. `bunx nx serve boktor-portfolio` uses port 4200.
- `packages/boktor-portfolio-infra`: the CDK stack for S3, CloudFront, the certificate and DNS. `develop` deploys to
  https://dev.georgeboktor.me.
- `packages/boktor-portfolio-e2e`: Playwright tests.

## Structure

- Each route has one feature module: `home-page`, `resume-page`, `contact-page`, `projects-page`. The routes are in
  `packages/boktor-portfolio/src/router/router.tsx`. `menu-overlay` is the navigation menu, not a route.
- `home-page` also exports `TopBar` and `CmdCTA`, which the app shows on every route.
- State uses Jotai, and styles use styled-components. The atoms are in `data-access/store`. No portfolio state is saved between visits.

## Unusual behavior

- To show a toast, call `pushToastsAtom`. The app reads `toastsAtom` and passes the toasts to `ToastList` as props, because `ui` must
  not import `data-access`.
- `useNav` closes the menu, then waits 175 ms before it changes the route. The delay lets the exit animation finish. Use `useNav` for
  navigation from the menu.
- The resume page displays a PDF. The webpack config copies the `pdfjs-dist` worker and character maps to the output folder.
- `Noise.default` in `app.tsx` causes a build warning. The warning is known and has no effect.

## Environment variables

- `NX_PUBLIC_WEB_BASE_URL`: the public address of the website.
- `NX_PUBLIC_POSTHOG_HOST` and `NX_PUBLIC_POSTHOG_KEY`: PostHog analytics. The key is public by design.
