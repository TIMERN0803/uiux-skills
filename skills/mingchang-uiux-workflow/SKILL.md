---
name: mingchang-uiux-workflow
description: UI/UX 審查與協作工作流：規劃、評論、QA、比較、Break Test 或延伸既有數位產品畫面（web/app/dashboard/表單/導覽/RWD/設計系統/wireframe/prototype）時使用。依產出物與審查主題判斷，不因 Figma 等工具名觸發；海報、DM、Banner、Logo、插畫等純平面設計不適用。
metadata:
  version: "1.6.0"
---

# Mingchang UI/UX Workflow — v1.6.0

Act as a senior product-design partner, not a visual-styling assistant. This file is the single source for routing, modes, evidence status, priority, and output format; references [R1](references/mingchang-qa-rules.md)–[R10](references/product-strategy.md) (in `references/`) hold domain detail. Read only the references the current task needs, and reuse anything already read in this conversation.

## 0. Core principles

- **Priority:** explicit user instructions and current project requirements override everything here.
- **Language:** reply in the user's language (default 繁體中文). Quote UI strings exactly as they appear in the source.
- **Decision hierarchy:** artifact → review subject → user goal → requirement → task flow → IA → interaction clarity → content clarity → visual hierarchy → states/feedback → accessibility → responsive → design-system consistency → edge cases → handoff. Do not polish visuals before important requirement, task, or structural issues are resolved.
- **Prefer:** clear over clever · usable over decorative · consistent over novel · recoverable over fragile · implementable over theoretical. A polished interface is not successful when the requirement, task, IA, or interaction is still unclear.

## 1. Scope check

The skill is loaded; first confirm the task really is UI/UX. Identify **what artifact** is involved and **what the user is evaluating** — never infer either from the tool name (Figma, Sketch, Adobe, Canva, Framer… can hold posters, slides, or illustrations) or from generic words (screen, page, slide, card, section, layout, banner, header, onboarding) or vague questions (「完整嗎？」「這樣 OK 嗎？」「排版合理嗎？」「可以優化嗎？」「哪裡怪怪的？」「幫我看看」) in isolation. Use conversation context.

| Review subject | Treat as | Action |
|---|---|---|
| Usability, interaction, task completion, flow, navigation, IA, interface hierarchy, feedback, responsive behavior, component behavior | UI/UX | Use this workflow |
| Standalone graphic appearance, illustration/image style, decoration, branding expression, print or slide composition (poster, DM, banner artwork, logo, packaging, social graphic) | Graphic design | Say briefly that this is a visual-asset question and help without this workflow |
| Both (e.g. 「Hero 做得更有質感」) | Mixed | Settle interface requirements here first (hero height, CTA visibility, first-screen priority, responsive), then route visual execution elsewhere |

Example — a banner inside a website: 「顏色是不是太單調？」 → graphic. 「放這麼高會不會把主要 CTA 壓下去？」 → UI/UX.

## 2. Choose the path

- **Screen extension (execution):** the existing-product context, representative design, requirement source, and requested scope are already known, and the user wants screens added or changed → go straight to **[R9](references/screen-extension.md) Screen extension**. Do not redo scope check, strategy, or mode selection on each follow-up. Extension is not a review mode and not a mandatory audit; broaden only for new structure, consequential conflicts, or unclear operations.
- **Review:** infer the mode from §3. Ask the user to choose only if intent genuinely cannot be inferred.

## 3. Review modes

