# lio-services-e2e

Jest end-to-end tests that call the running lio API over HTTP.

- The target builds the API but does not start it. Start it first, and set `HOST` and `PORT` (default `localhost:3000`).
- Known problem: the only test calls `GET /api`, which does not exist, so it fails with status 404. The route is `GET /test`.
