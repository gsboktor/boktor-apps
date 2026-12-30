# shared

Code that more than one product uses: UI elements and CDK building blocks.

- `shared` modules import only other `shared` modules. They contain no product names, routes or business rules.
- Before you change a public export, find its users with the dependency graph command in the root `CLAUDE.md`, and check each product.

## Modules

- `ui/*`: UI elements that get their data from props. `ui/hooks` contains hooks for display behavior only, such as scroll direction.
- `ui-new/*`: the new design system, in the layers `tokens`, `primitives` and `components`. `GLOSSARY.md` defines the words. Do not use
  the code of the old `ui` as an example for it.
- `ui/assets`: images from `@boktor-apps/shared/ui/assets`, and SVG components from `@boktor-apps/shared/ui/assets/svgs`. An SVG import
  works only in an app that uses `withSvgr()`.
- `infra/aws`: the `Chainable` function. Call it with a stack and an environment configuration. It returns functions such as `withS3`
  and `withCloudFront`, which create resources with standard names and tags.
