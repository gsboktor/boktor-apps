# data-access/hooks

`useNav`: closes the menu, then changes the route.

- `navigate` waits 175 ms before it changes the route, so that the exit animation of the menu can finish. The delay also applies when
  the menu is closed.
- It needs a React Router context.