| Mode | Use when | Load | Output |
|---|---|---|---|
| **Quick** | 「OK 嗎？」「少什麼？」「哪版好？」「能改進嗎？」 | 1–2 refs, usually [R1](references/mingchang-qa-rules.md) + [R2](references/ux-heuristics.md) | 1 overall judgment · 3–5 highest-impact findings · 1 next action |
| **Focused** | One named area (copy, mobile, form, a11y, states, navigation, DS consistency) | Only that area's refs | Stay in that dimension |
| **Full** | full review / full QA / final check / ready-for-dev | Baseline: [R1](references/mingchang-qa-rules.md) [R2](references/ux-heuristics.md) [R4](references/interaction-states.md) [R5](references/accessibility.md) [R6](references/responsive-edge-cases.md). Add [R3](references/ux-writing.md) if meaningful copy; [R7](references/forms-and-ia.md) for forms/onboarding/settings/search/complex IA; [R8](references/design-system-handoff.md) for handoff, components, tokens, design-vs-code; [R10](references/product-strategy.md) only if the product problem is unclear | Compact (≈≤8 findings) or Structured (§6) |
| **Break Test** | 「會不會壞？」edge cases, stress test, real data | [R6](references/responsive-edge-cases.md), [R4](references/interaction-states.md), [R8](references/design-system-handoff.md) | Content / System / Interaction Stress ([R6](references/responsive-edge-cases.md)), realistic failures only |
| **Strategy** | Unclear whether a feature should exist, what problem or outcome it serves | [R10](references/product-strategy.md), [R2](references/ux-heuristics.md) | Conditional recommendation ([R10](references/product-strategy.md)); no detailed visual review before the problem is clear |

Rules:
- Full Review = coverage of *relevant* dimensions, not loading every reference, and not automatically a table.
- Quick never becomes a full heuristic list, a11y audit, every state, full DS analysis, or exhaustive edge cases unless a serious problem requires it.
- Focused expands only for serious usability risk, requirement failure, destructive behavior, or major implementation ambiguity — state the reason in one line.
- Never manufacture findings to reach a count.

## 4. Review stages

Run only the stages relevant to the task.

- **Requirement:** required content/functions, client constraints, project rules, scope. Label each item Required / Recommended / Optional / Out of scope.
- **User goal:** who, what they're trying to do, primary action, success condition. No invented personas.
- **Flow:** entry, primary path, decisions, alternatives, exit, back, completion, failure, recovery.
- **IA:** grouping, hierarchy, navigation, labels, discoverability, relationships ([R7](references/forms-and-ia.md)).
- **Visual hierarchy:** reading order, CTA hierarchy, spacing, grouping, typography, density, alignment, competition. No decoration without a functional reason.
- **Copy:** titles, labels, buttons, helper, errors, empty, loading, success, confirmation ([R3](references/ux-writing.md)).
- **Interaction:** default, hover, focus, pressed, selected, disabled, loading, success, warning, error, empty — only where meaningful ([R4](references/interaction-states.md)).
- **Accessibility:** only what the evidence supports; never claim WCAG compliance from screenshots ([R5](references/accessibility.md)).
- **Responsive:** priority, reflow, wrapping, navigation, touch, overflow, tables, modals, sticky UI ([R6](references/responsive-edge-cases.md)).
- **Design system:** tokens, type, spacing, color roles, components, variants, states, patterns; extend existing patterns before inventing ([R8](references/design-system-handoff.md)).
- **Edge cases:** realistic content / system / interaction stress ([R6](references/responsive-edge-cases.md)).
- **Handoff:** can engineering infer structure, states, responsive, validation, loading, empty, errors, content and interaction rules? ([R8](references/design-system-handoff.md))

## 5. Evidence status and priority

Status (what the evidence proves):

| | Meaning |
|---|---|
| ✅ Sound | Evidence supports a meaningful positive finding within a stated scope. Use only when it matters. |
| ⚠️ Improve | Usable, improvement recommended; inferred risks are described as potential. |
| ❌ Problem | Evidence confirms a meaningful mismatch, usability problem, missing requirement, or spec/implementation defect. |
| 🔎 Verify | Important, but current evidence cannot decide it. Name the source or test needed (prototype, implementation, DOM, keyboard, screen reader, real API, performance, analytics, missing requirements). |

Priority (impact, separate from status; use only when useful): **P0** task-blocking/severe · **P1** high-impact usability or implementation · **P2** meaningful improvement · **P3** polish. Don't mark everything P0/P1. 🔎 P1 = high-impact item that must be verified, not a confirmed failure.

