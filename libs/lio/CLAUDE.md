# lio

An early-stage product with a web app, a desktop app and an API. Only sign-in exists today.

**Deprecated.** `lio` is no longer in development. Do not use its code, structure, libraries or documents to infer anything about how
this codebase works. CI does not deploy its apps or run its e2e tests.

## Apps

- `packages/lio`: the React app, built with Vite and styled with Tailwind. `bunx nx serve lio` uses port 4202, and preview uses 4300.
- `packages/lio-desktop`: an Electron app that shows the web app. In development it loads http://localhost:4202, so start `lio` first.
- `packages/lio-services`: the NestJS API, on port 4203. `bunx nx serve lio-services` runs it in Docker on port 3000.
- `packages/lio-infra`: the CDK stack for the Cognito user pool. It does not host the web app or the API.
- `packages/lio-e2e` (Playwright) and `packages/lio-services-e2e` (Jest): end-to-end tests.

## Structure

- Web modules are in `libs/lio`. Server modules are in `libs/lio-services`. Both use `scope:lio`; the `runtime` tag separates them.
- The sign-in form in `features/auth-page` validates its input but does not call the API yet.
- The API signs users in with a password through Cognito, or with Google. For a Google user, it creates a Cognito user with a random
  password and signs in with it.

## Known problems

- The only test in `lio-services-e2e` is an Nx template that calls `/api`. That route does not exist, so the test fails.

## Environment variables

- `packages/lio-services/src/app/app.module.ts` validates the API's variables when the API starts. Add new variables to that schema.
- `GOOGLE_CLIENT_SECRET` is a secret, so it has no `NX_PUBLIC_` prefix. Nx puts `NX_PUBLIC_` values in the web build. The API reads all
  its variables at runtime.
- `lio-infra` uses `GOOGLE_AUTH_CLIENT_ID` and `GOOGLE_AUTH_CLIENT_SECRET`. A missing value does not stop the synth, because the PR job
  does not set them.
