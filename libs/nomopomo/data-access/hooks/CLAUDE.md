# nomopomo/data-access/hooks

`useTimer` calls a function at an interval with the real time since the last call.

- Browsers slow down intervals in hidden tabs. Use the elapsed milliseconds that the function receives. Do not count the calls.
- The interval starts again when the tab is shown or hidden. The time since the last call is then lost, which is less than one
  interval.
