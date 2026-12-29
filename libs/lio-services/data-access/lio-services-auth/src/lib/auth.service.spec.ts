import {
  AdminCreateUserCommand,
  AdminGetUserCommand,
  AdminInitiateAuthCommand,
  AdminSetUserPasswordCommand,
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  NotAuthorizedException,
  SignUpCommand,
  UsernameExistsException,
  UserNotFoundException,
} from '@aws-sdk/client-cognito-identity-provider';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { OAuth2Client } from 'google-auth-library';
import { AuthService, CognitoService, googleClientProvider, GoogleService } from '../index';

const config = {
  NX_PUBLIC_COGNITO_CLIENT_ID: 'test-client',
  NX_PUBLIC_COGNITO_USER_POOL_ID: 'test-pool',
  NX_PUBLIC_GOOGLE_CLIENT_ID: 'google-client',
  GOOGLE_CLIENT_SECRET: 'google-secret',
  NX_PUBLIC_GOOGLE_REDIRECT_URI: 'http://localhost:4203/auth/google/callback',
};

interface FakeUser {
  email?: string;
  password?: string;
}

// Answers the Cognito commands from users that it keeps in memory.
class FakeCognitoClient {
  readonly users = new Map<string, FakeUser>();

  async send(command: unknown) {
    if (command instanceof SignUpCommand) {
      const { Username = '', Password, UserAttributes } = command.input;
      this.addUser(Username, { email: UserAttributes?.find(({ Name }) => Name === 'email')?.Value, password: Password });
      return {};
    }
    if (command instanceof AdminCreateUserCommand) {
      const { Username = '', UserAttributes } = command.input;
      this.addUser(Username, { email: UserAttributes?.find(({ Name }) => Name === 'email')?.Value });
      return {};
    }
    if (command instanceof AdminSetUserPasswordCommand) {
      this.findUser(command.input.Username).password = command.input.Password;
      return {};
    }
    if (command instanceof AdminGetUserCommand) {
      this.findUser(command.input.Username);
      return {};
    }
    if (command instanceof InitiateAuthCommand || command instanceof AdminInitiateAuthCommand) {
      const { USERNAME = '', PASSWORD } = command.input.AuthParameters ?? {};
      if (this.findUser(USERNAME).password !== PASSWORD) {
        throw new NotAuthorizedException({ message: 'Incorrect username or password.', $metadata: {} });
      }
      return {
        AuthenticationResult: {
          AccessToken: `access-${USERNAME}`,
          RefreshToken: `refresh-${USERNAME}`,
          IdToken: `id-${USERNAME}`,
        },
      };
    }
    throw new Error('The fake Cognito client does not know this command');
  }

  private addUser(username: string, user: FakeUser) {
    if (this.users.has(username)) {
      throw new UsernameExistsException({ message: 'User already exists', $metadata: {} });
    }
    this.users.set(username, user);
  }

  private findUser(username = '') {
    const user = this.users.get(username);
    if (!user) throw new UserNotFoundException({ message: 'User does not exist.', $metadata: {} });
    return user;
  }
}

// Exchanges each registered code for the ID token of one Google user.
class FakeGoogleClient {
  readonly idTokens = new Map<string, string | undefined>();

  async getToken(code: string) {
    return { tokens: { id_token: this.idTokens.get(code) } };
  }
}

const createIdToken = (payload: Record<string, unknown>) =>
  ['header', Buffer.from(JSON.stringify(payload)).toString('base64url'), 'signature'].join('.');

const setup = async () => {
  const cognito = new FakeCognitoClient();
  const google = new FakeGoogleClient();
  const module = await Test.createTestingModule({
    providers: [
      AuthService,
      CognitoService,
      GoogleService,
      { provide: ConfigService, useValue: new ConfigService(config) },
      { provide: CognitoIdentityProviderClient, useValue: cognito },
      { provide: OAuth2Client, useValue: google },
    ],
  }).compile();

  return { cognito, google, authService: module.get(AuthService), cognitoService: module.get(CognitoService) };
};

afterEach(() => jest.restoreAllMocks());

