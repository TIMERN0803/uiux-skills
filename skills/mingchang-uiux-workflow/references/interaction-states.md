# Interaction States — v1.3

Use for components, modals, asynchronous actions, validation, feedback, and motion. Follow [SKILL.md](../SKILL.md). Review transitions and recovery, not just a collection of state drawings.

## Build a relevant state model

For the current action, identify: trigger → current state → feedback → available actions → next state → recovery. Consider default, hover, focus, pressed, selected, disabled, loading, success, warning, error, and empty only where meaningful. Touch interactions do not rely on hover.

Record where behavior is defined: supplied specification, interactive prototype, code, or observed runtime. An unshown state in a screenshot is 🔎, not proof that the implementation lacks it. An explicitly required behavior absent from the supplied complete handoff specification can be a confirmed documentation defect; describe that scope.

## Asynchronous actions

- Distinguish idle, processing, successful completion, and failure. Make the accepted action and current progress understandable.
- Define which controls remain usable during processing. Disabling everything is not an automatic solution.
- For submissions, verify protection against duplicate effects. A disabled-looking button cannot prove request deduplication.
- On failure, define what input remains, where the error appears, and how retry works. Do not silently close a form and discard work.
- When filters or queries change during loading, verify that an earlier response cannot replace a newer result.
- For optimistic updates, define pending feedback, failure recovery, and reconciliation when those behaviors apply.
- Specify what happens if the user navigates away, closes the dialog, or interrupts the operation.

## Modal review

Check the modal's purpose, title, consequence, primary/secondary actions, and applicable loading/error/success transitions. Define dismiss behavior for close, backdrop, Escape, and mobile navigation according to the task. A destructive or unsaved flow may need different dismissal rules from an informational dialog.

Keyboard and assistive-technology verification should cover initial focus, contained navigation for a modal, accessible naming, background interaction, and focus restoration after closing. Static visuals cannot verify these behaviors. Read [accessibility.md](accessibility.md) when that review is relevant; use [ux-writing.md](ux-writing.md) for action and state wording.

## Motion

Use motion to clarify change, progress, or relationships. Ensure essential actions and feedback remain understandable with reduced motion. Assess interruption and completion behavior in a prototype or implementation; screenshots cannot prove duration or animation quality.

## Findings

🔎 P1 · 重複送出  
目前只有正常狀態截圖，無法確認處理中再次點擊是否會建立第二筆申請。  
→ 在慢速回應下重複送出，核對請求與最終資料是否只有一次有效操作。

If the test actually produces duplicate records, report ❌ with the reproduction and observed consequence. Do not convert a proposed test into an executed result.
