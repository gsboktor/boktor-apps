# packages/boktor-playground-e2e

Playwright tests for the playground app.

- Known problem: `example.spec.ts` fails. It expects the heading "Welcome" from the page that Nx generated, but the heading is "Page
  1".
- The tests use port 4200 and use a server that already runs there. `boktor-portfolio` has the same port: stop it before you run the
  tests.
