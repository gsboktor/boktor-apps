import type * as Store from '../index';

const loadStore = async (saved: Record<string, string>): Promise<typeof Store> => {
  localStorage.clear();
  Object.entries(saved).forEach(([key, value]) => localStorage.setItem(key, value));
  jest.resetModules();
  return import('../index');
};

const loadBoards = async (boards: unknown) => {
  const { store, kanbanBoardsAtom } = await loadStore({ 'nomo-boards': JSON.stringify(boards) });
  return store.get(kanbanBoardsAtom);
};

const validTask = {
  id: 'a',
  index: 1,
  name: 'Write tests',
  desc: 'For the store',
  createdAt: 1798570276979,
  tags: [{ id: 1, mainColor: '#a6d6c9', label: 'Building an app 📱', icon: '📱' }],
  completedCycles: 2,
  estimatedCycles: 3,
  parentBoardKey: 'Active',
  checklist: [],
  queued: true,
};

// The content of localStorage after a session with the last build that did not validate saved data.
const savedByUnvalidatedBuild = {
  'nomo-timer-mode': '"break"',
  'nomo-timer': '{"work":1500,"break":57}',
  'nomo-timer-active': 'true',
  'nomo-board-keys': '["Done","Backlog","Active","Ideas"]',
  'nomo-boards':
    '{"Backlog":{"uuid-0-0":{"id":"uuid-0-0","name":"Welcome to Nomopomo!","desc":"Open this task to learn the ropes of Nomopomo!","createdAt":1798570265814,"parentBoardKey":"Backlog","completedCycles":0,"estimatedCycles":0,"index":0,"tags":[]}},"Active":{"uuid-0-2":{"id":"uuid-0-2","index":1,"name":"Alpha","desc":"About Alpha","createdAt":1798570276979,"tags":[{"id":1,"mainColor":"#a6d6c9","label":"Building an app 📱","icon":"📱"},{"id":5,"mainColor":"#d4cac1","label":"Bug fixing 🐛","icon":"🐛"}],"completedCycles":0,"estimatedCycles":"3","parentBoardKey":"Active","checklist":[]}},"Done":{"uuid-0-3":{"id":"uuid-0-3","index":2,"name":"Beta","desc":"About Beta","createdAt":1798570282746,"tags":[],"completedCycles":0,"estimatedCycles":0,"parentBoardKey":"Done","checklist":[],"queued":true}},"Ideas":{}}',
  'nomo-board-configs':
    '{"Backlog":{"theme":"#a6d6c9","taskCount":2},"Done":{"theme":"#e0c7bf","taskCount":1},"Active":{"taskCount":0},"Ideas":{"theme":"#C1E1C1","taskCount":0}}',
  'nomo-tracking-task':
    '{"id":"uuid-0-3","index":2,"name":"Beta","desc":"About Beta","createdAt":1798570282746,"tags":[],"completedCycles":0,"estimatedCycles":0,"parentBoardKey":"Done","checklist":[],"queued":true}',
};

