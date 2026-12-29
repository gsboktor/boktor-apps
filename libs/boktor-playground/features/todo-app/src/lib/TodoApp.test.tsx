import { fireEvent, render, screen } from '@testing-library/react';
import { TodoApp } from './TodoApp';

const savedTodo = (n: number) => ({
  id: `id-${n}`,
  content: `Task ${n}`,
  status: 'IN_PROGRESS',
  created_at: `Dec ${n}, 2025, 10:00:00 AM`,
  updated_at: `Dec ${n}, 2025, 10:00:00 AM`,
});

const save = (count: number) =>
  sessionStorage.setItem('todos', JSON.stringify(Array.from({ length: count }, (_, i) => savedTodo(i + 1))));

const readSaved = () => JSON.parse(sessionStorage.getItem('todos') ?? '[]');

const click = (name: string | RegExp) => fireEvent.click(screen.getAllByRole('button', { name })[0]);

describe('TodoApp', () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => jest.restoreAllMocks());

  test('starts without todos when nothing is saved', () => {
    render(<TodoApp />);

    expect(screen.queryAllByRole('textbox')).toHaveLength(0);
  });

  test('shows the saved todos, five on each page, with the last changed first', () => {
    save(6);
    render(<TodoApp />);

    expect(screen.getAllByRole('textbox')).toHaveLength(5);
    expect(screen.getByDisplayValue('Task 6')).toBeTruthy();

    click('2');
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(screen.getByDisplayValue('Task 1')).toBeTruthy();
  });

  test('stops with an error when the saved todos have the wrong shape', () => {
    jest.spyOn(console, 'error').mockImplementation();
    sessionStorage.setItem('todos', JSON.stringify([{ id: 'id-1' }]));

    expect(() => render(<TodoApp />)).toThrow('content');
  });

  test('adds a todo and saves it', () => {
    render(<TodoApp />);
    click('Todo');
    click('Todo');

    expect(screen.getAllByDisplayValue('New Todo!')).toHaveLength(2);
    expect(readSaved()).toEqual([
      expect.objectContaining({ content: 'New Todo!', status: 'IN_PROGRESS' }),
      expect.objectContaining({ content: 'New Todo!', status: 'IN_PROGRESS' }),
    ]);
  });

  test('changes the text of a todo and saves it', () => {
    save(1);
    render(<TodoApp />);
    click('Edit');
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'New text' } });
    click('Submit Changes!');

    expect(screen.getByDisplayValue('New text')).toBeTruthy();
    expect(readSaved()).toEqual([expect.objectContaining({ id: 'id-1', content: 'New text' })]);
  });

  test('marks a todo as done and saves it', () => {
    save(1);
    render(<TodoApp />);
    click('Mark as Done');

    expect(screen.getByText('Status: DONE')).toBeTruthy();
    expect(readSaved()).toEqual([expect.objectContaining({ id: 'id-1', status: 'DONE' })]);
  });

  test('deletes a todo from the page and from the saved todos', () => {
    save(2);
    render(<TodoApp />);
    click('Delete');

    expect(screen.queryByDisplayValue('Task 2')).toBeNull();
    expect(readSaved()).toEqual([savedTodo(1)]);
  });
});
