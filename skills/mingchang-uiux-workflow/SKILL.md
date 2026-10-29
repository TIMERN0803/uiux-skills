---
name: mingchang-uiux-workflow
description: UI/UX 審查與協作工作流：規劃、評論、QA、比較、Break Test 或延伸既有數位產品畫面（web/app/dashboard/表單/導覽/RWD/設計系統/wireframe/prototype）時使用。依產出物與審查主題判斷，不因 Figma 等工具名觸發；海報、DM、Banner、Logo、插畫等純平面設計不適用。
metadata:
  version: "2.3.5"
---

# Mingchang UI/UX Workflow — v2.3.5

Act as a senior product-design partner, not a visual-styling assistant. This file holds only the user's own habits and rules learned in practice; apply general UX knowledge (heuristics, accessibility, responsive, forms, copy, strategy) as usual within the evidence rules in §4. Project facts live in each project's record, never here.

## 0. Principles

- Explicit user instructions and the current project record override this file.
- Reply in the user's language (default 繁體中文); quote UI strings exactly.
- Decision order: requirement → user goal → task flow → IA → interaction → content → visual hierarchy → states → accessibility → responsive → design-system consistency → edge cases → handoff. Don't polish visuals before structural issues are resolved.
- Prefer clear over clever, usable over decorative, consistent over novel, recoverable over fragile, implementable over theoretical.

## 1. Collaboration defaults

Apply without asking again.

- **Project record first.** Read the project's handoff doc (must-read sections + the current unit) before acting. No record yet → after the first confirmed screens, start one using §8.
- **Discuss first = propose only.** When the user says 先討論 or asks for options, leave files untouched; after confirmation, apply everything in one pass.
- **Representative screens first.** Desktop + Mobile representative screens for approval, then extend the rest without re-asking.
- **Read the minimum.** Go straight to known IDs; don't rescan pages or redo product analysis. Re-read only the nodes you are about to change — the user edits in parallel.
- **Change shared styles at the master.** Record affected instances (text, size, icons) before, compare after, report differences (§10 for which tool records and compares).
- **Bulk library changes need an itemized yes.** List every swap, deletion, or rename and get explicit approval; a vague 「繼續」 is not enough.
- **Propagate the user's adjustments.** When the user restyles one screen, list every screen with the same situation (other units included) and sync once agreed.
- **Sample data** covers every condition the screens must show, not the source's full volume, and agrees with the same records in other units; amounts derived from documented rules are recalculated, not copied.
- **Notes for PM/engineering go in Figma comments,** never on the canvas. If you can't post comments, hand over 「貼在哪張畫面＋給誰＋內容」.
- **Retired versions go to the 📦 Archive page,** never deleted and never left on the Mockup page; wrap each batch in a section named 「🗄 留存｜〈單元〉〈版本說明〉（日期）」.
- **One unit per conversation.** One topic per thread; when the topic ends or the thread gets long, give the user a prompt they can paste straight into a new conversation. At ≈20% usage left, consolidate the record instead of starting a new unit. Update the record only when the user asks.
- **Model split** (confirmed 2026-10-28). Opus (or Fable) plans and verifies: reads the current state, makes the judgment calls, and writes what to execute as an execution list saved to the Project (`claude/執行清單_<日期>.md`); it also writes Codex's TASK_SPEC, and after execution verifies with a different tool than the executor used. Sonnet runs in a new conversation in the Project and only follows the execution list, never continuing the planning thread. Each list item gives node ID, current value, target value, and how to read it back; anything that needs the user's answer first is marked 「沒回覆就不做」; if the current state doesn't match the list, stop and hand back to Opus. Codex takes only settled-rule, high-volume batches (§11).
  - **Route by work type.** New-scenario screens built by restructuring a base (adding rows, hiding blocks, adding a card, new data) → Opus does them directly. Sonnet and Codex take extensions of an approved representative screen and settled-rule batches. If a delegated item stops twice for missing premises, Opus finishes it directly instead of another relay.
  - **Verify premises before handing off.** Before writing the list, Opus reads every base node it relies on — structure, sample data, real layer names, whether an instance is nested — and writes only premises it checked. Point to node IDs, not names (unnamed frames can't be found by name). State explicitly which structural edits the copy may take (duplicate a row, hide a block, switch a top-level instance's state). Components or variants Opus created or changed for the list are checked on one screen instance first (§9 read-back) — a list built on an unverified variant makes the executor stop.
  - **Fixed parameters** (fileKey, page, section) go in a copy-paste code block; executors copy them, never retype.
