# nomopomo-e2e

Playwright tests of the nomopomo app: tasks, boards and the timer.

- Each run builds the app and serves it on port 4451 with `vite preview`, which supports client-side routes. Set `NOMOPOMO_E2E_PORT` to
  use a different port.
- If something else uses the port, the run stops. It never tests a server that already runs.
- `src/dashboard.ts` contains the shared locators. Boards, cards and modals have no role or name, so it finds them by their content.
- The "Add Board" icon opens the task form, and "Get Help" opens the board form. This is a known bug, and the tests depend on it. When
  you repair it, update `src/dashboard.ts`.
