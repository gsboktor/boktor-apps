# nomopomo/features/nomopomo-dashboard

`NomopomoDashboard` is the main screen: timer, boards with drag and drop, queue button and timer controls.

- The labels in the header do not match their actions. "Add Board" opens the task form, and "Get Help" opens the form for a new board.
- The "+4" on the queue button is fixed text. It is not the number of queued tasks.
- `components/MainTimer.tsx` and `components/AddBoardButton.tsx` are not used. The screen uses `MainTimer` from `nomopomo-timer`.
- The drag overlay shows `TaskCardStatic` or `KanbanBoardStatic`, because these do not register the same ID in dnd-kit again.
