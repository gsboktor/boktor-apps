import * as cdk from 'aws-cdk-lib';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';

import path from 'path';

import { Construct } from 'constructs';
import { EnvironmentConfig } from '../config';
import { BasicAuthSecret, CognitoUserPool } from '../constructs';

interface NomopomoCfS3StackProps extends cdk.StackProps {
  environmentConfig: EnvironmentConfig;
}

// The logical ID of each resource comes from its scope and its construct ID. Keep both when you move a resource,
// because AWS replaces a resource when its logical ID changes.
export class NomopomoCfS3Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: NomopomoCfS3StackProps) {
    super(scope, id, props);

    const { environmentConfig } = props;
    const { environment } = environmentConfig;

    const websiteBucket = this.createWebsiteBucket(environment);
    const lambdaAuthorizer = this.createLambdaAuthorizer(environmentConfig);
    const distribution = this.createDistribution(environment, websiteBucket, lambdaAuthorizer);

    const { userPool, userPoolClient } = new CognitoUserPool(this, {
      id: `nomopomo-cognito-user-pool-construct-${environment}`,
      env: environment,
    });

    new s3deploy.BucketDeployment(this, `DeployNomopomoStaticAssets-${environment}`, {
      sources: [s3deploy.Source.asset('../../dist/packages/nomopomo')],
      destinationBucket: websiteBucket,
      distribution: distribution,
      distributionPaths: ['/*'],
    });

    this.addOutput('Nomopomo Userpool Id', userPool.userPoolId, 'User pool id for Nomopomo users.');
    this.addOutput('Nomopomo Userpool Client Id', userPoolClient.userPoolClientId, 'User pool client id for Nomopomo userpool');
    this.addOutput('DistributionDomainName', distribution.distributionDomainName, 'Website URL');
    this.addOutput('S3ObjectDomainName', websiteBucket.bucketDomainName, 'Bucket URL');

    this.addTags(environment);
  }

  private createWebsiteBucket(environment: string): s3.Bucket {
    return new s3.Bucket(this, `nomopomo-web-bucket-resource-${environment}`, {
      bucketName: `nomopomo-web-static-${environment}`,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
      objectOwnership: s3.ObjectOwnership.BUCKET_OWNER_ENFORCED,
      enforceSSL: true,
    });
  }

  /** Production is public, so it has no authorizer. */
  private createLambdaAuthorizer(environmentConfig: EnvironmentConfig): cloudfront.experimental.EdgeFunction | undefined {
    const { environment, basicAuthUsername, basicAuthPassword } = environmentConfig;
    if (environment === 'prod') return undefined;

    if (basicAuthUsername === undefined || basicAuthPassword === undefined) {
      throw new Error('Set LAMBDA_BASIC_AUTH_USERNAME and LAMBDA_BASIC_AUTH_PASSWORD to synthesize a non-production stack');
    }

    const authSecret = new BasicAuthSecret(this, `nomopomo-basic-auth-construct-${environment}`, {
      env: environment,
      username: basicAuthUsername,
      password: basicAuthPassword,
    });

    return new cloudfront.experimental.EdgeFunction(this, `nomopomo-authorizer-function-${environment}`, {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      role: this.createAuthorizerRole(environment, authSecret),
      code: lambda.Code.fromAsset(path.join(__dirname, './functions/auth-handler')),
    });
  }

  private createAuthorizerRole(environment: string, authSecret: BasicAuthSecret): iam.Role {
    const role = new iam.Role(this, `nomopomo-auth-lambda-role-${environment}`, {
      assumedBy: new iam.CompositePrincipal(
        new iam.ServicePrincipal('lambda.amazonaws.com'),
        new iam.ServicePrincipal('edgelambda.amazonaws.com'),
      ),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AWSLambdaBasicExecutionRole'),
        iam.ManagedPolicy.fromAwsManagedPolicyName('SecretsManagerReadWrite'),
      ],
    });

    authSecret.basicAuthSecret.grantRead(role);
    authSecret.encryptKey.grantDecrypt(role);
    return role;
  }

  private createDistribution(
    environment: string,
    websiteBucket: s3.Bucket,
    lambdaAuthorizer?: cloudfront.experimental.EdgeFunction,
  ): cloudfront.Distribution {
    return new cloudfront.Distribution(this, `nomopomo-cfn-distribution-${environment}`, {
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(websiteBucket),
        edgeLambdas: lambdaAuthorizer && [
          {
            functionVersion: lambdaAuthorizer.currentVersion,
            eventType: cloudfront.LambdaEdgeEventType.VIEWER_REQUEST,
          },
        ],
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
        cachedMethods: cloudfront.CachedMethods.CACHE_GET_HEAD,
        compress: true,
      },
      defaultRootObject: 'index.html',
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
        },
      ],
    });
  }

  private addOutput(id: string, value: string, description: string): void {
    new cdk.CfnOutput(this, id, { value, description });
  }

  private addTags(environment: string): void {
    const tags = cdk.Tags.of(this);
    tags.add('Environment', environment);
    tags.add('Project', 'nomopomo');
    tags.add('ManagedBy', 'CDK');
    tags.add('Author', 'George Boktor');
  }
}
