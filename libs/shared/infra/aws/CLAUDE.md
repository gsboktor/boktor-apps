# shared/infra/aws

AWS CDK helpers from `Chainable`: `withS3`, `withCloudFront`, `withCertificate`, `withHostedZone`, `withRoute53`, `withCognito`.

`Chainable(stack, config, tags)` also returns `withBucketDeployment` and `outputs`.

- The construct IDs come from `domainName` and `environment`, or are fixed. If you change an ID, AWS replaces the resource. A second
  call to the same `with...` helper in one stack fails, because the ID already exists.
- The buckets and user pools use `RemovalPolicy.DESTROY`. AWS deletes their data with the stack.
- `withCloudFront` accepts only an S3 bucket as the source. It throws an error for other sources.
- `withHostedZone` creates a new hosted zone when the configuration has no `hostedZoneId`.
- No helper reads `certificateArn`, `basicAuthUsername` or `basicAuthPassword` from the configuration.

## withCognito

- No stack in this repository uses it.
- It supports Google only. It ignores the other identity providers without an error.
- The OAuth callback addresses are fixed to `localhost`, ports 4203 and 5173, in every environment.
- The Google client secret is plain text in the synthesized template.
- The Google provider is registered two times, so `userPool.identityProviders` contains it twice.