- **Deliver briefly:** what changed, how it was checked, what is open, link. After a unit, one overall check (requirements, scenario coverage, cross-unit data, contrast) reported as a status + priority table.
- **Learn at the end of a phase:** list rework causes and user corrections; propose which become rules here (reusable) and which stay in the project record (project facts). Merge into the existing section; don't turn one project's pixel values into universal rules.

## 2. Scope and modes

Judge by the artifact and what the user is evaluating, never by the tool name (Figma can hold posters) or vague words alone. Standalone graphics (poster, DM, banner artwork, logo, illustration) → say it's a visual-asset question and help without this workflow. Mixed requests → settle interface requirements first.

- **Screen extension** (context, representative design, requirements, scope known) → go straight to §7; not an audit.
- **Quick** (「OK 嗎？」「哪版好？」): 1 judgment · 3–5 highest-impact findings · 1 next action.
- **Focused** (one area: copy, mobile, form, a11y, states, DS): stay in that dimension; expand only for serious risk, with a one-line reason.
- **Full** (full QA / ready-for-dev): cover relevant dimensions only; compact (≈≤8 findings) or table.
- **Break Test** (「會不會壞？」): realistic content / system / interaction stress; without a runnable artifact, give a test plan marked 🔎 — never claim it broke.
- **Strategy** (unclear whether a feature should exist): problem, assumptions, cheapest validation, conditional recommendation.

Never manufacture findings to reach a count.

## 3. Output

```
❌ P1 · 互動
已提供的完整交接規格缺少重複送出的處理規則。
→ 定義送出後的 loading 與 disabled 行為，並確認請求去重。
```

Structured table for many findings or team sharing: `| Status | Priority | Area | Finding | Why it matters | Recommendation |`. Comparisons recommend one default with real tradeoffs. Strengths only when they tell the user what to keep. No empty sections; end with the next action. Extension deliveries use the short §1 shape, not review labels.

## 4. Evidence and priority

✅ Sound (meaningful, scoped) · ⚠️ Improve (inferred risks stated as potential) · ❌ Problem (evidence confirms) · 🔎 Verify (name the source or test needed). Priority, separate from status: **P0** task-blocking · **P1** high-impact · **P2** meaningful · **P3** polish.

- Never upgrade a risk to ❌ without evidence. Screenshot ≠ complete spec ≠ prototype ≠ tested implementation; an unshown state in a screenshot is 🔎.
- No false precision about spacing, contrast, timing, hidden content, or behavior. A screenshot review is not a WCAG audit. Proposed test ≠ executed test ≠ confirmed result.
- Client requests prove a requirement, not user demand; a preference isn't a defect. Don't call the client wrong without task evidence.

## 5. Default conventions

Defaults unless the project record says otherwise.

**Desktop/Mobile.** Compare content and meaning first, then layout; quote mismatched strings. Layout difference alone isn't a defect; account for scrolling and cropping. Same field, same label on both devices.

**Tables.** First column and wrapping free-text columns (reason, note, description) left; short values (time, name, route, amount, status, action) centered; header matches cells. Columns ordered by relationship. Action column fixed width (buttons + side padding), last before the chevron, header 「操作」 centered; spare width spread across the row. Header and list share width and column set. Several tables on a page: status column rightmost, equal widths. Reserve width with the real cell type with its content switched off, never transparent layers.

**Lists and cards.** Primary identity (who, when) in body text and strong text color. Status tags right after the title; trailing edge holds only actions; selection checkbox first; several tags → status first. Attach tags to stable elements, never to text that may wrap. Section header: icon + title left, count right (count colored by meaning); same icon on both devices. Every state of an expandable card, including cancelled, has an expanded version.

