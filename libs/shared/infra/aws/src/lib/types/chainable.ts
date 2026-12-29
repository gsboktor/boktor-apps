import { Construct } from 'constructs';

import { aws_cognito } from 'aws-cdk-lib';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as cf from 'aws-cdk-lib/aws-cloudfront';
import { IdentityPoolProviderType } from 'aws-cdk-lib/aws-cognito-identitypool';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3Deploy from 'aws-cdk-lib/aws-s3-deployment';
export * as cognito from 'aws-cdk-lib/aws-cognito';

/**
 * @description
 * Construct specific plugins
 *
 * @example
 * const distro = withCloudFront({
 *   source: someBucket,
 *   plugins: [
 *     {
 *       authorizer: getLambdaAuthorizer()
 *     }
 *   ]
 * });
 */

interface CloudFrontPlugins {
  authorizer?: cf.experimental.EdgeFunction | (() => cf.experimental.EdgeFunction);
}

export type IdentityProviderConfig = {
  clientId: string;
  clientSecret: string;
};
export interface CognitoPlugins {
  identityProviders?: Partial<{ [Provider in IdentityPoolProviderType]: IdentityProviderConfig }>;
}

/**
 * @description
 * Construct chainable params
 */

export interface WithCloudFrontParams<TOrigin extends Construct> {
  source: TOrigin;
  certificate?: acm.ICertificate;
  plugins?: [CloudFrontPlugins];
}

export interface WithBucketDeploymentParams {
  assetPath: string;
  bucket: s3.Bucket;
  distribution: cf.Distribution;
  limit?: number;
}

export interface WithCertificateParams {
  hostedZone: route53.IHostedZone;
}

export interface WithRoute53Params {
  distribution: cf.Distribution;
  hostedZone: route53.IHostedZone;
}

export interface WithCognitoParams {
  userPoolName: string;
  passwordLength: number;
  plugins?: CognitoPlugins;
}

export type CognitoResources = {
  userPool: aws_cognito.UserPool;
  userPoolClient: aws_cognito.UserPoolClient;
};

export type OutputsParams = {
  key: string;
  value: string;
  description: string;
};

/**
 * Infrastructure helpers bound to a stack and its environment config.
 * Each helper creates its resource in the stack and returns it.
 * @example
 * const { withS3, withCloudFront } = Chainable(this, config);
 * const bucket = withS3();
 * const distro = withCloudFront({ source: bucket });
 */

export type ChainableConstructs = {
  withS3: () => s3.Bucket;
  withCloudFront: <TOrigin extends Construct>(params: WithCloudFrontParams<TOrigin>) => cf.Distribution;
  withBucketDeployment: (params: WithBucketDeploymentParams) => s3Deploy.BucketDeployment;
  withHostedZone: () => route53.IHostedZone;
  withRoute53: (params: WithRoute53Params) => route53.ARecord;
  withCertificate: (params: WithCertificateParams) => acm.Certificate;
  withCognito: (params: WithCognitoParams) => CognitoResources;
  outputs: (params: OutputsParams) => void;
};
