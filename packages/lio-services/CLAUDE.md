# lio-services

The NestJS API of lio, which validates its configuration and serves the `/auth` routes.

- `serve` runs a Docker container and maps port 4203 of the container to port 3000 of the host.
  `node dist/packages/lio-services/main.js` uses port 4203, or `PORT`.
- The container gets its variables from `packages/lio-services/.env`, `.env.development` or `.env.production`. Git ignores these files.
- The API reads all variables when it starts, not when it builds. It stops with a list of the missing variables.
- `NX_PUBLIC_AWS_REGION` is not in the schema in `app.module.ts`. Without it, the AWS SDK uses its own region settings.
- `build` runs `bun install --yarn` first, which can change `yarn.lock`. Do not commit that change. To skip this step, add
  `--excludeTaskDependencies`.
- `tsconfig.app.json` sets `lib` to `es2022`, because `new Error(message, { cause })` needs it.