it('writes no personal data to the console', async () => {
  const calls = (['log', 'error', 'warn', 'info'] as const).map((method) => jest.spyOn(console, method));
  const { authService, google } = await setup();
  google.idTokens.set('code-1', createIdToken({ email: 'zoe@example.com', name: 'Zoe' }));

  await authService.signUp({ email: 'ada@example.com', password: 'Passw0rd!', user_name: 'ada' });
  await authService.signIn({ email: 'ada', password: 'Passw0rd!' });
  await authService.handleGoogleCallback('code-1');

  calls.forEach((call) => expect(call).not.toHaveBeenCalled());
});

describe('password sign-up and sign-in', () => {
  it('creates a Cognito user who can sign in', async () => {
    const { authService, cognito } = await setup();

    await authService.signUp({ email: 'ada@example.com', password: 'Passw0rd!', user_name: 'ada' });

    expect(cognito.users.get('ada')).toEqual({ email: 'ada@example.com', password: 'Passw0rd!' });
    await expect(authService.signIn({ email: 'ada', password: 'Passw0rd!' })).resolves.toBeUndefined();
  });

  it('rejects a wrong password with the Cognito error', async () => {
    const { authService } = await setup();
    await authService.signUp({ email: 'ada@example.com', password: 'Passw0rd!', user_name: 'ada' });

    await expect(authService.signIn({ email: 'ada', password: 'wrong' })).rejects.toBeInstanceOf(NotAuthorizedException);
  });

  it('rejects a user name that exists', async () => {
    const { authService } = await setup();
    const credentials = { email: 'ada@example.com', password: 'Passw0rd!', user_name: 'ada' };
    await authService.signUp(credentials);

    await expect(authService.signUp(credentials)).rejects.toBeInstanceOf(UsernameExistsException);
  });
});

describe('validateExistingUser', () => {
  it('tells whether the user exists', async () => {
    const { cognito, cognitoService } = await setup();
    cognito.users.set('ada', {});

    await expect(cognitoService.validateExistingUser('ada')).resolves.toBe(true);
    await expect(cognitoService.validateExistingUser('grace')).resolves.toBe(false);
  });
});

describe('Google sign-in', () => {
  it('creates a Cognito user from the Google profile and returns the Cognito tokens', async () => {
    const { authService, cognito, google } = await setup();
    google.idTokens.set('code-1', createIdToken({ email: 'zoe@example.com', name: 'Zoë de la Cruz' }));

    await expect(authService.handleGoogleCallback('code-1')).resolves.toEqual({
      access_token: 'access-ZoëdelaCruz',
      refresh_token: 'refresh-ZoëdelaCruz',
      id_token: 'id-ZoëdelaCruz',
    });
    expect(cognito.users.get('ZoëdelaCruz')?.email).toBe('zoe@example.com');
  });

  it('fails when Google returns no ID token', async () => {
    const { authService, google } = await setup();
    google.idTokens.set('code-1', undefined);

    await expect(authService.handleGoogleCallback('code-1')).rejects.toThrow('No ID token received from Google');
  });

  it('fails without creating a user when the ID token has no email', async () => {
    const { authService, cognito, google } = await setup();
    google.idTokens.set('code-1', createIdToken({ name: 'Ada' }));

    await expect(authService.handleGoogleCallback('code-1')).rejects.toThrow('The token payload does not have the expected fields');
    expect(cognito.users.size).toBe(0);
  });

  it('explains which step failed when Cognito rejects the user', async () => {
    const { authService, cognito, google } = await setup();
    cognito.users.set('Ada', {});
    google.idTokens.set('code-1', createIdToken({ email: 'ada@example.com', name: 'Ada' }));

    await expect(authService.handleGoogleCallback('code-1')).rejects.toMatchObject({
      message: 'Cognito could not sign in the Google user (UsernameExistsException)',
      cause: expect.any(UsernameExistsException),
    });
  });

  it('configures the Google client from the environment', async () => {
    const module = await Test.createTestingModule({
      providers: [GoogleService, googleClientProvider, { provide: ConfigService, useValue: new ConfigService(config) }],
    }).compile();

    const url = new URL(await module.get(GoogleService).getGoogleAuthUrl());

    expect(url.origin).toBe('https://accounts.google.com');
    expect(url.searchParams.get('client_id')).toBe('google-client');
    expect(url.searchParams.get('redirect_uri')).toBe(config.NX_PUBLIC_GOOGLE_REDIRECT_URI);
    expect(url.searchParams.get('scope')).toBe('email profile openid');
    expect(module.get(OAuth2Client)._clientSecret).toBe('google-secret');
  });
});
