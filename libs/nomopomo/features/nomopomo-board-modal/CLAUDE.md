# nomopomo/features/nomopomo-board-modal

`BoardModal` is the dialog that creates a board from a name and a color.

- The first color in the picker is only a preview. If the user selects no color, the new board is gray (`#D3D3D3`).
- The input shows a limit of 20 characters. `createBoardFormSchema` in the store does not check it.
