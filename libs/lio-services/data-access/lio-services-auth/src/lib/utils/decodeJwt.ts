import { z } from 'zod';

/** Hides the original parse error, because it quotes the payload, which contains personal data. */
const parsePayload = (token: string): unknown => {
  const payload = token.split('.')[1] ?? '';

  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    throw new Error('The token does not contain a JSON payload');
  }
};

export const decodeJwt = <Schema extends z.ZodTypeAny>(token: string, schema: Schema): z.infer<Schema> => {
  const result = schema.safeParse(parsePayload(token));

  if (!result.success) {
    throw new Error('The token payload does not have the expected fields', { cause: result.error });
  }

  return result.data;
};
