import { Injectable } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class GoogleService {
  constructor(private googleOAuthClient: OAuth2Client) {}

  async getGoogleAuthUrl() {
    return this.googleOAuthClient.generateAuthUrl({
      access_type: 'offline',
      scope: ['email', 'profile', 'openid'],
      prompt: 'consent',
    });
  }

  async handleGoogleRedirect(code: string) {
    const { tokens } = await this.googleOAuthClient.getToken(code);

    if (!tokens.id_token) {
      throw new Error('No ID token received from Google');
    }

    return tokens;
  }
}
