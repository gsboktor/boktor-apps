# boktor-portfolio-e2e

Playwright tests for the portfolio app. It contains only the generated example test.

- The configuration starts `boktor-portfolio:serve-static` on port 4200. On a local machine, it uses a server that already runs there.
- `BASE_URL` changes the address that the tests open. It does not stop the local server from starting.

## Known problems

- The example test cannot pass. It looks for an `h1` with the text `Welcome`, and the website has no `h1`.
