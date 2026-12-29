import type { z } from 'zod';
import type { taskCheckListSchema, taskSchema, taskTagSchema } from '../schema/taskSchema';

export type TaskCheckList = z.infer<typeof taskCheckListSchema>;

export type TaskTag = z.infer<typeof taskTagSchema>;

export type Task = z.infer<typeof taskSchema>;

export type AccessibleTaskMap = { [id: string]: Task };