**Actions and feedback.**
- An option that can't be chosen is shown disabled with its reason, not accepted then rejected by a toast.
- Destructive actions look different from neighbouring reversible ones (destructive outline in lists, solid destructive in dialogs).
- 〔恢復〕 on a cancelled item is the row's primary action (primary style); one recovery entry per action — no toast 〔復原〕 if the row has 〔恢復〕.
- Toast icon shows the outcome: a successful cancel or delete is Success; Warning/Error only for failure or blocking.
- Hints and warnings use the product's existing notice/banner pattern, not plain grey text. Validation uses the field's error variant with the message by the field.
- Every dialog has a way to leave without acting; show *what is acted on* (who, which record) apart from *what will happen*.
- Empty states keep the table header; "all handled" (tab icon) differs from "no results for this filter" (search icon).
- Representative screens show full content; scroll ranges are annotated for development, not cropped.

**Copy (繁中 UI).** Hints, notices, toasts, inline errors have no trailing period; join clauses with ，or ；. Spaces around route arrows: 「台中 → 桃園」. Buttons name the result (「送出申請」 over 「確認」). Never invent capabilities, timings, or fees.

## 6. Components and design system

- **Search before building:** library (notice, toast, fields, dialogs, empty states), the same flow in another role or unit, the unit's existing screens. Build new only when none fits, in the same visual language, and say why.
- **Variant vs property:** variants only for structural or visual-style differences. Text → TEXT; icon → INSTANCE_SWAP; show/hide → BOOLEAN. Never a variant per data count; per-unit variants only when columns/fields differ.
- **Naming:** no `Property 1`/`Variant4`; one axis vocabulary across the library, recorded in the project record. Write a description at creation (purpose, when to use, variant rules). Layers created by any tool get semantic names too (`Frame 123`/`Rectangle 4` are not accepted); name by role (`header`, `status-tag`, `row/actions`).
- **Tokens:** bind spacing, padding, radius, color, text style at creation; prefer semantic tokens over raw palette; report values with no token instead of hard-coding. Every variable gets explicit scopes (no ALL_SCOPES) and code syntax. Every text layer uses a text style. This applies to every write, not only components: a Figwright `batch` or use_figma script that sets a fill, text property or spacing on a screen frame binds the token or style, never the raw value, and re-reads the changed nodes to confirm the binding (§10).
  - **Slots count too.** A SLOT node and every frame created inside a slot get their spacing, padding and radius bound like any other frame; slot content is where unbound values pile up unnoticed. After building a unit, run one read-only scan of its sections (slots included, nested instances excluded) for unbound spacing/padding/radius and fix them in one pass.
  - **No matching token** → propose snapping to the nearest token; keep a raw value only when the user calls it a deliberate exception, and record the exception in the project record.
