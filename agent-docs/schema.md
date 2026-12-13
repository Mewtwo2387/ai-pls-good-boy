# Wiki maintenance schema

Maintain an interlinked, current-state snapshot of product requirements and implementation. Update pages in place. Keep current decisions and applicable evidence. Remove superseded outcomes, rejected proposals, question-by-question transcripts, and completed-change narratives.

## Authority and approval

Latest explicit user instructions govern requirements. Code and tests establish implementation and verification. Record any disagreement between the approved requirement and the implementation in [open items](audit/open-items.md) until it is resolved.

**All user-facing design decisions require explicit agreement before implementation.** This applies to small changes and fixes as well as new features.

- Ask about component presence, removal, placement, responsiveness, state-dependent presentation, behavior, and interactions.
- Present the actual wording for names, labels, headings, messages, errors, tooltips, instructions, accessibility text, and translations.
- Ask about user-visible rules, defaults, timing, quantities, costs, rewards, progression, and feedback. Include changes to account, connectivity, and persistence flows that affect the user's experience.

Use the available user-input channel to present each undecided choice and wait for explicit agreement before implementation. A broad feature request authorizes its stated scope. Silence, examples, recommendations, existing code, and passing tests do not establish agreement. Reuse existing explicit approvals for the decisions they cover.

The exceptions are low-level implementation choices that preserve the agreed behavior and precise styling details such as exact colors or corner radii. Preserve explicitly agreed details in both cases. Ask first if a choice does not clearly fall within an exception.

Record final approvals in the relevant [interview report](interviews/README.md) and reflect them in the relevant topic. Label delegated technical choices as implementation details.

## Organization

- [Index](index.md) lists every wiki page with a short description. Give each topic one subject and use ordinary relative Markdown links to related topics, code, tests, and source files.
- [Interviews](interviews/README.md) retain all final, still-relevant outcomes, including agreed values and exact wording. Add a report for each interview as needed. Keep runtime text in the appropriate source or locale catalog and link to it from topic pages.
- [Audit](audit/README.md) maps requirements to code and evidence. [Verification](audit/verification.md) records the latest applicable checks for each scope, and [open items](audit/open-items.md) tracks current gaps.
- [External references](external/README.md) records the provenance and relevance of each imported kit. Keep independent upstream material in child checkouts. Record project conclusions in the wiki.
- Keep portable setup instructions in a development topic. Put local paths and workarounds in the optional, ignored root `private/` directory.

## Update workflow

1. Read the relevant topic, interview decisions, code, and tests. Resolve any user-facing design choices that still need agreement.
2. Update the topic and affected interview outcomes in place when requirements or implementation change. Keep any historical detail needed to explain current compatibility.
3. Update coverage with direct code and test links. Record the verification actually performed, including scope and limitations. Mark evidence as unverified when a change invalidates it.
4. Add or resolve entries in [open items](audit/open-items.md) as needed, keep the [index](index.md) complete, and run `node scripts/check-docs.mjs` and any project formatting check.

The structural checker verifies inline Markdown links to local files, Markdown heading anchors, and index coverage. Review requirements, code drift, and evidence separately. The wiki follows the interlinked, agent-maintained approach described in [Karpathy's LLM Wiki outline](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).
