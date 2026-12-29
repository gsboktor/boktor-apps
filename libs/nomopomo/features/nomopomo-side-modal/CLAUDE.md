# nomopomo/features/nomopomo-side-modal

`NomopomoSideModal` is the welcome panel where the user selects work categories and creates a task.

- The selected categories become the tags of the new task.
- **Known problem:** a category from the second row (IDs 7 to 12) stops the app with an error. `useCategorySelection` and
  `CategoryPicker` look for each ID in the first row, `DEFAULTS.variant1`, only.
- The "Skip" button has no function yet.
