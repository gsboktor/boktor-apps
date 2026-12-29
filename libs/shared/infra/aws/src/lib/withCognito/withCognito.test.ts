import * as cdk from 'aws-cdk-lib';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { IdentityPoolProviderType } from 'aws-cdk-lib/aws-cognito-identitypool';
import { Chainable } from '../chainable';
import { CognitoPlugins } from '../types';

function synthesize(plugins?: CognitoPlugins) {
  const stack = new cdk.Stack(new cdk.App(), 'CognitoTestStack');
  const { withCognito } = Chainable(stack, { environment: 'dev', domainName: 'test-domain' });
  const resources = withCognito({ userPoolName: 'test-users', passwordLength: 10, plugins });

  return { ...resources, template: Template.fromStack(stack) };
}

describe('withCognito', () => {
  test('creates a user pool with the given name and password length', () => {
    const { template } = synthesize();

    template.hasResourceProperties('AWS::Cognito::UserPool', {
      UserPoolName: 'test-users',
      AdminCreateUserConfig: { AllowAdminCreateUserOnly: false },
      Policies: { PasswordPolicy: { MinimumLength: 10, RequireSymbols: true } },
    });
  });

  test('creates only a Cognito sign-in when there is no identity provider', () => {
    const { template, userPool } = synthesize();

    template.resourceCountIs('AWS::Cognito::UserPoolIdentityProvider', 0);
    template.hasResourceProperties('AWS::Cognito::UserPoolClient', {
      ClientName: 'test-users-client-with-oauth',
      SupportedIdentityProviders: ['COGNITO'],
    });
    expect(userPool.identityProviders).toHaveLength(0);
  });

  test('adds a Google sign-in when Google is configured', () => {
    const { template } = synthesize({
      identityProviders: {
        [IdentityPoolProviderType.GOOGLE]: { clientId: 'google-id', clientSecret: 'google-secret' },
      },
    });

    template.hasResourceProperties('AWS::Cognito::UserPoolIdentityProvider', {
      ProviderName: 'Google',
      ProviderDetails: { client_id: 'google-id', client_secret: 'google-secret', authorize_scopes: 'email profile openid' },
    });
    template.hasResourceProperties('AWS::Cognito::UserPoolClient', {
      SupportedIdentityProviders: ['Google', 'COGNITO'],
    });
  });

  test('creates the client after the Google identity provider', () => {
    const { template } = synthesize({
      identityProviders: {
        [IdentityPoolProviderType.GOOGLE]: { clientId: 'google-id', clientSecret: 'google-secret' },
      },
    });
    const [googleProviderId] = Object.keys(template.findResources('AWS::Cognito::UserPoolIdentityProvider'));

    template.hasResource('AWS::Cognito::UserPoolClient', { DependsOn: Match.arrayWith([googleProviderId]) });
  });

  test('ignores an identity provider that it does not support', () => {
    const { template } = synthesize({
      identityProviders: {
        [IdentityPoolProviderType.FACEBOOK]: { clientId: 'facebook-id', clientSecret: 'facebook-secret' },
      },
    });

    template.resourceCountIs('AWS::Cognito::UserPoolIdentityProvider', 0);
    template.hasResourceProperties('AWS::Cognito::UserPoolClient', { SupportedIdentityProviders: ['COGNITO'] });
  });
});
