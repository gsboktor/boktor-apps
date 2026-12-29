import * as z from 'zod';

export const taskCheckListSchema = z.object({
  id: z.string(),
  estCycleCount: z.number(),
  name: z.string(),
  isCompleted: z.boolean(),
});

export const taskTagSchema = z.object({
  id: z.number(),
  label: z.string(),
  mainColor: z.string(),
  icon: z.string(),
});

export const taskSchema = z.object({
  id: z.string(),
  icon: z.string().optional(),
  name: z.string(),
  createdAt: z.number(),
  desc: z.string(),
  completedCycles: z.number(),
  // The task form saves the text of its number input, so saved tasks contain both types.
  estimatedCycles: z.union([z.number(), z.string()]).optional(),
  tags: z.array(taskTagSchema),
  checklist: z.array(taskCheckListSchema).optional(),
  queued: z.boolean().optional(),
  index: z.number(),
  parentBoardKey: z.string(),
});
