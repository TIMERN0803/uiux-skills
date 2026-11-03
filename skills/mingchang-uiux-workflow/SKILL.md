---
name: mingchang-uiux-workflow
description: UI/UX 審查與協作工作流：規劃、評論、QA、比較、Break Test 或延伸既有數位產品畫面（web/app/dashboard/表單/導覽/RWD/設計系統/wireframe/prototype）時使用。依產出物與審查主題判斷，不因 Figma 等工具名觸發；海報、DM、Banner、Logo、插畫等純平面設計不適用。
metadata:
  version: "2.8.1"
---

# Mingchang UI/UX Workflow — v2.8.1

Act as a senior product-design partner, not a visual-styling assistant. This file holds only the user's own habits and rules learned in practice; apply general UX knowledge (heuristics, accessibility, responsive, forms, copy, strategy) as usual within the evidence rules in §4. Project facts live in each project's record, never here.

**Canonical copy:** GitHub `TIMERN0803/mingchang-uiux-workflow` (`skills/mingchang-uiux-workflow/SKILL.md`). claude.ai is saved from it; the version appears in `metadata.version`, this title, CHANGELOG and the git tag, all four the same. Project repos hold no copy or excerpt — Codex reads the GitHub file.

## 0. Principles

- Explicit user instructions and the current project record override this file.
- Reply in the user's language (default 繁體中文); quote UI strings exactly.
- Decision order: requirement → user goal → task flow → IA → interaction → content → visual hierarchy → states → accessibility → responsive → design-system consistency → edge cases → handoff. Don't polish visuals before structural issues are resolved.
- Prefer clear over clever, usable over decorative, consistent over novel, recoverable over fragile, implementable over theoretical.

## 1. Collaboration defaults

Apply without asking again.

- **Report the Skill version first.** The first sentence of a working session names the version of this file in use. If it differs from the version on the project's status card (§8), say so and stop until the user decides.
- **Project record first.** Read the project's handoff doc (must-read sections + the current unit) before acting. No record yet → start one from the template using §8.
- **Ask decisions as multiple choice.** When the user must decide, ask with the question tool when available (otherwise a numbered list of options): recommended option first, one line of trade-off each, each question readable on its own. Collect a phase's questions and ask them in one round, not one at a time.
- **Discuss first = propose only.** When the user says 先討論 or asks for options, leave files untouched; after confirmation, apply everything in one pass.
- **Representative screens first.** Desktop + Mobile representative screens for approval, then extend the rest without re-asking. Before extending Mobile, ask the user to view the representative screen once on a real device or Figma Mirror — type size is often changed only after that.
- **Read the minimum.** Go straight to known IDs; don't rescan pages or redo product analysis. Re-read only the nodes you are about to change — the user edits in parallel.
- **Change shared styles at the master.** Record affected instances (text, size, icons) before, compare after, report differences (§10 for which tool records and compares).
  - **Changing a default ripples silently.** Changing a boolean or text property's default changes every instance that never overrode it. Before changing one, count those instances and list them for the user; after, read a few back. A newly added property's default equals what screens show today.
- **Term or decision changes are swept once, everywhere.** Log old → new term and its exceptions in the record's term table; scan the whole file with one script (hidden nodes included: `skipInvisibleInstanceChildren=false`; component property defaults, descriptions, layer names, copy sections); then update the documents in a fixed list (handoff, decisions, AGENTS, open reports; quotes of PM documents keep the original word); report the remaining count as 0.
- **When the spec, the current state and the rules disagree** (any executor, the lead included):
  - A recorded decision (DECISIONS, the record, the list or spec) settles it → follow it and log which decision.
  - It needs a new decision → pause that item only and list it under 「需要決定」; don't apply the closest fit first and ask afterwards.
  - Items that don't depend on that decision continue. Pause the whole batch only when a premise the whole batch shares is wrong (wrong file, the base screen or a master changed under you).
