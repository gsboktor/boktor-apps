# features/projects-page

`ProjectsPage`: a card for each project. A hover on a card shows the project's details.

- `setDetailsComponent(RuumeDetails)` gives React a function, and React calls it as a state updater. The state is thus the element that
  the function returns. For this reason, a `*Details` component cannot use hooks or props.
- The "live site" link uses `NX_PUBLIC_WEB_BASE_URL`. Without the variable, the link is `undefined`.
- The preview image and the preview video are in `packages/boktor-portfolio/src/assets/images`.

## Known problems

- `AnimatedLogos` and the logo lists have no `key` on their elements.
