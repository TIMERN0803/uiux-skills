# UX Writing — v1.3

Use for interface titles, CTA, labels, helper text, validation, errors, empty/loading/success states, and confirmations. Follow [SKILL.md](../SKILL.md) for mode and evidence. In a copy-only Focused Review, stay within copy; do not add layout, spacing, or shadow feedback.

## Review in context

Identify the action, audience, surrounding content, and result before rewriting. Preserve required terminology, legal wording supplied by the project, and the user's language. Do not invent product capabilities, response times, guarantees, fees, or recovery options.

## Action and label rules

- Prefer an action that describes the result: 「送出申請」 rather than an ambiguous 「確認」 when submitting an application.
- For a destructive action, name the object and consequence where needed: 「刪除帳號」. Do not assert permanence unless the product actually makes it permanent.
- Keep the same action wording across corresponding Desktop/Mobile screens unless a documented context difference justifies it.
- Use persistent field labels. Helper text explains constraints; placeholders provide examples rather than carrying the only instruction.
- Explain a disabled action's prerequisite where users need it. A generic label change cannot fix an undefined interaction.

## State copy

| Context | Communicate | Avoid |
|---|---|---|
| Validation | Which field needs correction and how | 「輸入錯誤」 without guidance |
| System error | What failed, what was saved, and an available next step | Blaming the user or promising an unavailable retry |
| Empty | Why this state is empty and an appropriate action | Treating first use, no matches, and service failure as identical |
| Loading | What is happening, if users need that context | Invented percentages or completion estimates |
| Success | What completed and what happens next | Saying 「成功」 when only a request was accepted |
| Confirmation | Action, affected object, consequence, and clear alternatives | Two vague buttons with indistinguishable outcomes |

Not every state needs additional prose. Keep enough information for the user to decide or recover.

## Comparison and precision

Compare exact visible text before commenting on wording quality. Preserve numbers, names, units, required explanations, and CTA meaning. For each mismatch, quote the two observed strings and identify their locations. If the text is cropped or illegible, mark 🔎 and request the source text when needed; do not reconstruct it as a confirmed difference.

Useful finding shape:

❌ CTA · 申請視窗底部  
「確認」沒有明確說明按下後會送出申請。  
→ 建議改為「送出申請」，前提是這個按鈕確實執行送出。

If the action itself is unknown, use 🔎 to verify it before finalizing the replacement. Provide targeted rewrites with reasons; avoid rewriting every sentence merely to impose a different tone.
