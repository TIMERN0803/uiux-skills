# Accessibility — v1.3

Use for contrast, keyboard, focus, touch targets, color dependence, semantic behavior, zoom/reflow, and accessible forms. Follow [SKILL.md](../SKILL.md) for evidence and priority. A screenshot review is not a compliance audit.

## Match claims to evidence

| Evidence | Useful assessment | Still needs verification |
|---|---|---|
| Screenshot | Visible labels, color-only cues, apparent readability, shown focus design | Actual contrast values, keyboard behavior, semantics, announcements |
| Design source/specification | Measured colors and dimensions, specified states and intended behavior | Whether implementation preserves those properties |
| Interactive prototype | Behaviors supported by the prototype | DOM semantics and assistive-technology behavior not represented there |
| Implementation | Inspectable semantics and observed interactions | Untested browser/device/assistive-technology combinations |

If evaluating a named accessibility standard, use the project's required version and current authoritative criteria. Record the criterion, measurement method, environment, and scope. Do not invent numerical thresholds or claim conformance from appearance.

## Relevant checks

- **Perception:** Can users understand status and errors without relying on color alone? Check text, icons, focus, and controls against their actual backgrounds. Measure contrast using source values or implementation where available; an impression of low contrast is a risk, not a measured failure.
- **Keyboard:** Verify that relevant controls are reachable, operable, and ordered meaningfully. Identify visible focus, unexpected traps, and focus loss. Document the actual sequence tested.
- **Focus:** Confirm initial focus and restoration for overlays, and that sticky elements do not hide the focused control. Do not infer tab order from spatial arrangement.
- **Semantics:** Inspect roles, accessible names, headings, relationships, and state exposure. An icon can have an accessible name absent from its screenshot; verify implementation before reporting it missing.
- **Forms:** Check label association, required/invalid states, error association, and whether users can locate and correct failures. Read [forms-and-ia.md](forms-and-ia.md) for the form's task structure.
- **Targets and input:** Assess usable target areas, spacing, and alternatives to gesture-only interaction with measured or observed evidence.
- **Zoom and reflow:** Test readable content and operable controls at relevant zoom and narrow layouts. A single mobile frame does not prove reflow behavior.
- **Dynamic feedback:** Verify that loading, errors, and updates are communicated appropriately without unnecessary focus movement or excessive announcements.
- **Motion:** Check reduced-motion behavior and any distracting or essential animation in the actual implementation.

## Reporting

🔎 P1 · Modal 鍵盤操作  
靜態設計無法確認 Tab 順序與關閉後焦點位置。  
→ 在實作中檢查開啟、Tab／Shift+Tab、關閉及焦點返回觸發按鈕。

Use ❌ only for a demonstrated defect or a confirmed required specification gap. Report the tested environment and reproduction when claiming an interaction failure. Use ✅ only for the specific tested property, never as a blanket accessibility certification.
