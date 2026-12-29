---
paths:
  - 'libs/*/data-access/**'
---

# Data access

An external system is anything outside the program: an API, a database, browser storage, a cloud service or a third-party SDK.

- Define a TypeScript interface for each external system. It describes what the product needs, not how the system works.
- Write two adapters for the interface: a real one, and a fake one that keeps its data in memory. Tests use the fake one.
- Give the adapter to the code that uses it as a parameter, a provider or the dependency injection of the framework. Do not create it
  inside that code.
- Parse each response in the real adapter with `zod`. Code outside the adapter gets only valid, typed data.
- Do not add an interface for internal code that has one implementation.
