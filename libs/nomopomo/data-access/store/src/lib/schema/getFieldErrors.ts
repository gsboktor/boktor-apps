import type { ZodError } from 'zod';

export type FieldError = { valid: boolean; message: string };

export const getFieldErrors = (error: ZodError): Record<string, FieldError> =>
  Object.fromEntries(error.errors.map(({ path, message }) => [path[0], { valid: false, message }]));
