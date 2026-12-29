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

const numberOrInputText = z.union([z.number(), z.string()]);

export const taskSchema = z.object({
  id: z.string(),
  icon: z.string().optional(),
  name: z.string(),
  createdAt: z.number(),
  desc: z.string(),
  completedCycles: z.number(),
  estimatedCycles: numberOrInputText.optional(),
  tags: z.array(taskTagSchema),
  checklist: z.array(taskCheckListSchema).optional(),
  queued: z.boolean().optional(),
  index: z.number(),
  parentBoardKey: z.string(),
});
