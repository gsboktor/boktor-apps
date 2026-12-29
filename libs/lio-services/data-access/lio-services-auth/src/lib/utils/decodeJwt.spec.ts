import { z } from 'zod';
import { decodeJwt } from './decodeJwt';

const schema = z.object({ email: z.string() });
const createToken = (payload: string) => `header.${Buffer.from(payload).toString('base64url')}.signature`;

describe('decodeJwt', () => {
  it('returns the fields of the schema', () => {
    expect(decodeJwt(createToken('{"email":"zoë@example.com","sub":"1"}'), schema)).toEqual({ email: 'zoë@example.com' });
  });

  it('rejects a payload without the expected fields', () => {
    expect(() => decodeJwt(createToken('{"sub":"1"}'), schema)).toThrow('The token payload does not have the expected fields');
  });

  it.each(['', 'no-dots', createToken('secret-text')])('rejects %p without quoting it', (token) => {
    expect(() => decodeJwt(token, schema)).toThrow(/^The token does not contain a JSON payload$/);
  });
});
