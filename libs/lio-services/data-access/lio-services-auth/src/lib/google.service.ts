import { Injectable } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class GoogleService {
  constructor(private googleOAuthClient: OAuth2Client) {}

  async getGoogleAuthUrl() {
    try {
      const url = this.googleOAuthClient.generateAuthUrl({
        access_type: 'offline',
        scope: ['email', 'profile', 'openid'],
        prompt: 'consent',
      });

      return url;
    } catch (e) {
      console.error('Encountered google oauth error', JSON.stringify(e));
      throw e;
    }
  }

  async handleGoogleRedirect(code: string) {
    const { tokens } = await this.googleOAuthClient.getToken(code);

    if (!tokens.id_token) {
      throw new Error('No ID token received from Google');
    }

    return tokens;
  }
}
