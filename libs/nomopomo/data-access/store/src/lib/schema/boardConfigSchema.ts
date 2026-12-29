import * as z from 'zod';

export const boardConfigSchema = z.object({
  theme: z.string().optional(),
  taskCount: z.number(),
});
