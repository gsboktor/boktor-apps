# lio-infra

The CDK app with `LioAuthCognitoStack`, the Cognito user pool and the Google sign-in of lio.

- The stack needs the context value `env` (`development` or `production`). The Nx targets set it.
- `withCognito` from `shared/infra/aws` creates the resources. A change there also changes this stack.
- The user pool has the removal policy `DESTROY`: AWS deletes all users when the stack or the pool is deleted.
- `withCognito` writes the Google client secret as plain text into the CloudFormation template. Do not share the files in `cdk.out`.
- The OAuth callback URLs of the client end with `/auth/callback`. The API uses `/auth/google/callback` with its own Google client, so
  it does not use them.