describe('saved data', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => warn.mockRestore());

  it('loads the data of the build without validation unchanged', async () => {
    const saved = savedByUnvalidatedBuild;
    const lib = await loadStore(saved);
    const { store } = lib;

    expect(store.get(lib.kanbanBoardsAtom)).toEqual(JSON.parse(saved['nomo-boards']));
    expect(store.get(lib.kanbanConfigAtom)).toEqual(JSON.parse(saved['nomo-board-configs']));
    expect(store.get(lib.boardEnumAtom)).toEqual(['Done', 'Backlog', 'Active', 'Ideas']);
    expect(store.get(lib.timeTrackedTaskAtom)).toEqual(JSON.parse(saved['nomo-tracking-task']));
    expect(store.get(lib.timerSelectorAtom)).toEqual({ time: 57, mode: 'break', active: true });
    expect(warn).not.toHaveBeenCalledWith(expect.stringContaining('unexpected format'));
  });

  it('keeps the order of the boards and their tasks', async () => {
    const boards = await loadBoards({ Done: { b: { ...validTask, id: 'b' }, a: validTask }, Active: {} });

    expect(Object.keys(boards)).toEqual(['Done', 'Active']);
    expect(Object.keys(boards['Done'])).toEqual(['b', 'a']);
  });

  it('does not add the optional fields that an older version did not save', async () => {
    const { estimatedCycles, checklist, queued, ...oldTask } = validTask;

    expect(await loadBoards({ Active: { a: oldTask } })).toStrictEqual({ Active: { a: oldTask } });
    expect(warn).not.toHaveBeenCalledWith(expect.stringContaining('unexpected format'));
  });

  it('keeps fields that this version does not know', async () => {
    const boards = { Active: { a: { ...validTask, priority: 'high' }, b: { ...validTask, id: 'b', index: null, priority: 'low' } } };

    expect(await loadBoards(boards)).toEqual({ Active: { ...boards.Active, b: { ...boards.Active.b, index: 0 } } });
  });

  it('reads a task of the first versions, with text tags, a date string and no id or index', async () => {
    const boards = await loadBoards({
      Backlog: {
        first: {
          name: 'Old task',
          desc: 'Old text',
          createdAt: '2025-01-05T10:00:00.000Z',
          completedCycles: 1,
          tags: ['Coding'],
          parentBoardKey: 'Backlog',
        },
      },
    });

    expect(boards['Backlog']['first']).toEqual({
      id: 'first',
      index: 0,
      name: 'Old task',
      desc: 'Old text',
      createdAt: Date.parse('2025-01-05T10:00:00.000Z'),
      completedCycles: 1,
      tags: [{ id: 0, label: 'Coding', mainColor: '#d3d3d3', icon: '🕛' }],
      parentBoardKey: 'Backlog',
    });
  });

  it.each(Object.keys(validTask))('keeps the task and its other fields when %s has an unexpected type', async (field) => {
    const boards = await loadBoards({ Active: { a: { ...validTask, [field]: { unexpected: true } }, b: { ...validTask, id: 'b' } } });

    expect(Object.keys(boards['Active'])).toEqual(['a', 'b']);
    const otherFields = Object.fromEntries(Object.entries(validTask).filter(([name]) => name !== field));
    expect(boards['Active']['a']).toMatchObject(otherFields);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining(field));
  });

  it('keeps the valid tags when one tag is damaged', async () => {
    const boards = await loadBoards({ Active: { a: { ...validTask, tags: [...validTask.tags, { id: 2, label: 'Code' }, null] } } });

    expect(boards['Active']['a'].tags).toEqual([validTask.tags[0], { id: 2, label: 'Code', mainColor: '#d3d3d3', icon: '🕛' }]);
  });

  it('keeps a name and a description that are numbers', async () => {
    const boards = await loadBoards({ Active: { a: { ...validTask, name: 5, desc: 7 } } });

    expect(boards['Active']['a']).toEqual({ ...validTask, name: '5', desc: '7' });
  });

  it('does not write to storage when it repairs a value', async () => {
    const saved = JSON.stringify({ Active: { a: { ...validTask, name: 5 } } });
    const { store, kanbanBoardsAtom } = await loadStore({ 'nomo-boards': saved });
    const unsubscribe = store.sub(kanbanBoardsAtom, () => undefined);
    unsubscribe();

    expect(localStorage.getItem('nomo-boards')).toBe(saved);
  });

  it('does not log the text of the user', async () => {
    await loadBoards({ Active: { a: { ...validTask, index: 'private text' } } });

    expect(JSON.stringify(warn.mock.calls)).not.toContain('private text');
  });

  it('keeps the color of a board when its task count is damaged', async () => {
    const { store, kanbanConfigAtom } = await loadStore({ 'nomo-board-configs': '{"Active":{"theme":"#fff","taskCount":null}}' });

    expect(store.get(kanbanConfigAtom)).toEqual({ Active: { theme: '#fff', taskCount: 0 } });
  });

  it.each(['not json', 'null', '"text"', '7'])('uses the defaults when every key contains %s', async (value) => {
    const keys = Object.keys(savedByUnvalidatedBuild);
    const lib = await loadStore(Object.fromEntries(keys.map((key) => [key, value])));

    expect(Object.keys(lib.store.get(lib.kanbanBoardsAtom))).toEqual(['Backlog', 'Active', 'Done']);
    expect(lib.store.get(lib.boardEnumAtom)).toEqual(['Backlog', 'Active', 'Done']);
    expect(lib.store.get(lib.kanbanConfigAtom)['Backlog']).toEqual({ theme: '#a6d6c9', taskCount: 0 });
    expect(lib.store.get(lib.timeTrackedTaskAtom)).toBeUndefined();
    expect(lib.store.get(lib.timerSelectorAtom)).toEqual({ time: 25 * 60, mode: 'work', active: false });
  });

  it('validates a change that another tab saves', async () => {
    const { store, kanbanBoardsAtom } = await loadStore({});
    const unsubscribe = store.sub(kanbanBoardsAtom, () => undefined);
    const newValue = JSON.stringify({ Active: { a: { ...validTask, name: null } } });
    window.dispatchEvent(new StorageEvent('storage', { key: 'nomo-boards', newValue, storageArea: localStorage }));
    unsubscribe();

    expect(store.get(kanbanBoardsAtom)).toEqual({ Active: { a: { ...validTask, name: '' } } });
  });
});
