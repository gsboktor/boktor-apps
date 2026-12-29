# lio-e2e

Playwright tests of the lio web app: the validation errors of the create-account form.

- Each run builds the app and serves it on port 4452 with `vite preview`, which supports client-side routes. Set `LIO_E2E_PORT` to use
  a different port.
- If something else uses the port, the run stops. It never tests a server that already runs.
