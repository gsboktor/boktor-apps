import type { Active, DragEndEvent, DragStartEvent, Over } from '@dnd-kit/core';
import {
  activeDragBoardId,
  activeDragTaskAtom,
  activeModalAtom,
  boardEnumAtom,
  boardFormErrors,
  boardOperations,
  createNewBoardAtom,
  deleteBoardTaskAtom,
  handleBoardsDragOver,
  handleDragEndAtom,
  handleDragStartAtom,
  kanbanBoardsAtom,
  kanbanConfigAtom,
  moveBoardTaskAtom,
  setBoardFormValues,
  setTaskFormValues,
  store,
  Task,
  taskFieldErrors,
  updateBoardTaskAtom,
  validateBoardForm,
  validateFormAtom,
} from '../index';

const createTask = (id: string, parentBoardKey: string): Task => ({
  id,
  name: `Task ${id}`,
  desc: 'A task',
  createdAt: 1,
  completedCycles: 0,
  estimatedCycles: 1,
  tags: [],
  index: 0,
  parentBoardKey,
});

const readBoards = () =>
  Object.fromEntries(Object.entries(store.get(kanbanBoardsAtom)).map(([board, tasks]) => [board, Object.keys(tasks)]));

const readSavedBoards = () => JSON.parse(localStorage.getItem('nomo-boards') ?? '{}');

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => undefined);
  store.set(boardEnumAtom, ['Backlog', 'Active', 'Done']);
  store.set(kanbanConfigAtom, { Backlog: { theme: '#a6d6c9', taskCount: 3 }, Active: { taskCount: 1 }, Done: { taskCount: 0 } });
  store.set(kanbanBoardsAtom, {
    Backlog: { a: createTask('a', 'Backlog'), b: createTask('b', 'Backlog'), c: createTask('c', 'Backlog') },
    Active: { d: createTask('d', 'Active') },
    Done: {},
  });
});

afterEach(() => jest.restoreAllMocks());

describe('task form', () => {
  it('adds the task to its board, counts it and closes the modal', () => {
    store.set(activeModalAtom, { show: true });
    store.set(setTaskFormValues, { name: 'New task', desc: 'Some text', parentBoardKey: 'Active', estimatedCycles: 4 });
    store.set(validateFormAtom, undefined);

    const added = store.get(boardOperations).getBoardTasksAsArray('Active')[1];
    expect(added).toMatchObject({
      name: 'New task',
      desc: 'Some text',
      parentBoardKey: 'Active',
      estimatedCycles: 4,
      completedCycles: 0,
      index: 2,
      tags: [],
      checklist: [],
    });
    expect(readSavedBoards().Active[added.id]).toEqual(added);
    expect(store.get(kanbanConfigAtom)['Active']).toEqual({ taskCount: 2 });
    expect(store.get(activeModalAtom)?.show).toBe(false);
    expect(store.get(setTaskFormValues)).toEqual({});
  });

  it('reports each field that is missing and adds nothing', () => {
    const before = readBoards();
    store.set(setTaskFormValues, { name: 'x' });
    store.set(validateFormAtom, undefined);

    expect(store.get(taskFieldErrors)).toEqual({
      name: { valid: false, message: 'Task name needs to be longer!' },
      desc: { valid: false, message: 'Add a description!' },
      parentBoardKey: { valid: false, message: "This board doesn't exist!" },
    });
    expect(readBoards()).toEqual(before);
  });
});

describe('tasks', () => {
  it('updates only the given fields', () => {
    store.set(updateBoardTaskAtom, { boardKey: 'Backlog', updateTask: { id: 'b', queued: true } });

    expect(store.get(kanbanBoardsAtom)['Backlog']['b']).toEqual({ ...createTask('b', 'Backlog'), queued: true });
    expect(readBoards()['Backlog']).toEqual(['a', 'b', 'c']);
  });

  it('moves a task to another board and changes its board key', () => {
    store.set(moveBoardTaskAtom, { oldBoardKey: 'Backlog', newBoardKey: 'Active', taskId: 'a' });

    expect(readBoards()).toEqual({ Backlog: ['b', 'c'], Active: ['d', 'a'], Done: [] });
    expect(readSavedBoards().Active.a.parentBoardKey).toBe('Active');
  });

  it('deletes a task', () => {
    store.set(deleteBoardTaskAtom, { boardKey: 'Backlog', taskId: 'b' });

    expect(readBoards()['Backlog']).toEqual(['a', 'c']);
    expect(Object.keys(readSavedBoards().Backlog)).toEqual(['a', 'c']);
  });
});

describe('boards', () => {
  it('creates an empty board with its order and color', () => {
    store.set(createNewBoardAtom, { boardName: 'Ideas', boardTheme: '#C1E1C1' });

    expect(readBoards()['Ideas']).toEqual([]);
    expect(store.get(boardEnumAtom)).toEqual(['Backlog', 'Active', 'Done', 'Ideas']);
    expect(store.get(kanbanConfigAtom)['Ideas']).toEqual({ theme: '#C1E1C1', taskCount: 0 });
  });

  it('creates a board from the form and closes the modal', () => {
    store.set(activeModalAtom, { show: true });
    store.set(setBoardFormValues, { boardName: 'Ideas' });
    store.set(validateBoardForm, undefined);

    expect(store.get(kanbanConfigAtom)['Ideas']).toEqual({ theme: '#D3D3D3', taskCount: 0 });
    expect(store.get(activeModalAtom)?.show).toBe(false);
    expect(store.get(setBoardFormValues)).toEqual({});
  });

  it('refuses a name that exists with different capitals', () => {
    store.set(setBoardFormValues, { boardName: 'backlog' });
    store.set(validateBoardForm, undefined);

    expect(store.get(boardFormErrors)).toEqual({
      boardName: { message: 'A board with that name already exists!', valid: false },
    });
    expect(store.get(boardEnumAtom)).toEqual(['Backlog', 'Active', 'Done']);
  });
});

