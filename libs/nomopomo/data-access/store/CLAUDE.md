# nomopomo/data-access/store

All nomopomo state as Jotai atoms, such as `kanbanBoardsAtom`, `boardOperations`, `timerSelectorAtom` and `activeModalAtom`.

## Saved data

- `localStorage` contains the user's only copy. A check that is too strict deletes work, so the functions in `savedData` replace only
  the fields that are wrong. They log the names of these fields, but not the values.
- When you change a stored shape, change its schema in `schema`, its fallback in `savedData`, and add a test with the old shape.
- `estimatedCycles` can be text, because the task form saves the text of its number input.
- A task's position on its board is the position of its key in the board object. There is no position field.
- `taskCount` counts the tasks that were created on a board. It does not change when a task moves or is deleted.
- `timeTrackedTaskAtom` contains a copy of a task. A change to the task on its board does not change the copy.

## Structure

- The atoms with saved data import `utils/storage` and `utils/generateKey` directly. The `utils` index also exports helpers that read
  these atoms, so an import from the index makes a cycle.
- The form schemas read `boardEnumAtom` from the default store. A Jotai `Provider` with its own store breaks the form checks.
- `updateBoardTaskAtom`, `moveBoardTaskAtom` and `deleteBoardTaskAtom` need the board that contains the task.

## Known problems

- `handleDragEndAtom` does not separate boards from tasks. If a board is dropped on a task, it saves an empty task and a board with the
  name `undefined`.
- A board without an entry in `kanbanConfigAtom` stops the dashboard with an error.

## Tests

`savedData.spec.ts` loads the module again for each test, because the atoms read `localStorage` when the module loads.
