# Responsive & edge cases

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

Responsive design is not a scaled-down desktop frame.

**Desktop/Mobile order**
1. Compare content and meaning: titles, explanations, data, labels, CTA, required functions, consequences.
2. Identify omissions/mismatches with exact locations and strings; account for cropping, scrolling, intentional differences.
3. Then evaluate behavior: priority, reflow, navigation, wrapping, targets, tables, dialogs, sticky elements.

Different placement isn't ❌. An omitted required instruction is ❌ only when the evidence establishes it; a partial mobile frame → 🔎.

**Layout decisions**
- Define what wraps, stacks, truncates, scrolls, or changes presentation; keep task-critical content reachable.
- Tables: choose by task — horizontal scroll, priority columns, disclosure, or list/cards. Don't force cards or shrink every column.
- Dialogs: viewport height, long content, action visibility, safe areas, on-screen keyboard; full-screen vs bottom sheet is contextual.
- Sticky headers/actions must not cover content, errors, focused fields, or essential actions.
- Two screenshots prove two layouts; test intermediate widths and real content when implementation exists.

**Break Test**
- **Content Stress:** long names, unbroken strings, expanded translations, multi-line, large/negative values, many tags, missing images/avatars, no data, one result, realistic large sets. Distinguish absent, zero, unknown, invalid. Choose domain-realistic values. Check users can still identify the object, compare data, and reach actions; truncation is fine if critical content stays available.
- **System Stress:** slow responses, offline/network failure, partial results, expired session, denied permission, stale data, unavailable dependency, failed upload. Check feedback, retained work, recovery. Permission tests use an authorized test context — never change production permissions.
- **Interaction Stress:** repeated clicks, double submit, back during processing, closing while saving, changing filters during loading, repeated destructive actions, interruptions, retries, concurrent changes. Check final state and data effects, not just button animation.

Skip irrelevant categories; prioritize credible task failures over cosmetic extremes.

**Test record.** Per case: scenario, setup/action, expected safe behavior, observed result or evidence gap, status, next step. Without a runnable artifact, deliver a targeted test plan with 🔎 — never claim it actually broke. 「幫我故意弄壞它」 authorizes analysis and isolated tests, not destructive changes to live data.