describe('drag and drop', () => {
  const rectAt = (top: number) => ({ top, left: 0, bottom: top + 10, right: 10, width: 10, height: 10 });
  const active = (id: string, prevBoardKey?: string): Active => ({
    id,
    data: { current: { prevBoardKey } },
    rect: { current: { initial: null, translated: null } },
  });
  const over = (id: string, prevBoardKey?: string): Over => ({
    id,
    data: { current: { prevBoardKey } },
    rect: rectAt(100),
    disabled: false,
  });
  const event = (from: Active, to: Over | null): DragEndEvent => ({
    active: from,
    over: to,
    activatorEvent: new Event('pointerdown'),
    collisions: null,
    delta: { x: 0, y: 0 },
  });
  const startEvent = (from: Active): DragStartEvent => ({ active: from, activatorEvent: new Event('pointerdown') });
  const drop = (from: Active, to: Over | null, overlayTop = 0) => {
    const overlay = document.createElement('div');
    jest.spyOn(overlay, 'getBoundingClientRect').mockReturnValue({ ...rectAt(overlayTop), x: 0, y: overlayTop, toJSON: () => '' });
    store.set(handleDragEndAtom, { ...event(from, to), overlayRef: { current: overlay } });
  };
  const above = 50;
  const below = 150;

  it.each([
    ['above a task in the same board', 'c', 'a', above, ['c', 'a', 'b']],
    ['below a task in the same board', 'a', 'b', below, ['b', 'a', 'c']],
    ['below the last task', 'a', 'c', below, ['b', 'c', 'a']],
  ])('drops a task %s', (_, from, to, overlayTop, expected) => {
    drop(active(from, 'Backlog'), over(to, 'Backlog'), overlayTop);

    expect(readBoards()['Backlog']).toEqual(expected);
  });

  it('drops a task on its own board to move it to the end', () => {
    drop(active('a', 'Backlog'), over('Backlog'));

    expect(readBoards()['Backlog']).toEqual(['b', 'c', 'a']);
  });

  it.each([
    ['above', above, ['b', 'd']],
    ['below', below, ['d', 'b']],
  ])('drops a task %s a task in another board', (_, overlayTop, expected) => {
    drop(active('b', 'Backlog'), over('d', 'Active'), overlayTop);

    expect(readBoards()).toEqual({ Backlog: ['a', 'c'], Active: expected, Done: [] });
    expect(store.get(kanbanBoardsAtom)['Active']['b'].parentBoardKey).toBe('Active');
  });

  it('drops a task on an empty board', () => {
    drop(active('a', 'Backlog'), over('Done'));

    expect(readBoards()).toEqual({ Backlog: ['b', 'c'], Active: ['d'], Done: ['a'] });
  });

  it.each([
    ['outside the boards', null],
    ['on itself', over('a', 'Backlog')],
  ])('changes nothing when the task is dropped %s', (_, target) => {
    const before = readBoards();
    store.set(handleDragStartAtom, startEvent(active('a', 'Backlog')));
    drop(active('a', 'Backlog'), target);

    expect(readBoards()).toEqual(before);
    expect(store.get(activeDragTaskAtom)).toBeUndefined();
  });

  it('shows the board under the dragged task', () => {
    store.set(handleDragStartAtom, startEvent(active('a', 'Backlog')));
    store.set(handleBoardsDragOver, event(active('a', 'Backlog'), over('d', 'Active')));
    expect(store.get(activeDragTaskAtom)?.parentBoardKey).toBe('Active');

    store.set(handleBoardsDragOver, event(active('a', 'Backlog'), over('Done')));
    expect(store.get(activeDragTaskAtom)?.parentBoardKey).toBe('Done');

    store.set(handleBoardsDragOver, event(active('a', 'Backlog'), null));
    expect(store.get(activeDragTaskAtom)?.parentBoardKey).toBe('Done');
    drop(active('a', 'Backlog'), null);
  });

  it('changes the order of the boards while a board is dragged', () => {
    store.set(handleDragStartAtom, startEvent(active('Done')));
    expect(store.get(activeDragBoardId)).toBe('Done');

    store.set(handleBoardsDragOver, event(active('Done'), over('Backlog')));
    expect(store.get(boardEnumAtom)).toEqual(['Done', 'Backlog', 'Active']);

    store.set(handleBoardsDragOver, event(active('Done'), over('d', 'Active')));
    expect(store.get(boardEnumAtom)).toEqual(['Backlog', 'Active', 'Done']);
    drop(active('Done'), null);
    expect(store.get(activeDragBoardId)).toBeUndefined();
  });
});
