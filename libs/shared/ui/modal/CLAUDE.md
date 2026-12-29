# shared/ui/modal

`ModalSkeleton`: a full-page blurred backdrop that shows a modal and closes it after a click outside.

- `render` gets a `ref`. Attach it to the content of the modal. Without it, a click inside the modal also closes the modal.
- The `show` prop has no effect. The parent adds and removes the component, inside `AnimatePresence` for the exit animation.
- `setShow` closes the modal. It has no parameter.
- On hover, the backdrop blurs an element with the ID `m-gradient`, if the content has one.
