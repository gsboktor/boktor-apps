# Domain documents

Three kinds of document describe a product. Each fact goes in only one of them.

| Document      | Contents                                                                 | Location                                      |
| ------------- | ------------------------------------------------------------------------ | --------------------------------------------- |
| `CLAUDE.md`   | How the code works now, its constraints and short reasons                | The folder of each product and module         |
| `GLOSSARY.md` | What the words of the product mean, without code details                 | `libs/<product>/GLOSSARY.md`                  |
| ADR           | Why we chose one option over another, when the choice is hard to reverse | `libs/<product>/docs/adr/<number>-<title>.md` |

- An ADR is an architecture decision record. ADRs that apply to the whole repository are in `docs/adr/`.
- The paths show where each glossary is, so there is no `GLOSSARY-MAP.md`. The root has no `GLOSSARY.md`: each product has its own.

## Read

Before you explore or change a product, read these in this order:

1. The `CLAUDE.md` of the product, and of each module that you will change.
2. The `GLOSSARY.md` of the product.
3. The ADRs of the product and of the repository that apply to the task. Select them by title.

A glossary or an ADR exists only when someone needed it. If there is none, continue without a message about it.

## Write

- **Terms:** use the words of the glossary in code, tests, tickets and documents. If a term is missing or has two meanings, use the
  `/domain-modeling` skill to define it. The skill creates the glossary with the first term.
- **Decisions:** write an ADR only for a choice that is hard to reverse, that surprises a reader, and that had real alternatives. Put
  every other reason in the `CLAUDE.md` of the module.
- **No copies:** when an ADR exists, `CLAUDE.md` states only the rule that comes from it, and links to the ADR.
- **Conflicts:** when your work goes against an ADR, say which ADR and why. Do not ignore it silently.
