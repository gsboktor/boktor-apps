import { z } from 'zod';

export enum Status {
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export const todoSchema = z.object({
  id: z.string(),
  content: z.string(),
  status: z.nativeEnum(Status),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Todo = z.infer<typeof todoSchema>;

export type CreateTodoPayload = Pick<Todo, 'content'>;

export type UpdateTodoPayload = Omit<Todo, 'created_at' | 'updated_at'>;

export type DeleteTodoPayload = Pick<Todo, 'id'>;
