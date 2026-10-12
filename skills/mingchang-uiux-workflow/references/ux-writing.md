# UX writing

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

In a copy-only Focused Review, stay within copy — no layout, spacing, or shadow feedback.

**Context first.** Identify action, audience, surrounding content, and result before rewriting. Preserve required terminology, supplied legal wording, and the user's language. Never invent capabilities, response times, guarantees, fees, or recovery options.

**Actions and labels**
- Name the result: 「送出申請」 rather than an ambiguous 「確認」.
- Destructive actions name object and consequence (「刪除帳號」); don't claim permanence unless it's true.
- Same action wording across matching Desktop/Mobile screens unless a documented reason differs.
- Persistent field labels; helper text explains constraints; placeholders are examples, never the only instruction.
- Explain a disabled action's prerequisite where users need it. Relabeling can't fix an undefined interaction.

**State copy**

| Context | Communicate | Avoid |
|---|---|---|
| Validation | Which field and how to fix | 「輸入錯誤」 without guidance |
| System error | What failed, what was saved, next step | Blaming the user; promising unavailable retry |
| Empty | Why it's empty and a suitable action | Treating first use, no matches, and failure alike |
| Loading | What's happening, if users need it | Invented percentages or estimates |
| Success | What completed, what's next | 「成功」 when only a request was accepted |
| Confirmation | Action, object, consequence, clear alternatives | Two vague buttons with unclear outcomes |

Not every state needs more prose.

**Comparison and precision.** Compare exact visible text before judging wording. Preserve numbers, names, units, required explanations, CTA meaning. Quote both strings and their locations for each mismatch. Cropped or illegible text → 🔎 and ask for the source text. If the button's action is unknown, 🔎 before finalizing a rewrite. Targeted rewrites with reasons; don't rewrite everything to impose a tone.

❌ CTA · 申請視窗底部  
「確認」沒有明確說明按下後會送出申請。  
→ 建議改為「送出申請」，前提是這個按鈕確實執行送出。