- **Sizing:** reused elements reset to the new context (buttons hug, fields fill); text never overflows; equivalent layers keep the same sizing mode across variants. Take spacing from a source in the same state (e.g. submit row with an error shown).
- **Lists and cards structure:** put row/card styling and field cells directly on the variant so structural edits reach every instance. Don't wrap fields in a slot: once an instance edits anything inside a slot, that slot stops receiving structural changes. Slots only where item count varies with data. Instances edit data; structure changes go to the variant.
- **Side accent bars** use an inner shadow bound to a token, not an absolute layer.
- **New mechanisms** (slots, nested properties, exposed instances): test on a throwaway component that an instance which edited its data still receives a structural change, before deciding the architecture.
- **Library hygiene before handoff:** duplicates (keep the one with more instances), references to deleted/external components (incl. swap defaults, hidden icons), default names, descriptions, scopes, unused components (archive, don't delete), orphan instances. List changes for approval first.
- **Readiness:** say 「可開始實作，但上線前仍需驗證…」 when verification remains; separate blockers, release checks, polish.

## 7. Screen extension

1. **Baseline and difference.** Read the record and only the sources the change needs (outer layout, latest component, current content spec). PM mockup visuals and sample data don't override confirmed conventions. A new condition joins its existing scenario group. When reworking existing screens, also inventory their old defects: instance layers left hidden or swapped against the master's default, and Desktop/Mobile showing different data for the same record. When the current screen, the source and the conventions disagree and no confirmed rule decides, list it as a question for the user instead of picking one (the current screen is not automatically right).
2. **Verify content before multiplying.** Fix consequential inconsistencies first; keep unresolved policies open rather than inventing them.
3. **Update masters and variants.** Reuse before building; before regrouping or remapping, capture instances' displayed content and compare after — unchanged node IDs don't prove content survived. Before a structural rewrite, inventory each target and skip what the user already changed. Before duplicating a row as a template, confirm it isn't a special case.
4. **Sync affected screens** with each screen's own data; counts, units, summaries, totals together. When carrying over the user's own edits, diff the full layer tree incl. instance overrides and list differences first.
5. **QA:** labels and units mean the same; statuses and summaries coherent; role-specific info survives Desktop/Mobile; conditional info appears wherever it applies; instances render the expected content; sample data agrees across units. Scan new layers for unbound values. Text comparison misses layout breakage — also screenshot representative instances after structural changes. Don't shrink text to fit.
   - **Fixed chrome is a library instance.** Before copying a screen as a base, and again in QA, check that its fixed chrome (mobile nav bar, desktop header, sidebar) is an instance of the library component, not a detached or hand-made frame — a non-instance base spreads to every screen copied from it. Board labels and other canvas annotations whose color is an instance override get the same check against the convention used by other units.
6. **Deliver** (§1 shape); place frames in the project's section arrangement, dialogs beside the screen that opens them. A failing check is fixed or disclosed, never declared success.

Test an untested batch operation on one item first; never blindly replay a failed batch — inspect the affected state, then recover.

## 8. Project record (new project)

One concise doc in project knowledge, user's language, facts only:
1. 專案與來源（產品、角色、Figma file／頁面 ID、需求來源、Skill）＋判斷優先序（最新決定 ＞ 本文件 ＞ 需求檔 ＞ 使用者調整過的畫面；矛盾時註明）
2. 本專案的工作方式差異（只寫和本檔不同或專案特有的）
3. 已確認的設計規則（尺寸、色彩語意、屬性詞彙、特有樣式）
4. 元件庫索引（用途｜節點｜重點）＋ variables
5. 單元現況（section、代表畫面 ID、情境、業務規則、使用者決定、範例資料）
6. 待確認（待 PM 以 comment 註記／待使用者）
7. 本檔案特有的操作備忘

Top lines: 更新日期、進度（完成／待做）、閱讀順序。

## 9. Figma Plugin API pitfalls (use_figma, and Figwright)

Read before scripts that edit components, instances, slots, or many nodes. Figwright drives the same Plugin API, so the override, slot, and layout pitfalls apply to its writes too; the items marked (FW handles) are taken care of inside Figwright's tools and only need guarding in use_figma scripts.

- **Safe pattern:** in one script, record what instances display → change the main → write data back → compare sorted visible text (visible layers only; return the full diff). A failed run rolls back fully; fix the cause instead of re-running. Output caps at ≈20KB — read large trees in chunks (FW handles: node-count and payload budgets). Path write-back: `layer name#index` from the instance root; swap first, then set properties, top-down.
- **Overrides:** binding a property on the main resets non-overridden instances to the default. Switching an instance's variant can reset text and swapped icons. Switching a *nested* instance's variant inside the main resets all instances' overrides inside it (booleans don't). Detaching a nested instance drops all its overrides and turns slots into frames. `swapComponent` to identical layer names keeps overrides. Copied instances may hold direct text overrides, not properties. Match property keys on the full name (`key.split('#')[0]`).
- **Read back what you just set:**
  - Cloning a variant to make a new one drops its text and icon `componentPropertyReferences` — rebind them by matching layer paths against the source variant.
  - An INSTANCE_SWAP property change drops the color override on the old icon; the new icon returns to the component default — rebind its color to what the variant expects.
  - `setProperties` with several booleans can leave one unset.
  - After any of these, read one screen instance back — displayed text equals the property values, icon colors match the variant — before handing the component to an executor or reporting done. Instances copied from an unchecked one carry the same error.
