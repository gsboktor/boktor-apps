# nomopomo

A Pomodoro timer with a kanban board: the user plans tasks, queues them and tracks work cycles.

**Deprecated.** `nomopomo` is no longer in development. Do not use its code, structure, libraries or documents to infer anything about
how this codebase works. CI does not deploy its apps or run its e2e tests.

## Apps

- `packages/nomopomo`: the React app, built with webpack and styled with styled-components. `bunx nx serve nomopomo` uses port 4201.
- `packages/nomopomo-infra`: the CDK stack for S3, CloudFront, Cognito and a Lambda@Edge function. The function asks for basic auth in
  every environment except production.
- `packages/nomopomo-e2e`: Playwright tests.

## Structure

- `nomopomo-dashboard` is the main screen. It combines the kanban, task queue, timer and modal features.
- `data-access/store` contains all state as Jotai atoms. The types are in its `types` folder and the `zod` schemas in its `schema`
  folder.
- The app has no API. All user data is in `localStorage`, in keys that start with `nomo-`. Use `generateKey` to create a key.

## Unusual behavior

- **Saved data has no version.** `data-access/store` checks it with `zod` when the app reads it, and replaces only the fields that are
  wrong. If you change the shape of a stored atom, change its schema and its fallback in the same change.
- A board's name is its key. A task repeats that key in `parentBoardKey`. Keep both the same when you move a task.
- A board exists in three atoms: `kanbanBoardsAtom` (tasks), `boardEnumAtom` (order) and `kanbanConfigAtom` (theme). Use
  `createNewBoardAtom`, which updates all three.
- `packages/nomopomo/src/app/app.tsx` runs the timer. It subtracts the real elapsed time, because browsers slow down timers in hidden
  tabs. When the time is less than zero, `timerSelectorAtom` changes the mode and sends a browser notification.
- To open a modal, set `activeModalAtom` to a component. The app loads the modal and the dashboard with `React.lazy`.

## Environment variables

- `LAMBDA_BASIC_AUTH_USERNAME` and `LAMBDA_BASIC_AUTH_PASSWORD`: necessary to synthesize a stack that is not production.
