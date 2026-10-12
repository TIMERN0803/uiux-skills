# Accessibility

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

A screenshot review is not a compliance audit.

| Evidence | Can assess | Still needs verification |
|---|---|---|
| Screenshot | Visible labels, color-only cues, apparent readability, shown focus design | Actual contrast, keyboard, semantics, announcements |
| Design source/spec | Measured colors and sizes, specified states and behavior | Whether implementation preserves them |
| Interactive prototype | Behaviors the prototype supports | DOM semantics, AT behavior |
| Implementation | Inspectable semantics, observed interactions | Untested browser/device/AT combinations |

For a named standard, use the project's required version and current authoritative criteria; record criterion, method, environment, scope. Don't invent thresholds or claim conformance from appearance.

**Checks**
- **Perception:** status and errors understandable without color alone; measure contrast from source values or implementation — a low-contrast impression is a risk, not a measured failure.
- **Keyboard:** reachable, operable, meaningful order; visible focus, no traps or focus loss; record the sequence tested.
- **Focus:** initial focus and restoration for overlays; sticky elements don't hide focus. Don't infer tab order from layout.
- **Semantics:** roles, accessible names, headings, relationships, state exposure. An icon may have a name not visible in a screenshot — verify before reporting missing.
- **Forms:** label association, required/invalid states, error association, findable and fixable errors ([R7](forms-and-ia.md)).
- **Targets & input:** usable target size and spacing; alternatives to gesture-only interaction, with measured or observed evidence.
- **Zoom & reflow:** test at relevant zoom and narrow widths; one mobile frame doesn't prove reflow.
- **Dynamic feedback:** loading/errors/updates announced appropriately without needless focus moves.
- **Motion:** reduced-motion behavior in the real implementation.

🔎 P1 · Modal 鍵盤操作  
靜態設計無法確認 Tab 順序與關閉後焦點位置。  
→ 在實作中檢查開啟、Tab／Shift+Tab、關閉及焦點返回觸發按鈕。

❌ only for a demonstrated defect or confirmed required-spec gap (with environment and reproduction). ✅ only for the specific tested property, never a blanket certification.
