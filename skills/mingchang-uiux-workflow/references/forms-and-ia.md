# Forms & IA

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

Determine the task before rearranging.

**Forms**
- Establish which data is required, why, and when; don't remove required fields on preference.
- Group fields by the user's decision sequence; split into steps only when it helps.
- Distinguish required, optional, conditional, read-only; explain dependencies.
- Check labels, examples, formats, defaults, constraints; defaults must not silently commit users to consequential choices.
- Define validation timing and recovery; keep correct input; don't show untouched fields as wrong.
- Verify back, cancel, autosave, session expiry, interruption where relevant; never assume autosave exists.
- Make the final action and consequence clear; add a review step only where it reduces meaningful risk.

**IA.** Do grouping and navigation help users find information and finish tasks? Identify primary path, secondary paths, current location, and routes back. Judge labels by user meaning, not internal org. Check overlapping categories, buried key functions, disclosure timing. Don't infer a missing branch from a cropped screen or invent a sitemap for a narrow form review.

**Search & filters.** Separate first use, no results, invalid query, loading, failure. Define applied-filter visibility, clear/reset, and persistence when leaving/returning. Async results need stale-response handling. For large structures, identify the finding task and evidence before prescribing taxonomy; findability tests may be needed → 🔎.

**Onboarding & settings.** Each onboarding step serves a required or useful outcome; defer nonessential setup where allowed; ask permissions when they become meaningful. Settings distinguish saved, pending, failed, and immediate changes, and explain dependent effects.

**Reporting.** Show concrete consequence: 「錯誤提示沒有指出是哪個欄位，因此使用者不知道從哪裡修正」 beats 「表單 UX 不好」. Suggest the smallest correction that solves it.
