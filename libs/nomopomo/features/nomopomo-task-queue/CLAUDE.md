# nomopomo/features/nomopomo-task-queue

`NomopomoTaskQueue` is the modal with the queued tasks of all boards and the task that the user tracks.

- The tracked task is a copy in `timeTrackedTaskAtom`. The queue hides the original task while the user tracks it.
- When the user tracks no task, `TimeTrackedTaskSkeleton` shows the word "Test".