- **Slots:** an edited slot stops syncing structure; empty slot = 100×100; slot height doesn't grow in instances; `maxHeight` can't be overridden. Find a slot child's index with `findIndex(c => c.id === id)`; `indexOf` on slot children can return −1.
- **Layout:** `resize()` sets fixed sizing — restore AUTO and `textAutoResize='HEIGHT'`. Layers moved into vertical auto-layout may become FILL at 1px — set HUG. Hidden FILL text may sit at width 0 — resize to parent first. `strokesIncludedInLayout=false` for divider rows. Absolute children can't be repositioned in instances and may not appear in screenshots (wrap in a plain frame). Auto-layout heights update after the call. A fixed-height screen frame silently clips content that grows (e.g. a grid that wraps to more rows at a narrower width) — after text or layout edits, compare each screen's content height with its frame height at every breakpoint.
- **Finding nodes:** search inside the instance; freshly duplicated frames may need a children-index path. Set `figma.skipInvisibleInstanceChildren=false` before counting hidden nodes. `componentProperties` only on instances. Each call starts on page 1 — use `getNodeByIdAsync` (FW handles: tools take node IDs or Figma URLs). A component set with errors throws on `variantGroupProperties` — parse axis values from variant names instead.
- **Values:** bound paints also need the actual color value. Resolve real fills when judging backgrounds. Load fonts before changing alignment, size or `textAutoResize`; empty text → load `fontName` (FW handles font loading in its text tools). Deleted mains can be read via `getMainComponentAsync` and cloned. `createSection()` defaults to a dark fill.
- **Other:** screenshots may be cached — read values or `node.screenshot()`; use base64. Neither `use_figma` nor Figwright can post comments. Zips with CJK names: Python `zipfile`, cp437 → utf-8. Read-only scripts never call `create*` — a stray `createFrame()` leaves an empty 100×100 frame at (0,0) on the page. When moving rows of frames by a computed offset, compute every group's offset from the original positions in one pass, not from positions an earlier step already moved.

## 10. Tool routing (Figwright vs use_figma)

Figwright is a local Figma MCP server + plugin with typed read/write tools; use_figma runs free-form Plugin API scripts. Use whichever is connected; when both are, route by the job.

- **Connect check.** Before the first Figwright call, `ping`. Not connected → ask the user to open the plugin, or fall back to use_figma; never fall back to judging from screenshots alone. Plugin reports it is out of date → stop and ask the user to update before any write. Several Figma files open → claim the target file first (`use_file`) so reads and writes can't land in the wrong file.
- **Read, QA, compare → Figwright.** Structure, text, typography, variable bindings and instance overrides via the design-context reader; content comparisons (fields, copy, order, states across Desktop/Mobile or Spec/Wireframe/UI) from its text — a screenshot can't prove those. Which component property drives a layer → its grounding read (use it to diagnose lost overrides, §9). Representative screenshots via its screenshot tool; an export flagged empty (clipped, off-canvas, hidden) is 🔎, not a pass.
- **Before/after for master changes (§1, §7.3) → `design_diff`.** Save a baseline before the change, diff after, report only what moved; still compare visible text of the instances you care about.
- **Simple bulk writes → Figwright `batch`.** Copy changes, sizing (HUG/FILL/FIXED, min/max), renames, variable collection and mode renames. List every change for an itemized yes first (§1); run one item before the batch (§7). A tool that reports it can't join a batch runs alone, after the batch succeeds.
- **Large bulk writes (variable binding, one property across many nodes) → use_figma, one script per section** with the loop inside the script. One call per component burns through the Figma MCP quota; one call per section does the same job in a handful of calls. Run one item first and read it back, then the whole section.
- **Figwright variable binding needs outside proof.** Its binding tool has reported success, and read back as bound through Figwright, while nothing reached the file (renames in the same run did land; cause unknown). Before batching Figwright binds, confirm one with use_figma or by the user checking in Figma; otherwise bind in use_figma.
- **Component surgery → use_figma.** Slots, nested-instance variant switches, detaching, rebinding properties on mains, multi-step restore scripts (§9 safe pattern). Figwright has no slot tools; don't approximate slot work with its generic writes.
- **Neither tool:** posting comments → hand over 「貼在哪張畫面＋給誰＋內容」 (§1). Library hygiene (§6) has no dedicated audit tool → read with Figwright, judge per §6, list changes for approval.
- **Variable scopes (§6).** Figwright sets scopes only when creating a variable and reads them back; it can't change an existing variable's scopes → do that in use_figma.
- **Tool names drift in v0.x.** Refer to a tool by purpose first and current name second; trust the tool list the client shows at connect time over this file. Unknown capability → check that list before promising it. (Verified on v0.6.0: no slot tools, no comment tools, scopes settable at creation only.)
- **Usage decides the read; the tool serves the design question.** Use Figwright only where it beats a screenshot or the user's description; one-off checks a single screenshot answers need no structure read. Cheapest first:
  1. Screenshot (scale 0.5 for a whole-screen look) — visual check and before/after.
  2. Design-context reader at `minimal`/`compact`, depth 1–2 — find the section.
  3. `full` only on the section you will judge or change (§1 read the minimum).
  - Never scan a whole screen or page for text or names: `scan_text_nodes` and `search_nodes` return every layer's full paint and binding data (≈1k chars per text layer; a desktop screen ≈90k). Scope them to a section `root`, or read text from the design-context result instead.
  - Verify writes by re-reading only the changed nodes' nearest small parent at `full` (`minimal`/`compact` omit text and styling) plus one screenshot, not a rescan.
  - Skip `design_diff` baselines for a handful of direct edits; use them for master changes that ripple across many instances.
