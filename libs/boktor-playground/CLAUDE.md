# boktor-playground

Practice exercises for React and TypeScript. This product is not deployed.

- `packages/boktor-playground` is the app. `bunx nx serve boktor-playground` uses port 4200, the same port as `boktor-portfolio`.
- Each exercise is one feature module. Exercises do not import each other.
- The app shows both exercises: `todo-app` and `list-virtual`.
- `data-access/store` saves state in `sessionStorage`, so the data is lost when the browser tab closes.
