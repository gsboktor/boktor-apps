import { useTodos } from '../context/TodosContext';

export const TodosActionBar = () => {
  const { addTodo } = useTodos();
  return (
    <div>
      <button onClick={() => addTodo({ content: 'New Todo!' })}>Todo</button>
    </div>
  );
};
