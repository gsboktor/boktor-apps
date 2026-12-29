import { Todo, todoSchema } from './todo';

export const fetchTodos = (): Todo[] => {
  const savedTodos = sessionStorage.getItem('todos');

  return savedTodos ? todoSchema.array().parse(JSON.parse(savedTodos)) : [];
};
