# nomopomo/features/nomopomo-kanban

`KanbanBoard` shows one board with its tasks, and `KanbanBoardStatic` is its copy for the drag overlay.

- `KanbanBoard` needs a dnd-kit `DndContext` and a `SortableContext` around it. `KanbanBoardStatic` does not.
- `overlayRef` points to the dragged card. Its height sets the height of the placeholder, and its top decides above or below a task.
- The placeholder shows only above a task. A drop below a task works, but shows no placeholder.
- Components in `components` import shared styles from `KanbanBoard.styles.ts`, not from `KanbanBoard.tsx`, to prevent a cycle.
- The "Add Task" button and the icons in the header have no function yet.