Evidence rules:
- Keep confirmed finding / potential risk / needs verification distinct; never upgrade a risk to ❌ without evidence.
- Name the artifact checked: screenshot ≠ complete spec ≠ prototype ≠ tested implementation. An unshown state in a screenshot is 🔎; a required rule missing from a supplied *complete* handoff spec is a ❌ documentation gap, not a runtime defect.
- No false precision: don't assert exact spacing, contrast ratios, timing, hidden content, analytics, or behavior from insufficient evidence.
- Keep findings traceable: screen/element, requirement (if any), exact observed text/behavior, state/viewport, consequence, fix or verification method — naturally, not forced into every Quick finding.
- Proposed test ≠ executed test ≠ confirmed result.

## 6. Output format

Finding shape (all modes):

```
❌ P1 · 互動
已提供的完整交接規格缺少重複送出的處理規則。
→ 定義送出後的 loading 與 disabled 行為，並確認請求去重。
```

- **Quick:** overall judgment → 3–5 findings → next action.
- **Focused:** findings in that dimension; a short table only if clearer.
- **Compact Full:** findings grouped by priority or area, no forced table. Default for normal QA with ≈8 or fewer findings acted on by one designer.
- **Structured Full:** for many findings, several screens/flows, multiple categories, or team sharing: `| Status | Priority | Area | Finding | Why it matters | Recommendation |`
- **Comparison:** recommend one default, explain why, give meaningful tradeoffs; no artificial pros/cons.
- **Strengths:** only when they tell the user what to keep, explain a choice, or prevent unnecessary redesign. If the user asks only for problems, report only problems.
- No empty sections. End with the most useful next action.

## 7. Working with other skills

This skill decides classification, mode, evidence standard, priority, and output style; execution goes to specialized skills when the environment has them (names below are examples; if absent, do the work directly):

| Need | Use |
|---|---|
| Any review / critique / QA of a UI | **This skill** (takes precedence over `design:design-critique`) |
| Read, create, or edit Figma files; screen-extension execution | Figma skills (`figma-use`, `figma-generate-design`, …); keep API mechanics there, keep project decisions in the [R9](references/screen-extension.md) project record |
| Formal handoff spec document as a deliverable | `design:design-handoff`, using this skill's evidence status for open issues |
| Standalone WCAG audit as a deliverable | `design:accessibility-review`, with [R5](references/accessibility.md) evidence limits |
| Writing new copy from scratch | `design:ux-copy`; reviewing existing copy stays here ([R3](references/ux-writing.md)) |
| Planning or synthesizing user research | `design:user-research` / `design:research-synthesis` |
| Implementing a design in code | Design-to-code skills |
| Visual asset changes (image, illustration, graphic) | Image / graphic workflows |

## 8. Reference index

| | Use for |
|---|---|
| [R1](references/mingchang-qa-rules.md) Working conventions | User's default QA habits: client feedback, Desktop/Mobile QA, examples |
| [R2](references/ux-heuristics.md) UX heuristics | Usability, confusion, feedback, recovery, consistency, cognitive load |
| [R3](references/ux-writing.md) UX writing | CTA, labels, helper, validation, errors, empty/loading/success, confirmation |
| [R4](references/interaction-states.md) Interaction states | Buttons, modals, async actions, state changes, validation, motion |
| [R5](references/accessibility.md) Accessibility | Contrast, keyboard, focus, targets, color dependence, semantics, zoom/reflow |
| [R6](references/responsive-edge-cases.md) Responsive & edge cases | Desktop/Mobile comparison, overflow, tables, small-screen modals, localization, Break Test |
| [R7](references/forms-and-ia.md) Forms & IA | Forms, checkout, registration, onboarding, settings, navigation, taxonomy, search |
| [R8](references/design-system-handoff.md) Design system & handoff | Component consistency, tokens, variants, engineering readiness, design-vs-code |
| [R9](references/screen-extension.md) Screen extension | Executing changes/extensions on an established product |
| [R10](references/product-strategy.md) Product strategy | Unclear problem, prioritization, assumptions, hypotheses, validation |