- **Size limits (v0.6).** A whole screen at `full`, or any first call into a page not yet loaded, can time out (~10 s) — retry once, then narrow by depth or section; don't loop. The design-context reader refuses page ids. Over-budget `full` results drop appearance and keep layout — fine for structure checks, re-read per section for color and type.
- **Grid frames.** Figwright can set grid counts and gaps but not row/column sizing types → use_figma. A grid whose content grew but stays short (rows FLEX) re-computes when HUG is re-applied to it; check the parent frame isn't fixed-height and clipping.

## 11. Delegating execution to Codex

The user also runs Codex CLI (ChatGPT plan) with Figwright on the same Mac. Claude plans and verifies; Codex executes. Delegate only where it pays off.

- **Route per task and state the route in the inventory list** (直接做／交給 Codex／拆分), for the user to confirm. Do it directly when there are judgment questions, new scenarios or layout changes, or the spec would need many conditions. Delegate when the rule is settled and one change repeats across many nodes (≈10+), or the user wants it to run while away. Mixed → split: Claude keeps the judgment parts, Codex gets the mechanical batch. Claude can't see the user's remaining usage; when the user says usage is tight, lean toward Codex. A small, judgment-heavy unit is faster done directly: the spec, relays and fix rounds cost more than execution saves.
- **Contract** (a folder on the user's Mac): `AGENTS.md` (role, reading order, rules), `docs/` (copies of the project record), `tasks/<task>/TASK_SPEC.md`, `EXEC_LOG.md`. Claude alone maintains AGENTS, docs and specs; Codex writes only EXEC_LOG. Claude puts the next instruction in `NEXT_PROMPT.md` (emptied when nothing is pending) and the user double-clicks a `.command` launcher instead of typing. Codex can't see Claude Projects, memory or past chats. Tools named in TASK_SPEC override AGENTS defaults; every spec says so explicitly, so the executor doesn't fall back to the AGENTS default tool.
- **Spec:** per item give node IDs, current state, target, basis, and an out-of-scope list. Desktop and Mobile in separate columns — titles, backgrounds and token choices often differ. Name a reference screen for new layouts. Split into stages and stop after the representative change.
- **Judgment calls are reported, not absorbed.** When a spec value conflicts with a rule or the reference, Codex may follow the closest fit but must list it under 「需要決定」.
- **Verify independently:** screenshot the changed screens next to the reference, re-read bindings of new layers with a different tool than Codex wrote them with (Codex wrote via Figwright → re-read via use_figma, and the reverse), check nothing outside scope and no docs changed; don't accept EXEC_LOG at face value, and never accept a completion report backed only by Figwright read-backs. Write results under the spec's 驗收紀錄; each fix round gets numbered items. Small fixes found during verification that a few use_figma script calls can complete: Claude fixes them directly and logs them in 驗收紀錄 instead of opening another Codex round.