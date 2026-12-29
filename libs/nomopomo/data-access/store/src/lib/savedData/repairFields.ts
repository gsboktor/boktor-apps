import type { ZodType, ZodTypeDef } from 'zod';

export const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/** Do not pass a saved value to this function: the values are the user's own text. */
export const warnAboutSavedData = (problem: string) => console.warn(`Saved nomopomo data has an unexpected format: ${problem}`);

/** Keeps each field that the schema accepts. A field that it rejects gets its fallback, or is left out if it has none. */
export const repairFields = <T>(schema: ZodType<T, ZodTypeDef, unknown>, saved: Record<string, unknown>, getFallback: () => T) => {
  const result = schema.safeParse(saved);
  if (result.success) return result.data;

  const rejected = new Set(result.error.issues.map(({ path }) => String(path[0])));
  warnAboutSavedData(`replaced ${[...rejected].join(', ')}`);

  const accepted = Object.fromEntries(Object.entries(saved).filter(([field]) => !rejected.has(field)));
  return schema.parse({ ...getFallback(), ...accepted });
};
