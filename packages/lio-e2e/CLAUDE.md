# lio-e2e

Playwright end-to-end tests for the lio web app.

- Known problem: the only test expects the text "Test", which the app does not show. The test is from the Nx template.
- The tests start `lio:preview` on port 4300. `BASE_URL` changes the address of the tests, but the preview still starts.
