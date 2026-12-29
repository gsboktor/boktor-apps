# nomopomo-infra

The CDK stack for the nomopomo website: S3, CloudFront, a Cognito user pool and the basic auth Lambda@Edge function.

- Do not change a construct ID or move a construct to a different scope. AWS then replaces the resource, and the bucket and the user
  pool use `RemovalPolicy.DESTROY`.
- `build` makes the stack and `build-assets` makes the Lambda function. The stack also reads `dist/packages/nomopomo`, but no target
  builds the app first.
- `build-assets` does not put npm packages in the Lambda function. AWS supplies `@aws-sdk`, but no other package. If the function
  imports one, such as `zod`, it fails on each request.
- A change to `functions/auth-handler` changes the logical ID of the Lambda version, so the next deployment updates the distribution.
- The function reads its credentials from the secret `nomopomo-basic-auth-secret` in `us-east-1` for each request. Lambda@Edge does not
  support environment variables. If the function cannot read the secret, it answers 401.
- The credentials are plain text in the synthesized template. Do not share the `cdk.out` of a stack that is not production.
- To compare templates without AWS, run `dist/packages/nomopomo-infra/main.js` from this folder with `CDK_OUTDIR` and
  `CDK_CONTEXT_JSON='{"env":"development"}'`.
