# nomopomo-e2e

The Playwright tests of the nomopomo app.

- The only test is the Nx example. It looks for an `h1` with "Welcome", but the app has no `h1`, so the test cannot pass.
- The tests use port 4200, the default port of `nomopomo:serve-static`. `nx serve nomopomo` uses port 4201.
- If a program already uses port 4200, Playwright tests that program, except when `CI` is set. Set `BASE_URL` to test a different
  address.
