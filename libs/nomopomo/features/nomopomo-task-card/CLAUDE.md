# nomopomo/features/nomopomo-task-card

`TaskCard`, `TaskCardStatic` and `QueuedTaskCard` show a task on a board, in the drag overlay and in the queue.

- `TaskCard` and `QueuedTaskCard` use `useSortable`. `TaskCardStatic` does not, because the drag overlay must not register the ID
  again.
- The drag data contains `prevBoardKey`. The drag handlers in the store use it to find the board of the task.
- The times in `QueuedTaskDetailsBar` are fixed text.
