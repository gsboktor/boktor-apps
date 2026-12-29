# boktor-portfolio-e2e

Playwright tests of the portfolio app: each route, the menu, copying a contact detail, and the fallback page.

- Each run builds the app and serves it on port 4450 with `vite preview`, which supports client-side routes. Set
  `BOKTOR_PORTFOLIO_E2E_PORT` to use a different port.
- If something else uses the port, the run stops. It never tests a server that already runs.
- `block-external-requests.ts` stops requests to other websites, so that they cannot affect the tests.
