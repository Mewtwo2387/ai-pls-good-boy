# Agent instructions

**Read the [maintenance schema](agent-docs/schema.md) in full before planning or working on any task.** Then read `private/README.md` if it exists, followed by the [wiki index](agent-docs/index.md) and the relevant current-state pages. Keep machine-specific paths and workarounds in the ignored `private/` directory.

Apply SOLID principles when writing or changing code. Keep responsibilities focused, favor extension where behavior varies, preserve interface contracts in implementations, keep interfaces specific to their callers, and make high-level policy depend on abstractions where needed.

**Obtain explicit user agreement before implementing every user-facing design decision.** This covers component presence, placement and behavior, exact wording and translations, interactions, and any rules or values that affect users. Existing explicit agreement applies to its stated scope. Ask about decisions outside that scope and wait for the answer. The [approval rules](agent-docs/schema.md#authority-and-approval) define the exceptions for low-level implementation and precise styling details.

Use the [interview reports](agent-docs/interviews/README.md) to record final decisions. Keep the [wiki](agent-docs/index.md) current by updating topic pages in place and linking directly to the relevant code and tests. Update the [implementation audit](agent-docs/audit/README.md) and [verification record](agent-docs/audit/verification.md) for the affected scope. Record outstanding mismatches and evidence gaps in [open items](agent-docs/audit/open-items.md).

Use the [external reference inventory](agent-docs/external/README.md) for imported source material and keep its upstream checkouts independent. Run `node scripts/check-docs.mjs` after editing the wiki, along with the project's formatting check if one is configured.
