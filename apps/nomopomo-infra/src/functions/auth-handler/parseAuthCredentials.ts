export interface AuthCredentials {
  username: string;
  password: string;
}

const isFilledText = (value: unknown): value is string => typeof value === 'string' && value !== '';

const isAuthCredentials = (value: unknown): value is AuthCredentials =>
  typeof value === 'object' &&
  value !== null &&
  'username' in value &&
  'password' in value &&
  isFilledText(value.username) &&
  isFilledText(value.password);

/** Hides the original parse error, because it quotes the secret. */
const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('The basic auth secret is not valid JSON');
  }
};

export const parseAuthCredentials = (secret: string): AuthCredentials => {
  const credentials = parseJson(secret);
  if (!isAuthCredentials(credentials)) throw new Error('The basic auth secret does not have the expected fields');

  return credentials;
};
