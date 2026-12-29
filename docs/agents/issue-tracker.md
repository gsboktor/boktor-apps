# Issue tracker: Linear

Issues and specs for this repo live in Linear: workspace **Boktor Apps** (https://linear.app/boktor-apps), team **Boktor-apps** (key
`BOK`). Use the `linear-server` MCP tools for every operation; there is no CLI.

## Conventions

- **Create an issue**: `CreateIssue` with `team: { key: "BOK" }`, a `title`, and a Markdown `description`. Portfolio work goes in the
  project **Refactor Boktor-Portfolio** (`P-BOK-1`); look up its UUID with `SearchEntities` or `ListProjects`. Repairs of code, tests,
  CI or documents that do not follow `CLAUDE.md` go in the project **Codebase Modernization** (`P-BOK-2`).
- **Read an issue**: `RetrieveEntities` with `{ type: "Issue", id: "BOK-123" }`, selecting `description`, `labels`, `comments` and
  `relations` as needed.
- **List issues**: `ListIssues` with `view: { type: "Team", teamId: <BOK team UUID>, facet: "all" }` (or
  `"triage"`/`"backlog"`/`"active"`), plus a `filter` for labels or status.
- **Sub-issue**: pass `parent: { id: <parent UUID> }` to `CreateIssue`, or set `parent` later with `UpdateIssue`.
- **Comment**: `PostComment` with `target: { type: "Issue", id: <issue UUID> }`.
- **Apply / remove labels**: `UpdateIssue` with `labels: [{ type: "add" | "remove", labels: [{ name: "..." }] }]`.
- **Close**: `UpdateIssue` with `state: { type: "completed" }`, or `{ type: "canceled" }` for won't-do. Post a closing comment first.

Tools take UUIDs. Resolve a `BOK-123` identifier to its UUID with `RetrieveEntities`.

## When a skill says "publish to the issue tracker"

Create a Linear issue in the BOK team, in the relevant project if there is one.

## When a skill says "fetch the relevant ticket"

Read it as in **Read an issue** above. The user will usually give a `BOK-123` identifier or a Linear URL.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single parent issue, and each ticket is one of its **child** sub-issues.

- **Map**: an issue labelled `wayfinder:map`, holding the Notes / Decisions-so-far / Fog body.
- **Child ticket**: a sub-issue of the map (`parent: { id: <map UUID> }`), labelled `wayfinder:<type>`
  (`research`/`prototype`/`grilling`/`task`).
- **Blocking**: Linear's native relations. Set `relationships: [{ isBlockedBy: <blocker UUID> }]` on create, or `issueRelations` on
  update. A ticket is unblocked when every blocker is completed or canceled.
- **Frontier query**: list the map's open sub-issues and drop any with an open blocker or an assignee. The first in map order wins.
- **Claim**: `UpdateIssue` to assign yourself and set `state: { type: "started" }`. This is the session's first write.
- **Resolve**: `PostComment` with the answer, set `state: { type: "completed" }`, then append a context pointer (a short summary plus a
  link) to the map's Decisions-so-far.
