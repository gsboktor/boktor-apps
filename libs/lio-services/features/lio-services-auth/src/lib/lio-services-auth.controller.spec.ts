import { AuthService } from '@boktor-apps/lio-services/data-access/lio-services-auth';
import { INestApplication } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { LioServicesAuthModule } from '../index';

const frontendUrl = 'http://localhost:4202/';

const testConfig = () => ({
  NX_PUBLIC_LIO_FRONTEND_BASE_URL: frontendUrl,
  NX_PUBLIC_AWS_REGION: 'us-east-1',
  NX_PUBLIC_COGNITO_CLIENT_ID: 'test-client',
  NX_PUBLIC_COGNITO_USER_POOL_ID: 'test-pool',
});

// Keeps the users in memory instead of in Cognito.
class FakeAuthService {
  readonly passwords = new Map<string, string>();

  async signUp({ email, password }: { email: string; password: string; user_name: string }) {
    this.passwords.set(email, password);
  }

  async signIn({ email, password }: { email: string; password: string }) {
    if (this.passwords.get(email) !== password) throw new Error('Incorrect username or password.');
  }

  async getGoogleAuthUrl() {
    return 'https://accounts.google.com/fake';
  }

  async handleGoogleCallback() {
    return { access_token: 'access', refresh_token: 'refresh', id_token: 'id' };
  }
}

describe('auth routes', () => {
  let app: INestApplication;
  let baseUrl: string;

  const post = (path: string, body: object) =>
    fetch(`${baseUrl}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [LioServicesAuthModule, ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true, load: [testConfig] })],
    })
      .overrideProvider(AuthService)
      .useValue(new FakeAuthService())
      .compile();

    app = module.createNestApplication({ logger: false });
    await app.listen(0, '127.0.0.1');
    baseUrl = await app.getUrl();
  });

  afterEach(() => app.close());

  it('signs up a user, who can then sign in', async () => {
    const credentials = { email: 'ada@example.com', password: 'Passw0rd!' };

    const signUp = await post('/auth/signUp', { ...credentials, user_name: 'ada' });
    const signIn = await post('/auth/signIn', credentials);

    expect([signUp.status, await signUp.text()]).toEqual([200, '']);
    expect([signIn.status, await signIn.text()]).toEqual([200, '']);
  });

  it('answers a failed sign-in with status 500 and no details', async () => {
    const response = await post('/auth/signIn', { email: 'ada@example.com', password: 'wrong' });

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ statusCode: 500, message: 'Internal server error' });
  });

  it('redirects to the Google sign-in page', async () => {
    const response = await fetch(`${baseUrl}/auth/google`, { redirect: 'manual' });

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://accounts.google.com/fake');
  });

  it('stores the tokens in HTTP-only cookies and redirects to the web app after Google sign-in', async () => {
    const response = await fetch(`${baseUrl}/auth/google/callback?code=abc`, { redirect: 'manual' });

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe(frontendUrl);
    expect(response.headers.getSetCookie()).toEqual([
      'access_token=access; Path=/; HttpOnly',
      'refresh_token=refresh; Path=/; HttpOnly',
    ]);
  });
});
