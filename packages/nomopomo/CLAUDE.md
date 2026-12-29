# nomopomo app

The React app: it runs the timer, shows the dashboard and opens the active modal.

- `app.tsx` runs the timer for the full app. Do not start a second `useTimer`, because the time then decreases twice as fast.
- The app closes a modal with `setModalState(null)`. This also removes the component from `activeModalAtom`.
- `nomopomo-infra` publishes `dist/packages/nomopomo`. Build the app before you synthesize or deploy the stack.
- The project has no `test` target, so `app.spec.tsx` does not run. It looks for text that the app does not contain.
