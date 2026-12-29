import { CognitoIdentityProviderClient } from '@aws-sdk/client-cognito-identity-provider';
import { FactoryProvider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';

export const cognitoClientProvider: FactoryProvider<CognitoIdentityProviderClient> = {
  provide: CognitoIdentityProviderClient,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) =>
    new CognitoIdentityProviderClient({ region: configService.get<string>('NX_PUBLIC_AWS_REGION') }),
};

export const googleClientProvider: FactoryProvider<OAuth2Client> = {
  provide: OAuth2Client,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) =>
    new OAuth2Client({
      clientId: configService.get<string>('NX_PUBLIC_GOOGLE_CLIENT_ID'),
      clientSecret: configService.get<string>('NX_PUBLIC_GOOGLE_CLIENT_SECRET'),
      redirectUri: configService.get<string>('NX_PUBLIC_GOOGLE_REDIRECT_URI'),
    }),
};
