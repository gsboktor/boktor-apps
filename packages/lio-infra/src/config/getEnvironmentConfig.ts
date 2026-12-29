import { LioEnvConfig } from '../types/LioEnvConfig';

export const getEnvironmentConfig = (context: string): LioEnvConfig => {
  const contextEnv = context;

  // The PR synth job does not set these variables, so a missing value must not stop the synth.
  const googleClientId = process.env.GOOGLE_AUTH_CLIENT_ID ?? '';
  const googleClientSecret = process.env.GOOGLE_AUTH_CLIENT_SECRET ?? '';

  const enviornmentMapper: Record<string, LioEnvConfig> = {
    ['development']: {
      environment: 'dev',
      domainName: 'lio.io',
      subDomain: 'dev',
      googleClientId,
      googleClientSecret,
    },
    ['production']: {
      environment: 'prod',
      domainName: 'lio.io',
      googleClientId,
      googleClientSecret,
    },
  };

  return enviornmentMapper[contextEnv];
};
