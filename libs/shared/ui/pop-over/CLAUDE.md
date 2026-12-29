# shared/ui/pop-over

`Popover`: a tooltip that shows content when the mouse is over an icon.

- The content opens above the icon in the lower half of the window, and below it in the upper half. It opens to the left in the right
  half of the window. `renderHorizontal` overrides the horizontal side.
- It opens only for a mouse. It does not open for keyboard focus.
- `onClick` is for the icon. It does not open or close the content.
