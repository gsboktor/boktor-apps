# features/contact-page

`ContactPage`: four contact cards. A hover shows the contact details, and a click copies them.

- To add or change a contact method, edit `contactMethods.ts`. The page shows the details in the order of the hovers.
- The details disappear after 10 seconds. `TimedSensitiveItem` controls this time.
- A copy pushes a toast and writes to `navigator.clipboard`. The toast appears even if the browser refuses the clipboard access.

## Known problems

- The details open only on a mouse hover, and the copy control is a `div`. A keyboard cannot use them.
- `TimedSensitiveItem` calls `removeItem`, which sets the state of its parent, during its own render.
