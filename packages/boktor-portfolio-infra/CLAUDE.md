# boktor-portfolio-infra

The CDK app that hosts the portfolio: one stack with S3, CloudFront, a certificate and a DNS record.

- The resources come from `Chainable` in `@boktor-apps/shared/infra/aws`. A change there also changes the other products.
- The context value `env` selects the configuration in `getEnvironmentConfig.ts`: `development` is dev.georgeboktor.me, and
  `production` is georgeboktor.me. The Nx configurations supply the value. Without it, the app stops with an error.
- The stack uploads `dist/packages/boktor-portfolio`. `diff`, `synth` and `deploy` build the website first.
- The region must be `us-east-1`, because CloudFront accepts certificates from that region only. CI sets `CDK_DEFAULT_REGION`.
- The hosted zone exists outside this stack. The configuration contains its ID.
- CloudFront returns `index.html` with status 200 for a missing file. The React router then shows the page for unknown addresses.
