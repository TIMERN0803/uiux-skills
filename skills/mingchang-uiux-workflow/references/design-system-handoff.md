# Design System and Handoff — v1.3

Use for reusable components, tokens, variants, consistency, design/code comparison, and engineering readiness. Follow [SKILL.md](../SKILL.md). Prefer extending a suitable existing pattern before creating a new one.

## Establish the source of truth

Identify the provided design system, version, relevant components, documented exceptions, and target implementation. If no library is supplied, assess visible consistency but do not claim that tokens or component instances are correct. Matching pixels do not prove token binding.

## Component review

- Compare equivalent semantic roles: primary actions, secondary actions, destructive actions, selected states, and feedback.
- Check typography, spacing, color roles, and component structure against actual project rules rather than an invented spacing scale.
- Inspect variants and properties where source access exists. Distinguish a legitimate contextual variant from a one-off inconsistency.
- Cover relevant states and combinations; do not demand every theoretical permutation.
- Explain a new component's reason when existing patterns cannot express the requirement. Avoid duplicating a component solely for one label or icon.

## Engineering readiness

For relevant parts of the flow, engineering should be able to determine:

| Area | Needed decision |
|---|---|
| Structure | Component boundaries, reusable patterns, and supplied assets |
| Interaction | Triggers, transitions, dismissal, back/cancel, and recovery |
| Data | Required/optional values, formatting, null/zero/missing handling |
| Validation | Constraints, timing, messages, and correction behavior |
| Async | Loading, repeated action, success, failure, retry, and retained work |
| Responsive | Reflow, wrapping, overflow, tables, dialog, and sticky behavior |
| Accessibility | Labels, semantics, keyboard/focus intent, and verification ownership |
| Acceptance | Observable completion conditions and open release questions |

Read domain references only where the handoff needs their detail. Do not duplicate their entire checklists here.

## Evidence and readiness language

Missing behavior in a **screenshot** is 🔎: the behavior may be defined elsewhere. Missing a required rule in a supplied **complete handoff specification** is a confirmed documentation gap and can be ❌. State precisely which artifact was checked; do not turn a documentation gap into a claim of runtime failure.

If important verification remains open, say 「可開始實作，但上線前仍需驗證…」 when supported, rather than claiming unrestricted readiness. Separate implementation blockers, release verification, and optional polish. A review does not itself authorize publishing or merging.

## Design/code comparison

Use equivalent content, states, viewport, and context. Report differences by user consequence and requirement impact. Do not call different line breaks or harmless rendering differences a P1 defect. When a behavioral difference is confirmed, provide reproduction and expected result.

## Output

For approximately 8 or fewer findings, use compact status/priority findings with the change or verification needed. Use a structured table when multiple flows, many findings, or team coordination warrant it. State useful acceptance conditions and open questions without forcing a full report or manufactured strengths.
