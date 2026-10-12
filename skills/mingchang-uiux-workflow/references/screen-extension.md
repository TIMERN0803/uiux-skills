# Screen extension

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

Direct execution path for an established product. For a new product or genuinely new structure, establish the missing baseline first; a new scenario within an existing structure doesn't require starting over.

## Project record and baseline

Keep one concise project record: source/version, confirmed design and role rules, scenario/group mapping, component locations, user decisions, open questions. Separate confirmed requirements from observations and sample data. On follow-up, read the record and affected sources; relocate nodes only if stale; refresh content if the source changed. Saved locations are lookup aids, not proof nothing changed.

Three baseline sources — read only those the change needs:
- **Outer layout:** navigation, page shell, content/action regions.
- **Latest component details:** current list, card, header, variants. An older shell doesn't make its embedded components current.
- **Current content spec:** fields, role visibility, conditions, data rules.

The latest explicit user decision resolves the issue it addresses. PM mockup visuals and sample data don't silently replace confirmed conventions or business rules. Validate typography against existing styles and their intended uses (multiple families can be legitimate); don't extend product changes into browser chrome.

## Change scope

| Change | Check |
|---|---|
| Weight, color, or label | Affected properties/bindings and representative instances; label meaning and dependent wrapping |
| Scenario extension | Required fields, role differences, conditional info, relevant expanded/collapsed states, equivalent Desktop/Mobile content |
| Shared component/variant | Intended consumers and relevant variant/device/theme combos; unintended effects on existing uses |
| Explicit full review | All supplied requirements in scope, using Full Review rules |

A small edit doesn't become an audit. Ask only what changes the work; continue independent work while deferrable questions stay open.

## Steps

1. **Read baseline and difference.** Identify affected roles, scenarios, components, screens. A new condition normally joins its existing scenario group; create a group only for a distinct flow.
2. **Verify content before multiplying.** For scenario extension, check the representative screen with the six content checks below; for other edits, only affected content/meaning. Visual approval doesn't prove sample content is current. Resolve consequential inconsistencies first; keep unresolved policies open rather than inventing them.
3. **Update masters and variants.** Preserve approved type, color, spacing, styles, bindings. Prefer outer-layout changes over internal overrides. Before adding a variant, distinguish state/behavior differences from data-count differences; use existing properties/slots when they fit. Change a shared master only if its consumers need it. Before regrouping, combining variant sets, or remapping properties, capture affected instances' text, data, and intentional overrides, then compare displayed content afterwards — unchanged node IDs don't prove content survived. Keep this proportional to the affected set.
4. **Sync affected screens.** Use each screen's own data; update counts, units, labels, summaries, calculations, states together. Collapsing doesn't clear values; invalid/unfilled values don't produce fabricated totals. Preserve deliberate device differences.
5. **Check differences and rendering** with the QA below. A mismatch expands checks to implicated consumers only.
6. **Deliver and update the record.** Give the result link, what changed, checks done, consequential open issues. Update changed decisions/mappings/locations only. Stop when complete.

Honor an explicit representative-screen approval stage; otherwise continue within confirmed direction without re-asking.

## Bounded execution

Test an untested merge, move, or nested-property operation on one isolated item first, preserving originals where practical; reuse successful operations for equivalent structures, recheck when preconditions change. If an error explicitly permits a safe retry that can't duplicate effects, fix and retry. If the result state is unknown or partly applied, inspect only the affected state before recovering — never blindly replay a failed batch. Report an unresolved scoped blocker and finish unaffected work. Request/return node IDs, differences, counts, exceptions — not whole trees or page text. Keep Figma API mechanics in the Figma skill; keep IDs, values, rules, decisions in the project record.

## Content and rendering QA

Six content checks for scenario extension:
- Field labels and values mean the same thing, including time ranges and count units.
- A record's statuses and dependent summaries are coherent; mutually exclusive conditions don't appear together without reason.
- Required info and role-specific permissions/actions survive Desktop/Mobile transformation.
- Conditional info (badges, annotations, changed totals) appears wherever its condition applies.
- Relevant expanded/collapsed counterparts exist and share consistent data (only if the flow has disclosure).
- Actual instances render the expected master/variant content — correct text properties alone don't prove it.

Then check overrides, text styles (incl. mixed character ranges), bindings, grouping, alignment, wrapping, clipping, action-area relationships. Don't shrink text to fit; follow established presentation and hierarchy. Validation uses the existing field error variant with a message by the field/group; recheck mobile height/wrapping.

Sample each materially different structure, state, device, or theme; identical structures don't each need screenshots. Use content/property comparison for coverage and rendering samples for presentation; describe sample scope honestly.

## Completion and learning

Done when affected content matches confirmed requirements, required states are covered, component specs are correct, representative rendering passes, and consequential open decisions are listed. No new change → no repeated reads or screenshots. A failing check is fixed or disclosed, never declared success or retried indefinitely. Static designs don't prove runtime, keyboard, transactions, or sticky behavior.

When the user corrects a screen, update the baseline and affected set. Record reusable principles separately from project conventions and unconfirmed observations. Don't re-report an accepted design choice without new consequential evidence, and don't turn one project's pixel values into universal rules.
