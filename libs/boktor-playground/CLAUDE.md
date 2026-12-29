# boktor-playground

Practice exercises for React and TypeScript. This product is not deployed.

- `packages/boktor-playground` is the app. `bunx nx serve boktor-playground` uses port 4200, the same port as `boktor-portfolio`.
- Each exercise is one feature module. Exercises do not import each other.
- The app shows `news-feed`, `todo-app` and `list-virtual`. It does not show `folder-structure`, `form`, `object-lodash` or
  `rich-form`.
- `data-access/store` saves state in `sessionStorage`, so the data is lost when the browser tab closes.
- `NewsService.ts` contains a NewsAPI key in the code. This is a known problem. Do not copy this pattern.
