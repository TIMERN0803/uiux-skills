# Interaction states

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

Review transitions and recovery, not a collection of state drawings.

**State model.** For each action: trigger → current state → feedback → available actions → next state → recovery. Touch has no hover. Record where behavior is defined (spec, prototype, code, observed runtime).

**Async actions**
- Distinguish idle, processing, success, failure; make the accepted action and progress understandable.
- Define which controls stay usable while processing — disabling everything isn't automatic.
- Submissions: verify protection against duplicate effects; a disabled-looking button doesn't prove deduplication.
- Failure: what input remains, where the error shows, how retry works. Never silently close and discard work.
- Filters/queries changed during loading: an earlier response must not overwrite a newer result.
- Optimistic updates: pending feedback, failure recovery, reconciliation.
- Define navigate-away, close-dialog, and interruption behavior.

**Modals.** Check purpose, title, consequence, primary/secondary actions, loading/error/success transitions. Define dismissal (close, backdrop, Escape, mobile back) per task; destructive or unsaved flows may differ from informational ones. Keyboard/AT checks — initial focus, contained navigation, accessible name, background interaction, focus return — can't be verified from static visuals ([R5](accessibility.md)).

**Motion.** Motion clarifies change, progress, or relationships; essentials stay understandable with reduced motion. Duration and interruption need a prototype or implementation.

🔎 P1 · 重複送出  
目前只有正常狀態截圖，無法確認處理中再次點擊是否會建立第二筆申請。  
→ 在慢速回應下重複送出，核對請求與最終資料是否只有一次有效操作。

If the test actually produces duplicates, report ❌ with reproduction and consequence.