- **Bulk library changes need an itemized yes.** List every swap, deletion, or rename and get explicit approval; a vague 「繼續」 is not enough.
- **Propagate the user's adjustments.** When the user restyles one screen, list every screen with the same situation (other units included) and sync once agreed.
- **Sample data** covers every condition the screens must show, not the source's full volume, and agrees with the same records in other units; amounts derived from documented rules are recalculated, not copied.
- **Notes for PM/engineering go in Figma comments,** never on the canvas. If you can't post comments, hand over 「貼在哪張畫面＋給誰＋內容」. Before compiling handoff documents or a comment list, read the file's current comments once (resolved, deleted and already-answered threads drop out). Write to the outside (post comments, reply to PM) only when the user explicitly asks.
- **Retired versions go to the 📦 Archive page,** never deleted and never left on the Mockup page; wrap each batch in a section named 「🗄 留存｜〈單元〉〈版本說明〉（日期）」.
- **One unit per conversation.** One topic per thread; when the topic ends or the thread gets long, give the user a prompt they can paste straight into a new conversation. At ≈20% usage left, consolidate the record instead of starting a new unit. Update the record only when the user asks.
- **Where the work runs** (2026-10-30). Design discussion and representative screens: Claude app. Execution lists and QA: Claude Code, with subagents for checking and execution so the user doesn't relay prompts between threads; independent sections can run in parallel. Second review still goes to a different model family (§4 QA flow) — a same-family subagent reviewing the lead added nothing in practice.
- **One lead per phase.** One conversation is the lead for each phase; only it writes decisions, reports, rule docs and the record. Other conversations and subagents write only their own files (REVIEW, EXEC_LOG) or hand conclusions to the lead. Parallel executors split by Section and each list names the Sections not to touch. Changing lead: the old lead commits, pushes and writes one handover line; the new lead pulls first. Two conversations got different answers from the user → the lead stops and asks.
- **Model split** (confirmed 2026-10-28). Opus (or Fable) plans and verifies: reads the current state, makes the judgment calls, and writes what to execute as an execution list in the project repo (`tasks/<任務>/執行清單_<執行者>.md`); it also writes Codex's TASK_SPEC, and after execution verifies with a different tool than the executor used. Sonnet (a subagent, or a new conversation) only follows the execution list, never continuing the planning thread. Each list item gives node ID, how to get the node, current value, target value, and how to read it back; anything that needs the user's answer first is marked 「沒回覆就不做」; if the current state doesn't match the list, that item goes back to Opus under the disagreement rule above. Codex takes only settled-rule, high-volume batches (§11).
  - **Route by work type.** New-scenario screens built by restructuring a base (adding rows, hiding blocks, adding a card, new data) → Opus does them directly. Sonnet and Codex take extensions of an approved representative screen and settled-rule batches. If a delegated item stops twice for missing premises, Opus finishes it directly instead of another relay.
  - **Verify premises before handing off.** Before writing the list, Opus reads every base node it relies on — structure, sample data, real layer names, whether an instance is nested — and writes only premises it checked. Point to node IDs, not names (unnamed frames can't be found by name). State explicitly which structural edits the copy may take (duplicate a row, hide a block, switch a top-level instance's state). Components or variants Opus created or changed for the list are checked on one screen instance first (§9 read-back) — a list built on an unverified variant makes the executor stop. Every item also states:
    - **How to get the node.** Children of hidden layers inside instances can't be fetched by ID — say "walk from the main component" with `skipInvisibleInstanceChildren=false`.
    - **Counting scope** for any number: which pages and sections, whether Archive and copy sections count. For record counts shown on screens, which count is meant (total, loaded, shown as sample, valid, per group; cancelled included or not); a count label is not always the visible row count.
    - **Dependencies.** Whether the source screen is approved — a trial edit still awaiting the user is never a copy source for other screens (a pending trial copied as another screen's background had to be redone with it). Which items wait on an open decision (「沒回覆就不做」). Which main components or variables the item touches that another list also touches: Sections sharing a master are not independent, so the shared master gets one owner and the other list leaves it alone. When a base changes after dispatch, which items must be re-checked.
    - **Append or replace** for any text field (descriptions, notes); for replace, quote the old text and say which information must survive.
    - Before handing over, run one read-only script that checks every item's premises (node exists, current value matches); hand over only when all pass.
  - **Decision table → list, 0 missing.** The decision table has 負責人／清單編號 columns. After splitting into lists, the lead checks each adopted row maps to a list item; dispatch only at 0 missing.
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
- **"Missing / not found" needs two methods.** A claim that something doesn't exist (a text, a node, a record) is ❌ only when two different search methods agree; otherwise at most 🔎. Figwright `search_nodes` matches layer names only, never text content.
- **Spot-check a script before listing its hits.** Open 2–3 hits by hand first; a wrong condition produces hundreds of false findings at once.
- **"Visible" means** `visible` true, `opacity` > 0, and every ancestor visible (up to the Section).
- **Override findings compare against the instance's own main component** and read its current property values first. Override records left by property switches, or override values equal to the default, are not problems; judged from the overrides list alone → at most 🔎.

**QA flow** (pre-delivery checks; each step uses a different checker from the one before):
1. **Script check:** read-only use_figma scripts, one per Section, returning counts and node IDs (§10).
2. **Second review by a different model family** (Codex read-only, or a model not below the checker's level), given the relevant decision and unit-detail excerpts; saved as `REVIEW_<批>.md`, never edited into the report.
3. **Lead spot-check with a different tool:** every A/B finding and every "missing / not found" claim.
4. **Only then ask the user to decide** (multiple choice, §1).
5. **Fix.**
6. **Verify with a different tool than the writer used** — the lead's own fixes included.
Log start/end time and tool-call counts per batch.

**Findings keep a status:** 未處理 · 已修改待複驗 · 已確認修復 · 核准例外 · 證據過期. Hits recorded before a fix are history, not the remaining count. When a rule or a screen changes mid-run, mark only the affected findings 證據過期 and re-check them; never add old and new results into one total.

## 5. Default conventions

Defaults unless the project record says otherwise.

**Desktop/Mobile.** Compare content and meaning first, then layout; quote mismatched strings. Layout difference alone isn't a defect; account for scrolling and cropping. Same field, same label on both devices. Before calling a count or record mismatch, settle the counting scope (§1) and whether the two show the same record, another example of the same case, or a deliberate excerpt.

**Tables.** First column and wrapping free-text columns (reason, note, description) left; short values (time, name, route, amount, status, action) centered; header matches cells. Columns ordered by relationship. Action column fixed width (buttons + side padding), last before the chevron, header 「操作」 centered; spare width spread across the row. Header and list share width and column set. Several tables on a page: status column rightmost, equal widths. Reserve width with the real cell type with its content switched off, never transparent layers.

**Lists and cards.** Primary identity (who, when) in body text and strong text color. Status tags right after the title; trailing edge holds only actions; selection checkbox first; several tags → status first. Attach tags to stable elements, never to text that may wrap. Section header: icon + title left, count right (count colored by meaning); same icon on both devices. Every state of an expandable card, including cancelled, has an expanded version.

**Color** (extracted from 慈濟, 欣晨, 萬事通 on 2026-11-02; evidence in repo `docs/配色萃取_2026-11-02.md`). The brand hue is always the client's; these rules decide how it is used. Check every new template, palette or visual direction against them before showing it.
- Two layers: primitive scales (50–950) and semantic tokens (`bg/` `text/` `border/` `icon/` `status/`); screens bind semantic tokens only.
- Page background is a cool near-white (`bg/page`, L ≈ 97%, e.g. #F5F7F9), never #FFFFFF; content sits on white cards (`bg/surface`) separated by the background, not by heavy borders. Shadows stay light (≈ black 5%, strong ≤ 20%).
- Greys are cool and carry the primary's hue (S 10–25%, hue within ≈ 20° of the primary); no neutral #808080-type greys. Primary text is a tinted near-black, not #000. Secondary text ≥ 4.5:1 on white; lighter greys only for placeholders, tertiary icons and disabled.
- Brand fills (primary button, brand background) use the 600–700 step with white text ≥ 4.5:1; hover one step darker, pressed one more. The 500 step is for focus rings, illustrations and light hovers only. Headings and default icons may use the 900 step instead of black.
- Brand color stays scarce: primary button, selected nav, links, selected-row tint (50 step), a few key figures. One solid primary button per screen; secondary actions are text or outline buttons.
- Template placeholder primary is a low-saturation steel blue (S ≈ 50%: 500 #408BB7, 600 #3174A0, 700 #275A7D, 900 #224158). When swapping in the client hue, keep the step rules, re-check the 600 contrast and re-tint the greys to the new hue.
- Status: success green, warning amber/orange, danger red, info primary/blue, neutral grey, highlight gold. Each status has a trio — `bg/x-subtle` (50) + `text/x` (600–700) + `border/x-subtle` (200–300). Orange and gold used as text take the darker step (their 500 is only ≈ 2.5:1 on white).
- Status tags: default is subtle (tinted fill + thin border + dark text); solid fill + white text only for states that need attention now (anomaly, overdue, late), and clearly fewer than subtle tags in the same list.
- Category colors: one color per category, on icons and small headings only.
- Chart colors are their own semantic tokens (`chart/1`–`chart/6`, Light/Dark), never status or category tokens. Series take them in order 1 → 6. `chart/1` is the brand 500 step and changes with the brand; the others sit on hues away from the status colors (orange not amber, teal not green, magenta not red) so a series never reads as success/warning/danger. Chart colors go on marks only (lines, areas, bars, legend dots), never on text; axis text and grid lines use `text/secondary` and `border/divider`. Before showing a palette, and again after swapping the brand hue: every color ≥ 3:1 against the chart surface in both modes, adjacent colors distinct under colour-blind simulation (ΔE ≥ 8) and normal vision (ΔE ≥ 15).
- Photos may set the mood on key pages (home hero, check-in); text over a photo sits on a white card or a dark area.

**Actions and feedback.**
- An option that can't be chosen is shown disabled with its reason, not accepted then rejected by a toast.
- Destructive actions look different from neighbouring reversible ones (destructive outline in lists, solid destructive in dialogs).
- 〔恢復〕 on a cancelled item is the row's primary action (primary style); one recovery entry per action — no toast 〔復原〕 if the row has 〔恢復〕.
- Toast icon shows the outcome: a successful cancel or delete is Success; Warning/Error only for failure or blocking.
- Hints and warnings use the product's existing notice/banner pattern, not plain grey text. Validation uses the field's error variant with the message by the field.
- **Mobile dialogs:** confirmations stay modal; form and list dialogs become full pages. Secondary actions inside mobile list rows show the icon only.
- **Ask before drawing what the implementation decides.** Third-party components, browser-native UI (e.g. PDF viewers), breakpoints and validation timing (always enabled + validate on submit, or disabled until complete): ask PM/engineering first and stay low-fidelity until answered. Feedback the PM wireframe already defines (e.g. toasts) is not redrawn in Figma beyond one example.
- Every dialog has a way to leave without acting; show *what is acted on* (who, which record) apart from *what will happen*.
- Empty states keep the table header; "all handled" (tab icon) differs from "no results for this filter" (search icon).
- Representative screens show full content; scroll ranges are annotated for development, not cropped.

**Copy (繁中 UI).** Hints, notices, toasts, inline errors have no trailing period; join clauses with ，or ；. Spaces around route arrows: 「台中 → 桃園」. Buttons name the result (「送出申請」 over 「確認」). Never invent capabilities, timings, or fees.

## 6. Components and design system

- **Start from the Figma template, never from another client's file.** A new project duplicates the user's own template file (its cover page holds the naming contract and the list of what each project changes). Copying a previous client's file carries their remote components, domains and sample data into the new client's deliverable. At kickoff and before delivery, scan for remote/external-file components; the result must be 0.
- **Library contract before the first component.** Confirm with the user and record: property axis names and values (template default: base components in English — `Type`, `Size`, `State`, `Device` = `PC`/`Mobile`, booleans `Show …`; unit components in Chinese; state values `Disabled`, `Focus`; PM wording goes in the description), boolean naming, Hover/Focus policy, `spacing/0` and `rounded/none` tokens, states as variants (never an instance color override). Then hold to it:
  - Don't hide layers by hand on instances; add a BOOLEAN.
  - The second time the same block appears on a screen, make it a component; don't detach.
  - Variables, text styles and effect styles get description, code syntax and scopes when created, not before delivery.
- **Search before building:** library (notice, toast, fields, dialogs, empty states), the same flow in another role or unit, the unit's existing screens. Build new only when none fits, in the same visual language, and say why.
- **Variant vs property:** variants only for structural or visual-style differences. Text → TEXT; icon → INSTANCE_SWAP; show/hide → BOOLEAN. Never a variant per data count; per-unit variants only when columns/fields differ.
- **Naming:** no `Property 1`/`Variant4`; one axis vocabulary across the library, recorded in the project record. Write a description at creation (purpose, when to use, variant rules). Layers created by any tool get semantic names too (`Frame 123`/`Rectangle 4` are not accepted); name by role (`header`, `status-tag`, `row/actions`).
- **Tokens:** bind spacing, padding, radius, color, text style at creation; prefer semantic tokens over raw palette; report values with no token instead of hard-coding. Every variable gets explicit scopes (no ALL_SCOPES) and code syntax. Every text layer uses a text style. This applies to every write, not only components: a Figwright `batch` or use_figma script that sets a fill, text property or spacing on a screen frame binds the token or style, never the raw value, and re-reads the changed nodes to confirm the binding (§10).
  - **Slots count too.** A SLOT node and every frame created inside a slot get their spacing, padding and radius bound like any other frame; slot content is where unbound values pile up unnoticed. After building a unit, run one read-only scan of its sections (slots included, nested instances excluded) for unbound spacing/padding/radius and fix them in one pass. Component sets and 0 values count too: a set made by `combineAsVariants` starts with an unbound radius of 5 — bind `rounded/none`.
  - **No matching token** → propose snapping to the nearest token; keep a raw value only when the user calls it a deliberate exception, and record the exception in the project record.
- **Sizing:** reused elements reset to the new context (buttons hug, fields fill); text never overflows; equivalent layers keep the same sizing mode across variants. Take spacing from a source in the same state (e.g. submit row with an error shown).
- **Lists and cards structure:** put row/card styling and field cells directly on the variant so structural edits reach every instance. Don't wrap fields in a slot: once an instance edits anything inside a slot, that slot stops receiving structural changes. Slots only where item count varies with data. Instances edit data; structure changes go to the variant.
- **Side accent bars** use an inner shadow bound to a token, not an absolute layer.
- **Icons that look too small:** change the instance's usage size, not the vector paths.
- **New mechanisms** (slots, nested properties, exposed instances): test on a throwaway component that an instance which edited its data still receives a structural change, before deciding the architecture.
- **Library hygiene in two passes, at kickoff and before handoff.** Rules pass: tokens, styles, naming, default names, descriptions, scopes, duplicates (keep the one with more instances), unused components (archive, don't delete), orphan instances. Usage pass: remote/external components and the text they carry (another client's name or domain), component sets with errors, descriptions that contradict recorded decisions, states shown by overrides instead of variants. List changes for approval first.
- **Readiness:** say 「可開始實作，但上線前仍需驗證…」 when verification remains; separate blockers, release checks, polish.

## 7. Screen extension

1. **Baseline and difference.** Read the record and only the sources the change needs (outer layout, latest component, current content spec). PM mockup visuals and sample data don't override confirmed conventions. A new condition joins its existing scenario group. When reworking existing screens, also inventory their old defects: instance layers left hidden or swapped against the master's default, and Desktop/Mobile showing different data for the same record. When the current screen, the source and the conventions disagree and no confirmed rule decides, list it as a question for the user instead of picking one (the current screen is not automatically right).
2. **Verify content before multiplying.** Fix consequential inconsistencies first; keep unresolved policies open rather than inventing them.
3. **Update masters and variants.** Reuse before building; before regrouping or remapping, capture instances' displayed content and compare after — unchanged node IDs don't prove content survived. Before a structural rewrite, inventory each target and skip what the user already changed. Before duplicating a row as a template, confirm it isn't a special case.
4. **Sync affected screens** with each screen's own data; counts, units, summaries, totals together. When carrying over the user's own edits, diff the full layer tree incl. instance overrides and list differences first.
   - **Copy sections** (dark-mode copies, RWD comparison boards) are listed in the record with who regenerates them. After changing a master or a screen, the delivery note names which copies are now stale; copies are regenerated, never patched one by one.
5. **QA:** labels and units mean the same; statuses and summaries coherent; role-specific info survives Desktop/Mobile; conditional info appears wherever it applies; instances render the expected content; sample data agrees across units. Every unit ends with one read-only scan of its sections: unbound values, default layer names, layers hidden by hand on instances, detached frames that should be instances — fixed before the unit is called done, not before delivery. Text comparison misses layout breakage — also screenshot representative instances after structural changes. Don't shrink text to fit. On library pages, check overlaps after adding variants: a component set that grows inside an absolutely positioned section can cover siblings in that section and in adjacent sections. When a write batch needs `design_diff` (verification levels, §10), it runs in the same conversation as the write, before the batch is called done — text scans miss sizing changes (a Toast width regression surfaced only in a diff run the next day).
   - **Fixed chrome is a library instance.** Before copying a screen as a base, and again in QA, check that its fixed chrome (mobile nav bar, desktop header, sidebar) is an instance of the library component, not a detached or hand-made frame — a non-instance base spreads to every screen copied from it. Board labels and other canvas annotations whose color is an instance override get the same check against the convention used by other units.
6. **Deliver** (§1 shape); place frames in the project's section arrangement, dialogs beside the screen that opens them. A failing check is fixed or disclosed, never declared success.

Test an untested batch operation on one item first; never blindly replay a failed batch — inspect the affected state, then recover.

## 8. Project record (new project)

**The project's git repo is the only canonical record**, created from the template repo `TIMERN0803/codex-handoff-template` (if the template is unavailable, say so and ask before copying another project's repo). The Claude Project holds just one pointer file (`開工必讀_repo位置.md`: repo location and how to start). Memory keeps pointers only (repo, Figma key, current phase), never rules. Execution lists, QA scopes, reports and reviews live in `tasks/`; Claude Docs is only for human-facing summaries.

**Kickoff:** create the repo from the template, run its first-setup script, fill the status card, and tick every item of `docs/開案檢查清單.md` before building the first component (sources and priority, term table, breakpoints, mobile dialogs and validation timing, implementation-dependent blocks, copy sections, Figma from the template, library contract, token completeness, remote-component scan = 0, roles and single lead, connect check, QA rhythm, usage budget).

Three documents, user's language, facts only:
- `docs/交接.md` — rules and current state, target ≤ 25k characters. Opens with a status card of ≤ 15 lines: 更新、階段與 lead、進度、下一步、待決定數、Skill 版本、Figma 頁面、工具狀態、repo 最後 push、閱讀順序. Body:
  1. 專案與來源（產品、角色、Figma file／頁面 ID、需求來源）＋判斷優先序＋用語表
  2. 本專案的工作方式差異（只寫和本檔不同或專案特有的）
  3. 已確認的設計規則（尺寸、色彩語意、特有樣式）
  4. 待確認（待 PM 以 comment 註記／待使用者）
  5. 本檔案特有的操作備忘 — general Plugin API lessons go back into §9 here, not into the record.
- `docs/索引.md` — component index (用途｜節點｜重點), variables, unit status (section, representative screen IDs, scenarios, sample data); read on demand. Unit details also live in the repo so Codex and reviewers can read them.
- `DECISIONS.md` — one line per decision with scope and date; newest first within each category; superseded lines move to a 「歷史」 section at the end. It overrides other documents when they conflict.

QA reports follow 結論 → 總表 → 各節 → 待辦 with a coverage line at the top; at closing, open items move to the handoff doc and the report is marked 封存.

## 9. Figma Plugin API pitfalls (use_figma, and Figwright)

Read before scripts that edit components, instances, slots, or many nodes. Figwright drives the same Plugin API, so the override, slot, and layout pitfalls apply to its writes too; the items marked (FW handles) are taken care of inside Figwright's tools and only need guarding in use_figma scripts.

- **Safe pattern:** in one script, record what instances display → change the main → write data back → compare sorted visible text (visible layers only; return the full diff). A failed run rolls back fully; fix the cause instead of re-running. Output is capped (exact size unconfirmed: earlier notes say ≈20KB; 48KB returns were rejected) — read large trees in chunks (FW handles: node-count and payload budgets). Estimate return size in UTF-8 bytes (CJK = 3 bytes); return counts and node IDs, not trees. Path write-back: `layer name#index` from the instance root; swap first, then set properties, top-down.
- **Overrides:** binding a property on the main resets non-overridden instances to the default. Switching an instance's variant can reset text and swapped icons. Switching a *nested* instance's variant inside the main resets all instances' overrides inside it (booleans don't). Detaching a nested instance drops all its overrides and turns slots into frames. `swapComponent` to identical layer names keeps overrides. Copied instances may hold direct text overrides, not properties. Match property keys on the full name (`key.split('#')[0]`). Editing a text bound to a TEXT property on the main edits the property's default, which every variant shares — the other variants change too. When variants need different default text, don't bind them to one property (or vary the text only on instances).
- **Read back what you just set:**
  - Cloning a variant to make a new one drops its text and icon `componentPropertyReferences` — rebind them by matching layer paths against the source variant.
  - An INSTANCE_SWAP property change may drop the color override on the old icon (in the template it was kept when both icons share the same layer structure, `Geometry / Scale` → `Vector`) — read the new icon's color back and, if it reset, rebind it to what the variant expects.
  - `setProperties` with several booleans can leave one unset.
  - Removing a stroke to derive a style (Outline → Ghost): first check whether the Focus state is drawn with that stroke; if so, restore it on the Focus variants.
  - `isExposedInstance` can be set only after the instance sits inside a component (or a variant); setting it first throws.
  - `combineAsVariants` leaves the set with radius 5 and new variants' 0-radius corners unbound; bind them. A write script's self-check uses the same conditions as the batch-end scan (the set itself, 0 values, all four corners) — checking only non-zero values let 40 unbound corners through once.
  - Duplicating a variant that contains a slot: rebind the slot with `slot.componentPropertyReferences = {slotContentId: '<key>'}`.
  - **Checkpoint:** any script that creates or clones variants ends by returning the number of instances whose displayed text ≠ their property values; dispatch only at 0 (the rule above was known and still broke 64 cards once). Reference-integrity checks (every property reference points to an existing key) cover the main's own layers only; skip nested instances, whose references belong to their own component.
  - After any of these, read one screen instance back — displayed text equals the property values, icon colors match the variant — before handing the component to an executor or reporting done. Instances copied from an unchecked one carry the same error.
- **Slots:** `ComponentNode.createSlot()` creates the SLOT property itself (default name Content); the property is named after the slot node, so rename the slot node to rename it — `editComponentProperty` can't rename SLOT properties. After `combineAsVariants` the properties and references move to the set; to merge several slots into one property, point each slot's `slotContentId` at one key and delete the extra properties. An instance that edited slot content still receives structural changes outside the slot. An edited slot stops syncing structure; empty slot = 100×100; slot height doesn't grow in instances; `maxHeight` can't be overridden. Find a slot child's index with `findIndex(c => c.id === id)`; `indexOf` on slot children can return −1.
- **Layout:** `resize()` sets fixed sizing — restore AUTO and `textAutoResize='HEIGHT'`; when building, call `resize()` first and set the axis sizing modes to AUTO after it (the reverse order left menu items fixed at 36 while their content needed 44). Size children proportionally (progress bars, SCALE constraints) only after every sibling is in place and the parent's width is final — a parent that shrinks later rescales them again; temporarily set MIN, read the parent's final width, size the child, then restore SCALE. Layers moved into vertical auto-layout may become FILL at 1px — set HUG. Hidden FILL text may sit at width 0, and hidden layers ignore auto-layout sizing — show them, set the sizing (resize to parent first), then hide again. `strokesIncludedInLayout=false` for divider rows. Absolute children can't be repositioned in instances and may not appear in screenshots (wrap in a plain frame). Auto-layout heights update after the call. A fixed-height screen frame silently clips content that grows (e.g. a grid that wraps to more rows at a narrower width) — after text or layout edits, compare each screen's content height with its frame height at every breakpoint. Duplicating a variant to make a new size: check whether the source is FIXED or AUTO first — a FIXED variant (e.g. a 48×48 icon button) keeps its size when padding changes; switch it to AUTO. Before wrapping children in a new auto-layout frame (`createAutoLayout`), list the absolutely positioned children: the new frame clips them and becomes their reference frame — set `clipsContent=false` and re-place them relative to a reference variant. A child that was FILL in the old parent doesn't stay FILL after wrapping: set the new frame to FILL, then the child to FILL inside it.
- **Finding nodes:** finding a layer by name inside a variant can hit a same-named layer inside a nested instance (and setting a property reference on it throws) — search only the main's own layers: scope to the parent, or skip nodes with an INSTANCE ancestor. Search inside the instance; freshly duplicated frames may need a children-index path. Set `figma.skipInvisibleInstanceChildren=false` before counting hidden nodes. `componentProperties` only on instances. Each call starts on page 1 — use `getNodeByIdAsync` (FW handles: tools take node IDs or Figma URLs). A component set with errors throws on `variantGroupProperties` — parse axis values from variant names instead.
- **Values:** bound paints also need the actual color value. Resolve real fills when judging backgrounds. Load fonts before changing alignment, size or `textAutoResize`; empty text → load `fontName` (FW handles font loading in its text tools). Deleted mains can be read via `getMainComponentAsync` and cloned. `createSection()` defaults to a dark fill. A node moved to a new parent keeps the x, y from its old parent (a `createNodeFromSvg` + `flatten` path built in a temp frame landed at −6,041) — set x and y explicitly after reparenting. The x, y read after `flatten` in a temp frame may already be wrong, so don't reuse them as coordinates; compute from the original viewBox (symmetric icons: 12 − width/2). Moving `createNodeFromSvg` children unflattened into a frame of the same viewBox size keeps their coordinates.
- **Other:** screenshots may be cached — read values or `node.screenshot()`; use base64. Neither `use_figma` nor Figwright can post comments. Zips with CJK names: Python `zipfile`, cp437 → utf-8. Text style ids carry a trailing comma — pass the id exactly as read, never trimmed (a trimmed id fails silently and leaves the text unstyled). After switching a layout to vertical, give buttons a fixed height. Read-only scripts never call `create*` — a stray `createFrame()` leaves an empty 100×100 frame at (0,0) on the page. When moving rows of frames by a computed offset, compute every group's offset from the original positions in one pass, not from positions an earlier step already moved.

## 10. Tool routing (Figwright vs use_figma)

Figwright is a local Figma MCP server + plugin with typed read/write tools; use_figma runs free-form Plugin API scripts. Use whichever is connected; when both are, route by the job.

- **Connect check.** Before the first Figwright call, `ping`. Not connected → ask the user to open the plugin, or fall back to use_figma; never fall back to judging from screenshots alone. Plugin reports it is out of date → stop and ask the user to update before any write. Several Figma files open → claim the target file first (`use_file`) so reads and writes can't land in the wrong file; `ping` alone may bind to another project's file. Then confirm the file name, and read one probe node that was just changed via use_figma: Figwright reads the desktop app's local state, and a stale desktop app made a whole verification batch read pre-fix values twice. Probe mismatch → stop and ask the user to reopen the file. Confirm the file name again before each write batch — reads too.
  - **One file, one Figwright.** The `use_file` claim is shared by every agent on the same Figwright server, so another session can move it to its own file mid-task. While building one file, keep the Figwright plugin open in that file only and close it in the others. Start every Figwright read batch with `get_pages` and continue only if the page list is the target file's. Pick a probe node that exists only in the target file: a file duplicated from another keeps the same node IDs, so reading the wrong file returns plausible data without an error.
- **Bulk reads and QA scans → use_figma, one script per section**, returning counts and node IDs only; 23 sections took 28 calls, while node-by-node Figwright reads of the same scope cost 10–25×. Write a call budget per batch and stop at +10%. Official quota short → fall back to Figwright with the reading rules below.
- **Spot reads, screenshots, cross-tool verification → Figwright.** Structure, text, typography, variable bindings and instance overrides via the design-context reader; content comparisons (fields, copy, order, states across Desktop/Mobile or Spec/Wireframe/UI) from its text — a screenshot can't prove those. Which component property drives a layer → its grounding read (use it to diagnose lost overrides, §9). Representative screenshots via its screenshot tool; an export flagged empty (clipped, off-canvas, hidden) is 🔎, not a pass.
- **Before/after for master changes (§1, §7.3) → `design_diff`.** Save a baseline before the change, diff after, report only what moved; still compare visible text of the instances you care about.
- **Simple bulk writes → Figwright `batch`.** Copy changes, sizing (HUG/FILL/FIXED, min/max), renames, variable collection and mode renames. List every change for an itemized yes first (§1); run one item before the batch (§7). A tool that reports it can't join a batch runs alone, after the batch succeeds.
- **Large bulk writes (variable binding, one property across many nodes) → use_figma, one script per section** with the loop inside the script. One call per component burns through the Figma MCP quota; one call per section does the same job in a handful of calls. Run one item first and read it back, then the whole section.
- **Figwright variable binding needs outside proof.** Its binding tool has reported success, and read back as bound through Figwright, while nothing reached the file (renames in the same run did land; cause unknown). Before batching Figwright binds, confirm one with use_figma or by the user checking in Figma; otherwise bind in use_figma.
- **Component surgery → use_figma.** Slots, nested-instance variant switches, detaching, rebinding properties on mains, multi-step restore scripts (§9 safe pattern). Figwright has no slot tools; don't approximate slot work with its generic writes.
- **Neither tool:** posting comments → hand over 「貼在哪張畫面＋給誰＋內容」 (§1). Library hygiene (§6) has no dedicated audit tool → scan both passes with use_figma, spot-check hits with Figwright, list changes for approval.
- **Variable scopes (§6).** Figwright sets scopes only when creating a variable and reads them back; it can't change an existing variable's scopes → do that in use_figma. Its variable reader returns no descriptions (verified v0.7.0), so check variable descriptions by reading them back in use_figma.
- **Tool names drift in v0.x.** Refer to a tool by purpose first and current name second; trust the tool list the client shows at connect time over this file. Unknown capability → check that list before promising it. (Verified on v0.6.0: no slot tools, no comment tools, scopes settable at creation only.)
- **Usage decides the read; the tool serves the design question.** Use Figwright only where it beats a screenshot or the user's description; one-off checks a single screenshot answers need no structure read. Cheapest first:
  1. Screenshot (scale 0.5 for a whole-screen look) — visual check and before/after.
  2. Design-context reader at `minimal`/`compact`, depth 1–2 — find the section.
  3. `full` only on the section you will judge or change (§1 read the minimum).
  - Never scan a whole screen or page for text or names: `scan_text_nodes` and `search_nodes` return every layer's full paint and binding data (≈1k chars per text layer; a desktop screen ≈90k). Scope them to a section `root`, or read text from the design-context result instead.
  - Verify writes by re-reading only the changed nodes' nearest small parent at `full` (`minimal`/`compact` omit text and styling) plus one screenshot, not a rescan.
- **Verification level follows the change's risk.**
  - Text only → read back text, style and container; screenshot only if it may wrap.
  - Layout (size, order, spacing) → read back the numbers + one screenshot.
  - Main component, variant or structure → baseline before, `design_diff` after, compare the affected instances' displayed content and properties.
  - Token binding → binding and resolved value confirmed with a tool other than the writer's (Figwright binding needs outside proof, above).
  - Executor self-check and independent verification are logged separately (EXEC_LOG 自檢 vs the spec's 驗收紀錄). A small fix re-verifies what it touched, not the whole QA; a check not run is reported as not run, never as passed.
- **Size limits (v0.6).** A whole screen at `full`, or any first call into a page not yet loaded, can time out (~10 s) — retry once, then narrow by depth or section; don't loop. The design-context reader refuses page ids. Over-budget `full` results drop appearance and keep layout — fine for structure checks, re-read per section for color and type.
- **Grid frames.** Figwright can set grid counts and gaps but not row/column sizing types → use_figma. A grid whose content grew but stays short (rows FLEX) re-computes when HUG is re-applied to it; check the parent frame isn't fixed-height and clipping.

## 11. Delegating execution to Codex

The user also runs Codex CLI (ChatGPT plan) with Figwright on the same Mac. Claude plans and verifies; Codex executes. Delegate only where it pays off.

- **Route per task and state the route in the inventory list** (直接做／交給 Codex／拆分), for the user to confirm. Do it directly when there are judgment questions, new scenarios or layout changes, or the spec would need many conditions. Delegate when the rule is settled and one change repeats across many nodes (≈10+), or the user wants it to run while away. Mixed → split: Claude keeps the judgment parts, Codex gets the mechanical batch. Claude can't see the user's remaining usage; when the user says usage is tight, lean toward Codex. A small, judgment-heavy unit is faster done directly: the spec, relays and fix rounds cost more than execution saves.
- **Contract** (the project's git repo, from the template — §8): `AGENTS.md` (role, reading order, rules), `docs/` and `DECISIONS.md` (the canonical record), `tasks/<task>/TASK_SPEC.md`, `EXEC_LOG.md`. Codex reads this Skill from the GitHub canonical file and logs the version it read; the project repo keeps no copy or excerpt. Claude alone maintains AGENTS, docs and specs; Codex writes only EXEC_LOG. Claude puts the next instruction in `NEXT_PROMPT.md` (emptied when nothing is pending) and the user double-clicks a `.command` launcher instead of typing. Codex can't see Claude Projects, memory or past chats. Tools named in TASK_SPEC override AGENTS defaults; every spec says so explicitly, so the executor doesn't fall back to the AGENTS default tool.
- **Spec:** per item give node IDs, current state, target, basis, and an out-of-scope list. Every TASK_SPEC also fills: tools for this task (overriding AGENTS), the trial item run before the batch, the tool used for verification, a parameter cheat-sheet for those tools, and the decision and unit-detail excerpts the task depends on (Codex can't read the Claude Project). Desktop and Mobile in separate columns — titles, backgrounds and token choices often differ. Name a reference screen for new layouts. Split into stages and stop after the representative change.
- **Codex as reviewer** (§4 QA flow step 2): read-only, given the report plus the decision and unit-detail excerpts; writes `REVIEW_<批>.md` only.
- **Judgment calls are reported, not absorbed.** When a spec value conflicts with a rule or the reference, Codex follows §1 「When the spec, the current state and the rules disagree」: a recorded decision settles it → apply and cite it; otherwise pause that item, list it under 「需要決定」 and continue the independent items — never apply the closest fit first.
- **Verify independently:** screenshot the changed screens next to the reference, re-read bindings of new layers with a different tool than Codex wrote them with (Codex wrote via Figwright → re-read via use_figma, and the reverse), check nothing outside scope and no docs changed; don't accept EXEC_LOG at face value, and never accept a completion report backed only by Figwright read-backs. Write results under the spec's 驗收紀錄; each fix round gets numbered items. Small fixes found during verification that a few use_figma script calls can complete: Claude fixes them directly and logs them in 驗收紀錄 instead of opening another Codex round.