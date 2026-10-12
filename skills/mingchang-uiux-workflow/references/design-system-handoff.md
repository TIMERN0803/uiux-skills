# Design system & handoff

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

**Source of truth.** Identify design system, version, relevant components, documented exceptions, target implementation. Without a supplied library, assess visible consistency only — matching pixels don't prove token binding.

**Component review**
- Compare equivalent semantic roles: primary, secondary, destructive, selected, feedback.
- Check type, spacing, color roles, structure against actual project rules, not an invented scale.
- Inspect variants/properties where source access exists; distinguish legitimate contextual variants from one-offs.
- Cover relevant state combinations, not every permutation.
- Justify a new component only when existing patterns can't express the need; don't duplicate a component for one label or icon.

**Engineering readiness**

| Area | Needed decision |
|---|---|
| Structure | Component boundaries, reusable patterns, supplied assets |
| Interaction | Triggers, transitions, dismissal, back/cancel, recovery |
| Data | Required/optional, formatting, null/zero/missing |
| Validation | Constraints, timing, messages, correction |
| Async | Loading, repeated action, success, failure, retry, retained work |
| Responsive | Reflow, wrapping, overflow, tables, dialogs, sticky |
| Accessibility | Labels, semantics, keyboard/focus intent, verification owner |
| Acceptance | Observable completion conditions, open release questions |

**Readiness language.** When verification remains open, say 「可開始實作，但上線前仍需驗證…」 rather than unrestricted readiness. Separate implementation blockers, release verification, and optional polish. A review doesn't authorize publishing or merging.

**Design vs code.** Use equivalent content, states, viewport, context. Report by user consequence and requirement impact; different line breaks or harmless rendering differences aren't P1. Confirmed behavioral differences include reproduction and expected result.
