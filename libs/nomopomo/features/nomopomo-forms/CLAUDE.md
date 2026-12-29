# nomopomo/features/nomopomo-forms

`SideModalTicketForm` contains the fields of a new task: name, description, board and estimated cycles.

- The form has no submit button. `nomopomo-side-modal` starts `validateFormAtom`, which checks the values and creates the task.
- The `name` attribute of each input is the key in `setTaskFormValues`. Values are text, also for `estimatedCycles`.
- A second click on the selected board clears it on the screen, but the form keeps the board.
- The chip and the add icon below the description have no function yet.
