# boktor-apps

An Nx monorepo for George Boktor's apps. It uses TypeScript, bun and Node 22. `bun.lock` is the only lock file.

- A **product** is a top-level folder in `libs/`, with its apps in `apps/`. `shared` is the product for common code. The `scope:` tag
  of a module names its product.
- A **module** is one Nx project, such as `libs/<product>/ui/cards`.

**The rules decide, not the existing code.** The current products are older than these rules. Do not use them as a reference for
structure, patterns or libraries. Inside an existing product, stay consistent with it only where no rule applies.

## Writing

Write every response, document, comment, ticket and PR description so that a reader understands it the first time. Follow the style of
Simplified Technical English:

- Use short sentences, common words and the active voice. Put one idea in each sentence.
- Use one name for one thing. Define a term before you use it.
- State facts and numbers. Say which checks you ran and which you did not run.

## Before you plan or write code

1. Always read the module graph first. It has one line for each module, with the modules that it imports. It shows what exists now, not
   a structure to copy.
   ```sh
   bunx nx graph --print 2>/dev/null | jq -r '.graph.dependencies | to_entries[] | "\(.key) -> \([.value[].target | select(startswith("npm:") | not)] | unique | join(", "))"' | sort
   ```
2. Search `docs/module-index.md` for the task's keywords. It has one line for each module: import path, tags and purpose. Search it; do
   not read all of it.
3. Search the code for the behavior that you need. Extend or combine code that follows the rules before you write a new version of it.
4. Read the `CLAUDE.md` of each product and module that you will change.
5. Before you import a module that is new to the file, find both modules in the graph. Check that the tags permit the import and that
   it does not make a cycle.

## Modules

Every module has exactly three tags in its `project.json`. Lint enforces them.

| Tag                | Meaning                                              | May import                       |
| ------------------ | ---------------------------------------------------- | -------------------------------- |
| `scope:<product>`  | The product that owns the module                     | The same product, and `shared`   |
| `scope:shared`     | Code that more than one product uses                 | `shared`                         |
| `runtime:web`      | Runs in a browser                                    | `web`, `agnostic`                |
| `runtime:node`     | Runs in Node, Lambda, Electron's main process or CDK | `node`, `agnostic`               |
| `runtime:agnostic` | Runs anywhere                                        | `agnostic`                       |
| `type:app`         | Connects features, state and routes                  | All library types except `infra` |
| `type:feature`     | A page, a screen or a large piece of functionality   | All library types except `infra` |
| `type:ui`          | A component that gets its data from props            | `ui`, `util`, `types`            |
| `type:data-access` | State, and clients for external systems              | `data-access`, `util`, `types`   |
| `type:util`        | Pure functions                                       | `util`, `types`                  |
| `type:types`       | Types only                                           | `types`                          |
| `type:infra`       | AWS CDK code                                         | `infra`, `util`, `types`         |
| `type:e2e`         | End-to-end tests                                     | `util`, `types`                  |

- Put libraries in `libs/<product>/<folder>/<name>`. The folders are `features`, `ui`, `data-access`, `utils`, `types` and `infra`.
- `libs/shared` also has the folder `ui-new`, for the new design system. It follows the rules of `ui`, and becomes `ui` when the old
  one is gone.
- Name a library project `<product>-<type>-<name>`, such as `shared-ui-hooks`. `<type>` is its `type:` tag, but a `ui-new` module uses
  `ui-new`. The name of an app is its folder name.
- Import a module only through its alias, `@boktor-apps/<product>/<folder>/<name>`. Export its public API from `src/index.ts`.
- When an import breaks a rule, change the design. Pass data down as props, or move the shared part to a lower layer.
- Import cycles are errors, both between modules and between files.

**Where to put hooks and providers:** if it reads or changes application state, or uses an external system, use `data-access`. If it
controls only display behavior, use `ui`.

**When to use `shared`:** move code there when a second product needs it. Generic UI elements are the exception: create them in
`shared/ui-new`. A product's `ui` modules extend `shared/ui-new` elements. Lint rejects new imports of the old `shared/ui`.

## Nx

- Run tasks through Nx with bun: `bunx nx <target> <project>`. Define targets in `project.json`, or let an Nx plugin infer them.
- Create, move and remove modules with Nx generators. If the `nx-generate` and `nx-workspace` skills are available, use them. If not,
  run `bunx nx g <generator> --help`, then `--dry-run`, then the generator.
