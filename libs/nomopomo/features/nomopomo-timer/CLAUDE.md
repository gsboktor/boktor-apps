# nomopomo/features/nomopomo-timer

`MainTimer` shows the time that is left, and writes it to the title of the browser tab.

- This component only shows the time. `packages/nomopomo/src/app/app.tsx` runs the timer.
- It sets `document.title` each time it renders. The dashboard and the open task queue each contain one `MainTimer`.
