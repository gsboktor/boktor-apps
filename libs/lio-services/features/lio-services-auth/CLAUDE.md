# features/lio-services-auth

Exports `LioServicesAuthModule`, the NestJS module with the `/auth` routes of the lio API.

- The module needs a global `ConfigModule`. The controller does not start without `NX_PUBLIC_LIO_FRONTEND_BASE_URL`.
- `POST /auth/signIn` and `POST /auth/signUp` return status 200 with an empty body. Each Cognito error becomes status 500.
- The routes do not validate the request body. Its TypeScript type is only an assumption.
- `GET /auth/google/callback` puts the Cognito tokens in HTTP-only cookies and redirects to the web app. The cookies are `secure` only
  when `NODE_ENV` is `production`.
- In that route, `@Query() code` receives the full query object, not a string. It works because `OAuth2Client.getToken` also accepts an
  object with a `code` field. The check for an empty code never fails.
- `GET /auth/login` is a test route that shows configuration values.
