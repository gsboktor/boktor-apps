# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- **`GLOSSARY-MAP.md`** at the repo root: it points at one `GLOSSARY.md` per context. Read each one relevant to the topic.
- **`docs/adr/`** at the repo root: repo-wide decisions (Nx, shared infra, tooling). Read ADRs that touch the area you're about to work
  in.
- **`libs/<context>/docs/adr/`**: context-scoped decisions for the context you're working in.

If any of these files don't exist, **proceed silently**. Don't flag their absence; don't suggest creating them upfront. The
`/domain-modeling` skill (reached via `/grill-with-docs` and `/improve-codebase-architecture`) creates them lazily when terms or
decisions actually get resolved.

## File structure

This is a multi-context Nx monorepo:

```
/
├── GLOSSARY-MAP.md                      ← points at each context's glossary
├── docs/adr/                            ← repo-wide decisions (Nx, shared infra, tooling)
└── libs/
    ├── boktor-portfolio/   GLOSSARY.md + docs/adr/   (also covers packages/boktor-portfolio*)
    ├── lio/                GLOSSARY.md + docs/adr/   (also covers libs/lio-services, packages/lio*)
    ├── nomopomo/           GLOSSARY.md + docs/adr/   (also covers packages/nomopomo*)
    └── shared/             GLOSSARY.md + docs/adr/   (shared infra, UI, utils)
```

The playground (`packages/boktor-playground*`, `libs/features/boktor-playground`) is practice code and has no context.

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in
the relevant `GLOSSARY.md`. Don't drift to synonyms the glossary explicitly avoids.

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing language the project doesn't use
(reconsider) or there's a real gap (note it for `/domain-modeling`).

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently overriding:

> _Contradicts ADR-0007 (event-sourced orders), but worth reopening because…_
