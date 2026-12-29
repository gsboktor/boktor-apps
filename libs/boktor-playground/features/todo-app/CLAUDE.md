# boktor-playground/features/todo-app

`TodoApp`: a todo list exercise with pages, where the user adds, edits, completes and deletes todos.

- The todos are in `sessionStorage`, in the key `todos`. `fetchTodos` parses them with `todoSchema`. When the saved data has a
  different shape, the app stops with an error. To recover, delete the key or close the tab.
- `TodosActionBar` and `TodosList` are also exported, but they need `TodosProvider`, which is not exported. Use `TodoApp`.
- The list sorts by `updated_at`, which is display text with a precision of one second.
- Known problem: after the user deletes the last todo on the last page, the app stays on that empty page.
