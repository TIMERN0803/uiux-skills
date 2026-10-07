# Responsive and Edge Cases — v1.3

Use for Desktop/Mobile comparison, reflow, overflow, content stress, small-screen tables/modals, localization, and realistic failure modes. Follow [SKILL.md](../SKILL.md). Responsive design is not a scaled-down desktop frame.

## Desktop/Mobile comparison order

1. Compare content and meaning: titles, explanations, data, labels, CTA, required functions, and consequences.
2. Identify omissions or mismatches with exact locations and visible strings. Account for cropped frames, scrollable content, and documented intentional differences.
3. Evaluate responsive behavior: information priority, reflow, navigation, wrapping, targets, tables, dialogs, and sticky elements.

Do not mark different placement or composition as ❌ solely because the layouts differ. Mark an omitted required instruction as ❌ only when the compared evidence establishes the omission; if the mobile frame is partial, use 🔎.

## Layout decisions

- Define what wraps, stacks, truncates, scrolls, or changes presentation at constrained widths. Preserve access to task-critical content.
- For tables, choose a treatment based on the task: horizontal scrolling, priority columns, detail disclosure, or a list/card presentation. Do not require cards for every mobile table or shrink all columns indiscriminately.
- For dialogs, assess viewport height, long content, action visibility, safe areas, and the on-screen keyboard. Full-screen or bottom-sheet presentation is a contextual choice.
- Verify sticky headers/actions do not cover content, errors, focused fields, or essential actions.
- Test intermediate widths and actual content where implementation exists; two screenshots establish only two layouts.

## Break Test: relevant categories

### Content Stress

Try long names, unbroken strings, expanded translations, multiple lines, large/negative values, many tags, missing images, no data, one result, and realistic large datasets. Distinguish absent, zero, unknown, and invalid values. Choose values from the domain rather than making every edge extreme.

Observe whether users can still identify the object, compare necessary data, and reach actions. Truncation may be acceptable when full critical content remains available.

### System Stress

Consider slow responses, offline/network failure, partial results, expired sessions, denied permissions, stale data, unavailable dependencies, and upload failure. Verify appropriate feedback, retained work, and recovery. A permissions test should use an authorized test context; do not change production permissions to create a scenario.

### Interaction Stress

Consider repeated clicks, double submit, back navigation during processing, closing while saving, changing filters during loading, repeated destructive actions, interruptions, retries, and concurrent changes. Check final state and data effects, not only whether the button animates.

Read [interaction-states.md](interaction-states.md) for transitions and [design-system-handoff.md](design-system-handoff.md) when engineering needs behavior definitions. Do not mechanically generate all categories if one is irrelevant.

## Test record and output

For each useful case capture scenario, setup/action, expected safe behavior, observed result or evidence gap, status, and next step. Keep **proposed**, **executed**, and **confirmed** distinct. Without a runnable artifact, deliver a targeted test plan and 🔎 findings; never claim the interface was actually broken.

Prioritize credible task failures over cosmetic extremes. “幫我故意弄壞它” authorizes analysis and suitable isolated tests, not destructive changes to live data.
