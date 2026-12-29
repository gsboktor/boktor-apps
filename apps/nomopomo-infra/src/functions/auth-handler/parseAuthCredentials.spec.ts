import { parseAuthCredentials } from './parseAuthCredentials';

describe('parseAuthCredentials', () => {
  it('returns the username and the password', () => {
    const secret = JSON.stringify({ username: 'test-user', password: 'test-password' });

    expect(parseAuthCredentials(secret)).toEqual({ username: 'test-user', password: 'test-password' });
  });

  it.each([
    ['a missing password', { username: 'test-user' }],
    ['an empty username', { username: '', password: 'test-password' }],
    ['a password that is not text', { username: 'test-user', password: 1234 }],
    ['a value that is not an object', null],
  ])('rejects %s', (_, value) => {
    expect(() => parseAuthCredentials(JSON.stringify(value))).toThrow('does not have the expected fields');
  });

  it('does not show the secret when it is not JSON', () => {
    expect(() => parseAuthCredentials('test-password')).toThrow(new Error('The basic auth secret is not valid JSON'));
  });
});
