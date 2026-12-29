---
paths:
  - '**/*.ts'
  - '**/*.tsx'
---

# TypeScript

Lint and `strict: true` enforce the first three rules.

- **No casts.** Do not use `any`, `!` or `as`. `as const` is permitted. Use a type guard, a generic, `satisfies` or a `zod` schema.
- **A cast that you cannot avoid** needs a lint directive with the reason:
  `// oxlint-disable-next-line typescript/consistent-type-assertions -- <reason>`
- **Size.** A file has at most 300 lines. A function has at most 50 lines in a `.ts` file and 100 lines in a `.tsx` file. Blank lines
  and comments do not count. Split by responsibility, not by line count.
- **Outside data.** Parse data from an API, browser storage, a form, a URL or an environment variable with a `zod` schema. Infer the
  type from the schema: `z.infer<typeof schema>`.
- **States.** Use a union type with a common field for data that has more than one state. Then an invalid state does not compile.
- **Errors.** Handle a caught error, or throw it again with context: `new Error('What failed', { cause: error })`. Do not log tokens,
  passwords or personal data.
