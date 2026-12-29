# shared/ui/dropdowns

`Dropdown`: a select menu that opens up or down and draws each option with a render function.

- The parent controls the menu with `open`, `onOpen` and `onClose`. The menu does not close itself after a selection.
- A mouse press outside the menu calls `onClose`, also when the menu is closed.
- Set `length` to `items.length`. When the menu opens upward, `render` gets the index in reverse order. Use the index for an animation
  delay, not to find the item.
- The field is a `div` with a click handler. It does not work with a keyboard.
