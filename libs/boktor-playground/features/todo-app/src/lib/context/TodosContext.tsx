import { compareAsc, format } from 'date-fns';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { fetchTodos } from './fetchTodos';
import { CreateTodoPayload, DeleteTodoPayload, Status, Todo, UpdateTodoPayload } from './todo';

export type TodosContextType = {
  addTodo: (todo: CreateTodoPayload) => void;
  deleteTodo: (deleteTodo: DeleteTodoPayload) => void;
  updateTodo: (updatedTodo: UpdateTodoPayload) => void;
  todos: Todo[];
  maxPages: number;
  currPage: number;
  setCurrPage: React.Dispatch<React.SetStateAction<number>>;
};

const TodosContext = createContext<TodosContextType | null>(null);

export const useTodos = () => {
  const context = useContext(TodosContext);
  if (!context) throw new Error('useTodos needs a TodosProvider above it');

  return context;
};

const OFF_SET = 5;

export const TodosProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>(() => fetchTodos());
  const [currPage, setCurrPage] = useState<number>(0);

  const addTodo = useCallback(
    (todo: CreateTodoPayload) => {
      const created_at = format(Date.now(), 'PPpp');
      const payload: Todo = {
        id: uuidv4(),
        created_at: created_at,
        updated_at: created_at,
        content: todo.content,
        status: Status.IN_PROGRESS,
      };

      sessionStorage.setItem('todos', JSON.stringify([...fetchTodos(), payload]));

      setTodos((prev) => [...prev, payload]);
    },
    [setTodos],
  );

  const updateTodo = useCallback(
    (updatedTodo: UpdateTodoPayload) => {
      const updated_at = format(Date.now(), 'PPpp');
      const idx = todos.findIndex((todo) => todo.id === updatedTodo.id);

      todos[idx] = { ...todos[idx], ...updatedTodo, updated_at: updated_at };

      const currTodos = fetchTodos();
      const sessionIdx = currTodos.findIndex((todo) => todo.id === updatedTodo.id);

      currTodos[sessionIdx] = { ...todos[idx], ...updatedTodo, updated_at: updated_at };

      sessionStorage.setItem('todos', JSON.stringify(currTodos));
      setTodos([...todos]);
    },
    [setTodos, todos],
  );

  const deleteTodo = useCallback(
    (deleteTodo: DeleteTodoPayload) => {
      const cachedTodos = fetchTodos();
      const removeIdx = cachedTodos.findIndex((todo) => todo.id === deleteTodo.id);

      cachedTodos.splice(removeIdx, 1);
      sessionStorage.setItem('todos', JSON.stringify(cachedTodos));

      const newTodos = [...todos];
      const newTodosRemoveIdx = newTodos.findIndex((todo) => todo.id === deleteTodo.id);
      newTodos.splice(newTodosRemoveIdx, 1);

      setTodos([...newTodos]);
    },
    [todos, setTodos],
  );

  const value = useMemo<TodosContextType>(
    () => ({
      maxPages: Math.ceil(todos.length / OFF_SET),
      currPage: currPage,
      setCurrPage,
      addTodo: addTodo,
      updateTodo: updateTodo,
      deleteTodo: deleteTodo,
      todos: todos.sort((t1, t2) => compareAsc(t2.updated_at, t1.updated_at)).slice(currPage * OFF_SET, currPage * OFF_SET + OFF_SET),
    }),

    [addTodo, updateTodo, deleteTodo, todos, currPage, setCurrPage],
  );

  return <TodosContext.Provider value={value}>{children}</TodosContext.Provider>;
};
