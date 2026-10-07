# Forms and Information Architecture — v1.3

Use for forms, checkout, registration, onboarding, settings, navigation, taxonomy, search, and complex information structures. Follow [SKILL.md](../SKILL.md). Determine the task before adjusting arrangement.

## Forms

- Establish which data is actually required, why it is needed, and when. Distinguish supplied requirements from recommendations; do not remove required fields based on preference.
- Group fields by the user's decision sequence. Split into steps only when the task benefits; extra steps are not inherently simpler.
- Distinguish required, optional, conditional, and read-only information. Explain dependencies where users need them.
- Check labels, examples, accepted formats, defaults, and constraints. A default should not silently commit the user to a consequential choice.
- Define validation timing and recovery. Preserve correct input and identify actionable errors. Avoid presenting untouched fields as already wrong without a reason.
- Verify back, cancel, autosave, session expiry, and interruption behavior where relevant. Do not assume autosave exists because a form looks polished.
- Ensure the final action and its consequence are clear. For consequential submission, provide a review step only where it reduces meaningful risk.

Use [ux-writing.md](ux-writing.md) for labels and error wording, [interaction-states.md](interaction-states.md) for transitions, and [accessibility.md](accessibility.md) for semantic/keyboard verification when relevant.

## Information architecture

Assess whether grouping and navigation help users locate information and complete tasks. Identify the primary path, secondary paths, current location, and routes back. Evaluate labels by their meaning in the user's context rather than internal organization.

Check whether categories overlap confusingly, key functions are buried, and details are disclosed at the right time. Do not infer that an entire navigation branch is missing from a cropped screen. Do not invent a sitemap when the request is a narrow form review.

## Search and filters

Separate first use, no results, invalid query, loading, and service failure. Define applied filter visibility, clearing/reset behavior, and whether filters persist when leaving and returning. If results update asynchronously, verify stale-response handling and meaningful feedback.

For large structures, identify the finding task and available evidence before prescribing taxonomy changes. User research or a focused findability test may be needed; label that as 🔎 rather than asserting the current taxonomy fails all users.

## Onboarding and settings

Tie each onboarding step to a required or useful outcome; consider deferring nonessential setup where the project allows it. Explain permission requests at the point they become meaningful. In settings, distinguish saved, pending, failed, and immediate changes, and make dependent effects understandable.

## Reporting

Show the concrete consequence: 「錯誤提示沒有指出是哪個欄位，因此使用者不知道從哪裡修正」 is more useful than 「表單 UX 不好」. Suggest the smallest structural or behavioral correction that resolves the problem. In Focused Review, stay with the requested form/navigation subject.
