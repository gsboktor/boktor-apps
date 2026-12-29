import * as cdk from 'aws-cdk-lib';
import { aws_cognito } from 'aws-cdk-lib';
import { IdentityPoolProviderType } from 'aws-cdk-lib/aws-cognito-identitypool';
import { Context, IdentityProviderConfig, WithCognitoParams } from '../types';

const C_DEFAULTS: (PASS_MIN: number) => Partial<cdk.aws_cognito.UserPoolProps> = (PASS_MIN: number) => ({
  standardAttributes: {
    email: {
      required: true,
      mutable: false,
    },
    preferredUsername: {
      required: true,
      mutable: true,
    },
  },
  passwordPolicy: {
    minLength: PASS_MIN,
    requireSymbols: true,
  },
  signInAliases: {
    email: true,
    username: true,
  },
});

function createUserPool({ ctx, config }: Context, { userPoolName, passwordLength }: WithCognitoParams) {
  return new aws_cognito.UserPool(ctx, `${config.domainName}-cognito-userpool-resource-${config.environment}`, {
    userPoolName: userPoolName,
    selfSignUpEnabled: true,
    accountRecovery: aws_cognito.AccountRecovery.EMAIL_ONLY,
    removalPolicy: cdk.RemovalPolicy.DESTROY,
    userVerification: {
      emailStyle: aws_cognito.VerificationEmailStyle.CODE,
    },
    ...C_DEFAULTS(passwordLength),
  });
}

function addGoogleProvider({ ctx, config }: Context, userPool: aws_cognito.UserPool, provider: IdentityProviderConfig) {
  const googleProvider = new aws_cognito.UserPoolIdentityProviderGoogle(ctx, `${config.domainName}-google-idp-${config.environment}`, {
    clientId: provider.clientId,
    clientSecretValue: cdk.SecretValue.unsafePlainText(provider.clientSecret),
    userPool: userPool,
    scopes: ['email', 'profile', 'openid'],
    attributeMapping: {
      email: aws_cognito.ProviderAttribute.GOOGLE_EMAIL,
      preferredUsername: aws_cognito.ProviderAttribute.GOOGLE_GIVEN_NAME,
      profilePicture: aws_cognito.ProviderAttribute.GOOGLE_PICTURE,
    },
  });

  // The constructor already registers the provider. This second call puts it twice in lio's "UserPool Providers" output.
  // Without the call, the deployed template changes.
  userPool.registerIdentityProvider(googleProvider);

  return googleProvider;
}

function createUserPoolClient(
  { ctx, config }: Context,
  userPool: aws_cognito.UserPool,
  userPoolName: string,
  supportedIdentityProviders: aws_cognito.UserPoolClientIdentityProvider[],
) {
  return new aws_cognito.UserPoolClient(ctx, `${config.domainName}-cognito-userpool-client-resource-${config.environment}`, {
    userPool,
    userPoolClientName: `${userPoolName}-client-with-oauth`,
    preventUserExistenceErrors: true,
    accessTokenValidity: cdk.Duration.days(1),
    refreshTokenValidity: cdk.Duration.days(7),
    authFlows: {
      userPassword: true,
      custom: true,
      userSrp: true,
      adminUserPassword: true,
    },
    oAuth: {
      callbackUrls: ['http://localhost:4203/auth/callback', 'http://localhost:5173/auth/callback'],
      defaultRedirectUri: 'http://localhost:4203/auth/callback',
      flows: {
        authorizationCodeGrant: true,
      },
      scopes: [aws_cognito.OAuthScope.EMAIL, aws_cognito.OAuthScope.PROFILE, aws_cognito.OAuthScope.OPENID],
    },
    supportedIdentityProviders,
  });
}

export function withCognito(this: Context, params: WithCognitoParams) {
  const { GOOGLE, COGNITO } = aws_cognito.UserPoolClientIdentityProvider;
  const googleConfig = params.plugins?.identityProviders?.[IdentityPoolProviderType.GOOGLE];

  const userPool = createUserPool(this, params);
  const googleProvider = googleConfig && addGoogleProvider(this, userPool, googleConfig);
  const userPoolClient = createUserPoolClient(this, userPool, params.userPoolName, googleProvider ? [GOOGLE, COGNITO] : [COGNITO]);

  // CloudFormation must create the provider before a client that names it.
  if (googleProvider) userPoolClient.node.addDependency(googleProvider);

  return { userPool, userPoolClient };
}