- Create a React app only with `bunx nx g ./tools/nx-plugin:application <name> --purpose="<one sentence>"`, then run
  `bun run lint:fix`. The app passes CI without changes. The other steps in this list are not necessary for it.
- Create a library only with
  `bunx nx g ./tools/nx-plugin:library <name> --product=<product> --folder=<folder> --purpose="<one sentence>"`, then run
  `bun run lint:fix`. The library passes CI without changes, and the other steps are not necessary for it. The default runtime is `web`
  for `features`, `ui` and `data-access`, `agnostic` for `utils` and `types`, and `node` for `infra`. To change it, add `--runtime`.
  Then replace the starter code and its test.
- After you run a generator, look at the diff of `package.json`, `bun.lock` and `nx.json`. Generators can upgrade packages and change
  settings that have nothing to do with the task. Reverse those changes, then run `bun install`.
- After you create a module with a different generator: delete the generated `README.md`, set the three tags, check its layout against
  the rules in "Modules", write its `CLAUDE.md`, and run `bun run lint:fix`.
- Check a flag with `--help` before you use it. For plugin advice, read `node_modules/@nx/<plugin>/PLUGIN.md` if it exists.

## Code

- Let the types prove that the code is correct. Rules for types, errors and size load from `.claude/rules/` when you open a file.
- Each function does one thing. Choose names that explain the code.
- **No inline comments, in any file.** Make the code explain itself: rename, extract a function or a constant, or use a stricter type.
  As a last resort, write a JSDoc at the top of the file or directly above the function. In a format without JSDoc, such as YAML, write
  the reason in the rule or the module document. Directives that a tool reads, such as `oxlint-disable`, are permitted. Lint checks
  this rule.
- Before you write or change a React component, hook or provider, read `docs/react/react-best-practices.md`.
- When code appears a second time, extract it.
- Test every behavior that you add or change. See `.claude/rules/testing.md`.
- Never commit a secret. This repository is public. Never give a secret the `NX_PUBLIC_` prefix: Nx puts those values in browser code.

## Module documents

Each product and module has a `CLAUDE.md`. Claude Code loads it when you work in that folder. Some modules do not have one yet: write
it when you change that module.

- Line 1 is a heading. The next line is one sentence, on one line, that states the purpose. The module index copies this sentence.
- Then list only what the code does not show: reasons, constraints, unusual behavior and known problems. The limit is 40 lines.
- Put the meaning of a product's words in its `GLOSSARY.md`, and a decision that is hard to reverse in an ADR. See
  `docs/agents/domain.md`.
- Update the document in the same commit when you change the public exports, the state shape, an external system, an environment
  variable or a behavior that the document describes. Then run `bun run lint:fix` to update the index.

## Use few tokens

- Search first, then read only the lines that you need.
- Do not open lock files, `dist`, or generated files. Send long command output to a file, and read only the result and the errors.
- Put a new rule in one place: a tool if a tool can check it, then `.claude/rules/` if it applies to one kind of file, then this file.
  Keep this file under 200 lines.

## Ask first

Stop and ask before you do any of these:

- Add, remove or upgrade a dependency.
- Create a product or a tag, or add an exception to a rule.
- Change infrastructure, CI, deployment or authentication.
- Delete code that is not part of the task.

For everything else, choose a sensible option and say what you chose.

## Finish

Work is done when all of these pass:

1. `bun run lint`. The pre-commit hook also runs it.
2. `bun run typecheck`
3. `bunx nx affected -t test build --base=origin/develop`

Report every check that failed or that you did not run.

- Name branches `BOK-<number>/<description>`, after the Linear issue. PRs target `develop`, not the default branch `main`.
- Each PR has one purpose. Create a Linear issue for other problems that you find.

## Agent skills

### Issue tracker

Issues live in Linear (workspace Boktor Apps, team `BOK`) and are managed through the linear-server MCP tools. See
`docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels, applied as Linear issue labels in the BOK team. See `docs/agents/triage-labels.md`.

### Domain docs

Each product has its own glossary and decision records (ADRs). ADRs for the whole repository are in `docs/adr/`. See
`docs/agents/domain.md`.
