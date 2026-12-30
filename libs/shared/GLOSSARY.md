# shared

The words of the design system that every product can use.

## Language

### Layers

**Token**: A named design value, such as a color, a space or a breakpoint. It has no element. _Avoid_: Style constant, theme variable

**Primitive**: One element without interaction state, such as a button, a text or a grid. _Avoid_: Atom, base component

**Component**: An element that has interaction state, or that has parts that work together, such as a checkbox or a dialog. For any
React function that returns elements, say "React component". _Avoid_: Molecule, organism, widget

### Appearance

**Base token**: A token that holds a raw value, such as one shade of gray. _Avoid_: Primitive token, global token

**Role token**: A token that names a purpose, such as the surface or the accent. Its value comes from a base token. _Avoid_: Semantic
token, alias token

**Theme**: A set of values for the role tokens that gives a product its look. _Avoid_: Skin, palette

**Mode**: The light or the dark version of a theme. _Avoid_: Color scheme, dark theme

**Trial theme**: A theme that exists only in Storybook, to compare designs.

### State

**Application state**: Data that a product owns, such as loaded data, form results or the signed-in user. The design system never holds
it. _Avoid_: Business state

**Interaction state**: The short-lived state of one element on the screen, such as open, focused or highlighted. _Avoid_: Internal
state, UI state
