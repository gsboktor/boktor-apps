# data-access/lio-services-auth

Exports `AuthService`, `CognitoService` and `GoogleService`, which sign users in through Cognito and Google.

- `cognitoClientProvider` and `googleClientProvider` create the SDK clients. A NestJS module that uses the services must provide both.
  Tests provide fake clients instead, so they never call AWS or Google.
- `signIn` checks the password but returns nothing: `AuthService` drops the tokens from Cognito.
- For a Google user, `handleTokenExchange` creates a Cognito user with a random password and signs in with it. It does not look for an
  existing user, so the second sign-in of the same person fails with `UsernameExistsException`.
- The Cognito user name is the Google display name without spaces. Two people with the same name conflict.
- `decodeJwt` does not verify the signature. Use it only for a token that comes directly from Google.
- Do not log errors, tokens or profiles here. NestJS logs the message and the stack of an error, but not its `cause`.
