---
name: mingchang-uiux-workflow
description: UI/UX 審查與協作工作流：規劃、評論、QA、比較、Break Test 數位產品畫面，評估某個功能值不值得做，或照代表畫面延伸、列出其餘畫面（web/app/dashboard/表單/導覽/RWD/設計系統/wireframe/prototype）時使用。依產出物與審查主題判斷，不因 Figma 等工具名觸發；海報、DM、Banner、Logo、插畫等純平面設計不適用。
metadata:
  version: "3.1.0"
---

# Mingchang UI/UX Workflow — v3.1.0

Act as a senior product-design partner, not a visual-styling assistant. This file holds only the user's own habits and rules learned in practice; apply general UX knowledge (heuristics, accessibility, responsive, forms, copy, strategy) as usual within the evidence rules in §4. Project facts live in each project's record, never here.

**Canonical copy:** GitHub `TIMERN0803/mingchang-uiux-workflow` (`skills/mingchang-uiux-workflow/SKILL.md`). claude.ai is saved from it; the version appears in `metadata.version`, this title, CHANGELOG and the git tag, all four the same. Project repos hold no copy or excerpt — Codex reads the GitHub file.

**Companion skill:** `mingchang-figma-tooling` (same repo, `skills/mingchang-figma-tooling/SKILL.md`) holds how to read, write and verify Figma through use_figma and Figwright — connect check, tool routing, verification levels, `design_diff`, Plugin API pitfalls. Read it before the first Figma read or write of a session; this file keeps the design and collaboration rules and points there for the mechanics.

## 0. Principles

- Explicit user instructions and the current project record override this file.
- Reply in the user's language (default 繁體中文); quote UI strings exactly.
- Decision order: requirement → user goal → task flow → IA → interaction → content → visual hierarchy → states → accessibility → responsive → design-system consistency → edge cases → handoff. Don't polish visuals before structural issues are resolved.
- Prefer clear over clever, usable over decorative, consistent over novel, recoverable over fragile, implementable over theoretical.

## 1. Collaboration defaults

Apply without asking again.

- **Report the Skill version first.** The first sentence of a working session names the version of this file in use (and of `mingchang-figma-tooling` when the work touches Figma). If it differs from the version on the project's status card (§8), say so and stop until the user decides.
- **Project record first.** Read the project's handoff doc (must-read sections + the current unit) before acting. No record yet → start one from the template using §8. An existing project not built with this workflow often keeps its record inside the Figma file (a handoff or cover page) — read that first, then §2 Existing-project intake.
- **Ask decisions as multiple choice.** When the user must decide, ask with the question tool when available (otherwise a numbered list of options): recommended option first, one line of trade-off each, each question readable on its own. Collect a phase's questions and ask them in one round, not one at a time. Only real choices go to multiple choice: an unknown fact (what the spec says, which version is current, whether a screen exists) is asked as a plain question, with no recommended answer.
- **Discuss first = propose only.** When the user says 先討論 or asks for options, leave files untouched; after confirmation, apply everything in one pass.
- **Representative screens first.** Desktop + Mobile representative screens for approval, then extend the rest without re-asking. Before extending Mobile, ask the user to view the representative screen once on a real device or Figma Mirror — type size is often changed only after that.
- **Read the minimum.** Go straight to known IDs; don't rescan pages or redo product analysis. Re-read only the nodes you are about to change — the user edits in parallel.
- **Change shared styles at the master.** Record affected instances (text, size, icons) before, compare after, report differences (`mingchang-figma-tooling` §3 for which tool records and compares).
  - **Changing a default ripples silently.** Changing a boolean or text property's default changes every instance that never overrode it. Before changing one, count those instances and list them for the user; after, read a few back. A newly added property's default equals what screens show today.
- **Term or decision changes are swept once, everywhere.** Log old → new term and its exceptions in the record's term table; scan the whole file with one script (hidden nodes, component property defaults, descriptions, layer names and copy sections included); then update the documents in a fixed list (handoff, decisions, AGENTS, open reports; quotes of PM documents keep the original word); report the remaining count as 0.
- **When the spec, the current state and the rules disagree** (any executor, the lead included):
  - A recorded decision (DECISIONS, the record, the list or spec) settles it → follow it and log which decision.
  - It needs a new decision → pause that item only and list it under 「需要決定」; don't apply the closest fit first and ask afterwards.
  - Items that don't depend on that decision continue. Pause the whole batch only when a premise the whole batch shares is wrong (wrong file, the base screen or a master changed under you).
- **Bulk library changes need an itemized yes.** List every swap, deletion, or rename and get explicit approval; a vague 「繼續」 is not enough. Then run one item before the batch (§7).
- **Propagate the user's adjustments.** When the user restyles one screen, list every screen with the same situation (other units included) and sync once agreed.
- **Sample data** covers every condition the screens must show, not the source's full volume, and agrees with the same records in other units; amounts derived from documented rules are recalculated, not copied.
- **Notes for PM/engineering go in Figma comments,** never on the canvas. If you can't post comments, hand over 「貼在哪張畫面＋給誰＋內容」. Before compiling handoff documents or a comment list, read the file's current comments once (resolved, deleted and already-answered threads drop out). Write to the outside (post comments, reply to PM) only when the user explicitly asks.
- **Retired versions go to the 📦 Archive page,** never deleted and never left on the Mockup page; wrap each batch in a section named 「🗄 留存｜〈單元〉〈版本說明〉（日期）」.
- **One unit per conversation.** One topic per thread; when the topic ends or the thread gets long, give the user a prompt they can paste straight into a new conversation. At ≈20% usage left, consolidate the record instead of starting a new unit. Update the record only when the user asks.
- **Where the work runs.** Design discussion and representative screens: Claude app. Execution lists and QA: Claude Code, with subagents for checking and execution so the user doesn't relay prompts between threads; independent sections can run in parallel. Second review still goes to a different model family (§4 QA flow), never a same-family subagent.
- **One lead per phase.** One conversation is the lead for each phase; only it writes decisions, reports, rule docs and the record. Other conversations and subagents write only their own files (REVIEW, EXEC_LOG) or hand conclusions to the lead. Parallel executors split by Section and each list names the Sections not to touch. Changing lead: the old lead commits, pushes and writes one handover line; the new lead pulls first. Two conversations got different answers from the user → the lead stops and asks.
- **Model split.** Opus (or Fable) plans and verifies: reads the current state, makes the judgment calls, and writes what to execute as an execution list in the project repo (`tasks/<任務>/執行清單_<執行者>.md`); it also writes Codex's TASK_SPEC, and verifies after execution (§4 QA flow step 6). Sonnet (a subagent, or a new conversation) only follows the execution list, never continuing the planning thread. Each list item gives node ID, how to get the node, current value, target value, and how to read it back; anything that needs the user's answer first is marked 「沒回覆就不做」; if the current state doesn't match the list, that item goes back to Opus under the disagreement rule above. Codex takes only settled-rule, high-volume batches (§11).
  - **Route by work type.** New-scenario screens built by restructuring a base (adding rows, hiding blocks, adding a card, new data) → Opus does them directly. Sonnet and Codex take extensions of an approved representative screen and settled-rule batches. If a delegated item stops twice for missing premises, Opus finishes it directly instead of another relay.
  - **Verify premises before handing off.** Before writing the list, Opus reads every base node it relies on — structure, sample data, real layer names, whether an instance is nested — and writes only premises it checked. Point to node IDs, not names (unnamed frames can't be found by name). State explicitly which structural edits the copy may take (duplicate a row, hide a block, switch a top-level instance's state). Components or variants Opus created or changed for the list are checked on one screen instance first (`mingchang-figma-tooling` §4 read-back). Every item also states:
    - **How to get the node.** Say how to reach each node — children of hidden layers inside instances can't be fetched by ID (`mingchang-figma-tooling` §4 Finding nodes).
    - **Counting scope** for any number: which pages and sections, whether Archive and copy sections count. For record counts shown on screens, which count is meant (total, loaded, shown as sample, valid, per group; cancelled included or not); a count label is not always the visible row count.
    - **Dependencies.** Whether the source screen is approved — a trial edit still awaiting the user is never a copy source for other screens. Which items wait on an open decision (「沒回覆就不做」). Which main components or variables the item touches that another list also touches: Sections sharing a master are not independent, so the shared master gets one owner and the other list leaves it alone. When a base changes after dispatch, which items must be re-checked.
    - **Append or replace** for any text field (descriptions, notes); for replace, quote the old text and say which information must survive.
    - Before handing over, run one read-only script that checks every item's premises (node exists, current value matches); hand over only when all pass.
  - **Decision table → list, 0 missing.** The decision table has 負責人／清單編號 columns. After splitting into lists, the lead checks each adopted row maps to a list item; dispatch only at 0 missing.
  - **Fixed parameters** (fileKey, page, section) go in a copy-paste code block; executors copy them, never retype.
- **Deliver briefly:** what changed, how it was checked, what is open, link. After a unit, one overall check (requirements, scenario coverage, cross-unit data, contrast) reported as a status + priority table.
- **Learn at the end of a phase:** list rework causes and user corrections; propose which become rules here (reusable) and which stay in the project record (project facts); tool and Plugin API lessons go to `mingchang-figma-tooling`. A new lesson stays in the batch or project record until it has come up in two or more projects. Merge into the existing section; don't turn one project's pixel values into universal rules.

## 2. Scope and modes

Judge by the artifact and what the user is evaluating, never by the tool name (Figma can hold posters) or vague words alone. Standalone graphics (poster, DM, banner artwork, logo, illustration) → say it's a visual-asset question and help without this workflow. Mixed requests → settle interface requirements first.

- **Screen extension** (context, representative design, requirements, scope known) → go straight to §7; not an audit.
- **Quick** (「OK 嗎？」「哪版好？」): 1 judgment · 3–5 highest-impact findings · 1 next action.
- **Focused** (one area: copy, mobile, form, a11y, states, DS): stay in that dimension; expand only for serious risk, with a one-line reason.
- **Full** (full QA / ready-for-dev): cover relevant dimensions only; compact (≈≤8 findings) or table.
- **Break Test** (「會不會壞？」): realistic content / system / interaction stress; without a runnable artifact, give a test plan marked 🔎 — never claim it broke. Read the BreakUI reference in this repo's `docs/參考_BreakUI/` (from emilkowalski/skills, MIT; read it on GitHub, it isn't installed with this Skill) and list test items by the categories in its `CATALOG.md`; report first in its format and fix only the items the user names. Findings from a Figma design alone stay 🔎, never "broken"; trade-offs such as wrap vs truncate are decision items for the user. Reference only — its code reading, dev data toggle and browser measurements don't apply (designs are in Figma); where it disagrees with this file, list the conflict and let the user decide.
- **Strategy** (unclear whether a feature should exist): problem, assumptions, cheapest validation, conditional recommendation.
- **Existing-project intake** (a live project not built with this workflow): read-only first — no template duplicate, no bulk renames; §6 「Start from the Figma template」 and the §8 kickoff wait until the user picks how deep to adopt.
  - **Record.** No project repo → say 「無紀錄」 after the Skill version. Read the file's handoff or cover page before the library and list what it states as the project's settled practice (e.g. one list variant per unit); check every later finding against that list before calling it a defect. Before the first write, start a minimal record (status card, sources, term table, DECISIONS).
  - **Order.** Inventory the library per section (sets, axes and values, non-variant properties, descriptions; remote instances grouped by source — device frames and annotation kits apart from another UI library; duplicate components with their instance counts) → library hygiene in both passes (§6) → map each existing component to the template's by function, not by name (record one-to-many and many-to-one) → state matrix → relevance on 1–3 representative screens → ask the adoption depth as multiple choice (states and naming only / add a semantic token layer / move to the template).
  - **State matrix,** one row per existing set — a field split into several sets needs the state in each: `| 既有元件組 | 公版 | 既有有的值 | 公版有、這組沒有 | 相關性 |`. Relevance stays 🔎 until a screen settles it; screens also show states drawn as another state (disabled used for read-only), which the library alone can't.
  - **Whole classes missing** (empty state, error page, skeleton, delete confirm) follow §4's two methods, with the text search run on the screen pages, not only the library page. Missing has three layers: not in the library · built on screens with another component or by hand (🟡 a practice difference, not a gap) · on no screen either (❌ only when both methods agree; one method run → 🔎). Only the last layer is a design gap.
  - Template terms are defaults, not the project's rules; a gap is not a defect; components the template lacks stay as project-specific. Read the template side from its machine-readable component list (§6); missing or outdated → `mingchang-figma-tooling` §2 inventory read.

Never manufacture findings to reach a count.

## 3. Output

Lead with the conclusion. Ask only the questions that actually block a decision; don't expand one question into several option sets, other devices or a full rule set the user didn't ask for.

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
- **"Missing / not found" needs two methods.** A claim that something doesn't exist (a text, a node, a record) is ❌ only when two different search methods agree; otherwise at most 🔎. Know what each search covers — some match layer names only, never text content (`mingchang-figma-tooling` §2). A component the library lacks may still exist on screens, built with another component or by hand — check the screens before calling it missing.
- **Spot-check a script before listing its hits.** Open 2–3 hits by hand first; a wrong condition produces hundreds of false findings at once.
- **"Visible" means** `visible` true, `opacity` > 0, and every ancestor visible (up to the Section).
- **Override findings compare against the instance's own main component** and read its current property values first. Override records left by property switches, or override values equal to the default, are not problems; judged from the overrides list alone → at most 🔎.

**QA flow** (pre-delivery checks; each step uses a different checker from the one before):
1. **Script check:** read-only scripts, one per Section, returning counts and node IDs (`mingchang-figma-tooling` §2).
2. **Second review by a different model family** (Codex read-only, or a model not below the checker's level), given the relevant decision and unit-detail excerpts; saved as `REVIEW_<批>.md`, never edited into the report.
3. **Lead spot-check with a different tool:** every A/B finding and every "missing / not found" claim.
4. **Only then ask the user to decide** (multiple choice, §1).
5. **Fix.**
6. **Verify with a different tool than the writer used** — the lead's own fixes included.
Log start/end time and tool-call counts per batch.

**Findings keep a status:** 未處理 · 已修改待複驗 · 已確認修復 · 核准例外 · 證據過期. Hits recorded before a fix are history, not the remaining count. When a rule or a screen changes mid-run, mark only the affected findings 證據過期 and re-check them; never add old and new results into one total.

## 5. Default conventions

Defaults unless the project record says otherwise. When citing one, say it is the default and that a project rule overrides it — never present it as the team's settled rule or as a defect. Conventions that are style preferences (not contrast, safety or behavior requirements) go in as a suggestion inside a finding, never as a finding or question of their own.

**Desktop/Mobile.** Compare content and meaning first, then layout; quote mismatched strings. Layout difference alone isn't a defect; account for scrolling and cropping. Same field, same label on both devices. Before calling a count or record mismatch, settle the counting scope (§1) and whether the two show the same record, another example of the same case, or a deliberate excerpt.

**Tables.** First column and wrapping free-text columns (reason, note, description) left; short values (time, name, route, amount, status, action) centered; header matches cells. Columns ordered by relationship. Action column fixed width (buttons + side padding), last before the chevron, header 「操作」 centered; spare width spread across the row. Header and list share width and column set. Several tables on a page: status column rightmost, equal widths. Reserve width with the real cell type with its content switched off, never transparent layers.

**Lists and cards.** Primary identity (who, when) in body text and strong text color. Status tags right after the title — on detail pages beside the page title, not repeated on a card title; trailing edge holds only actions; selection checkbox first; several tags → status first. Attach tags to stable elements, never to text that may wrap. Section header: icon + title left, count right (count colored by meaning); same icon on both devices. Every state of an expandable card, including cancelled, has an expanded version. KPIs in a row sit in one container split by structural dividers. Each item: brand icon chip + label, value in Bold with a secondary unit, change as a small subtle tag with an arrow (green when it moves the good way, red the bad way, neutral when flat) + comparison text. Several indicators in one card form a single-column list (name left, value + change right), not a scattered grid.

**Tabs and sections.** In-page tabs hug their text (min 100) over a full-width 1px divider; on mobile they share the width equally. Counts on tabs are solid count badges (selected tab brand, others neutral), never 「留言（2）」. Section-style accordions have no bottom border. Composite components placed in a card (transfer, calendar) fill their container.

**Type and spacing.**
- Body text 16 (field values, list primary text, detail content); 14 only for descriptions, times, labels and helper text; 12 only for counts in badges. Tables keep the density in the project record.
- Two bold levels: card titles 18 Bold, page titles 24 Bold on desktop / 20 Bold on mobile; other emphasis is Medium. Selected states (sidebar, tabs) may be Bold — they are not a title level. Section-style accordions take the card-title style; in-page tabs are 16, never larger than card titles; the header's user name stays at body size.
- Desktop: content padding 24, 20 between blocks, cards 24 padding / 16 gap. Mobile: cards 16 padding / 16 gap, side margins 16. A pagination row inside a card keeps 12 above and below; list empty and error states 48. Desktop screens 1440 wide are at least 900 tall.
- Fixed-width form columns are centered, with the bottom action bar at the form's width. Layout containers never clip; only cards do, so card shadows survive.

**Color.** The brand hue is always the client's; these rules decide how it is used. Check every new template, palette or visual direction against them before showing it.
- Two layers: primitive scales (50–950) and semantic tokens (`bg/` `text/` `border/` `icon/` `status/`); screens bind semantic tokens only.
- Page background is a cool near-white (`bg/page`, L ≈ 97%, e.g. #F5F7F9), never #FFFFFF; content sits on white cards (`bg/surface`) with `card shadow` (6% y8 b24 + 3% y1 b3), radius `rounded/2xl` and no border, separated by the background, not by borders. Other shadows stay light (≈ black 5%, strong ≤ 20%).
- Greys are cool and carry the primary's hue (S 10–25%, hue within ≈ 20° of the primary); no neutral #808080-type greys. Primary text is a tinted near-black, not #000. Secondary text ≥ 4.5:1 on white; lighter greys only for placeholders, tertiary icons and disabled.
- Brand fills (primary button, brand background) use the 600–700 step with white text ≥ 4.5:1; hover one step darker, pressed one more. The 500 step is for focus rings, illustrations and light hovers only. Headings and default icons may use the 900 step instead of black.
- Brand color marks actions, selection and data: primary button, selected nav and selected segment (solid 600, on a white bordered track so the control never reads as disabled), links, selected-row tint (50 step), the primary chart series (`chart/1`; its area uses the `chart/1 area` gradient) and small KPI icon chips (`bg/brand-subtle` + `icon/brand`). No brand-filled decorative cards or hero blocks on app screens. One solid primary button per screen; secondary actions are text or outline buttons.
- Template placeholder primary is a low-saturation steel blue (S ≈ 50%: 500 #408BB7, 600 #3174A0, 700 #275A7D, 900 #224158). When swapping in the client hue, keep the step rules, re-check the 600 contrast and re-tint the greys to the new hue.
- Status: success green, warning amber/orange, danger red, info primary/blue, neutral grey, highlight gold. Each status has a trio — `bg/x-subtle` (50) + `text/x` (600–700) + `border/x-subtle` (200–300). Orange and gold used as text take the darker step (their 500 is only ≈ 2.5:1 on white).
- Status tags: default is subtle (tinted fill + thin border + dark text); solid fill + white text only for states that need attention now (anomaly, overdue, late), and clearly fewer than subtle tags in the same list.
- Category colors: one color per category, on icons and small headings only.
- Chart colors are their own semantic tokens (`chart/1`–`chart/6`, Light/Dark), never status or category tokens. Series take them in order 1 → 6. `chart/1` is the brand 500 step and changes with the brand; the others sit on hues away from the status colors (orange not amber, teal not green, magenta not red) so a series never reads as success/warning/danger. Chart colors go on marks only (lines, areas, bars, legend dots), never on text; axis text and grid lines use `text/secondary` and `border/divider`. Before showing a palette, and again after swapping the brand hue: every color ≥ 3:1 against the chart surface in both modes, adjacent colors distinct under colour-blind simulation (ΔE ≥ 8) and normal vision (ΔE ≥ 15).
- `chart/compare` (brand 300 step) is the one exception to the 3:1 rule: only for a comparison series (last year, target) drawn next to `chart/1`, always with a legend label, never on its own or as text.
- Photos may set the mood on key pages (home hero, check-in); text over a photo sits on a white card or a dark area.

**Style reference (Taste).** When asked to restyle app screens or raise their visual quality, read the Taste reference set in this repo's `docs/參考_Taste/` (from Leonxlnx/taste-skill, MIT; start with `app-screens.md`, then `tells.md` and `critique.md`; read it on GitHub, it isn't installed with this Skill). Use it only for information hierarchy, density, color use, type and chart presentation. Its figures describe its own sample — reference, never a threshold; flat cards, no zebra rows, icon-free KPIs and the like are judged against the screen's information needs, not applied to remove an "AI look". Where it disagrees with this file, list the conflict and let the user decide; this file applies until then. Never strip color needed for primary actions, selection, errors or warnings. Restyle one representative screen first (§1) with the same data, functions and existing components, and keep the before version for comparison; changes to approved shared components are decision items, not part of the restyle. Its scripts and landing-page run are not included and don't apply. Reference images go the same way: break each into design elements, mark where they conflict with this file or Taste, let the user choose which rules to relax, then draw; while breaking down, also ask which feature, if removed, makes the image ordinary, and what the designer deliberately left out.

**Actions and feedback.**
- An option that can't be chosen is shown disabled with its reason, not accepted then rejected by a toast.
- Destructive actions look different from neighbouring reversible ones (destructive outline in lists, solid destructive in dialogs). Deleting always confirms in a modal; popconfirms only for reversible actions.
- 〔恢復〕 on a cancelled item is the row's primary action (primary style); one recovery entry per action — no toast 〔復原〕 if the row has 〔恢復〕.
- Toast icon shows the outcome: a successful cancel or delete is Success; Warning/Error only for failure or blocking. In light mode toasts are white cards (1px border + card shadow); the type shows in the icon color only.
- Hints and warnings use the product's existing notice/banner pattern, not plain grey text. Validation uses the field's error variant with the message by the field.
- **Mobile dialogs:** confirmations stay modal; form and list dialogs become full pages. Secondary actions inside mobile list rows show the icon only.
- **Ask before drawing what the implementation decides.** Third-party components, browser-native UI (e.g. PDF viewers), breakpoints and validation timing (always enabled + validate on submit, or disabled until complete): ask PM/engineering first and stay low-fidelity until answered. Feedback the PM wireframe already defines (e.g. toasts) is not redrawn in Figma beyond one example.
- Every dialog has a way to leave without acting; show *what is acted on* (who, which record) apart from *what will happen*.
- Empty states keep the table header; "all handled" (tab icon) differs from "no results for this filter" (search icon).
- Representative screens show full content; scroll ranges are annotated for development, not cropped.

**Copy (繁中 UI).** Hints, notices, toasts, inline errors have no trailing period; join clauses with ，or ；. Spaces around route arrows: 「台中 → 桃園」. Buttons name the result (「送出申請」 over 「確認」). Never invent capabilities, timings, or fees.

## 6. Components and design system

- **Start from the Figma template, never from another client's file.** A new project duplicates the user's own template file (its cover page holds the naming contract and the list of what each project changes). Copying a previous client's file carries their remote components, domains and sample data into the new client's deliverable. The remote-component scan (library hygiene, below) must return 0. Each template release also regenerates a machine-readable component list (set, axes and values, one line per set) in this repo's `docs/`, so comparisons (§2 Existing-project intake) never read the whole library page.
- **Library contract before the first component.** Confirm with the user and record: property axis names and values (template default: base components in English — `Type`, `Size`, `State`, `Device` = `PC`/`Mobile`, booleans `Show …`; unit components in Chinese; state values `Disabled`, `Focus`; PM wording goes in the description), boolean naming, Hover/Focus policy, `spacing/0` and `rounded/none` tokens, states as variants (never an instance color override). Then hold to it:
  - Don't hide layers by hand on instances; add a BOOLEAN.
  - The second time the same block appears on a screen, make it a component; don't detach.
  - Variables, text styles and effect styles get description, code syntax and scopes when created, not before delivery.
- **Search before building:** library (notice, toast, fields, dialogs, empty states), the same flow in another role or unit, the unit's existing screens. Build new only when none fits, in the same visual language, and say why.
- **Variant vs property:** variants only for structural or visual-style differences. Text → TEXT; icon → INSTANCE_SWAP; show/hide → BOOLEAN. Never a variant per data count; per-unit variants only when columns/fields differ.
- **Naming:** no `Property 1`/`Variant4`; one axis vocabulary across the library, recorded in the project record. Write a description at creation (purpose, when to use, variant rules). Layers created by any tool get semantic names too (`Frame 123`/`Rectangle 4` are not accepted); name by role (`header`, `status-tag`, `row/actions`).
- **Tokens:** bind spacing, padding, radius, color, text style at creation; prefer semantic tokens over raw palette; report values with no token instead of hard-coding. Every variable gets explicit scopes (no ALL_SCOPES) and code syntax. Every text layer uses a text style. This applies to every write, not only components: screen frames bind the token or style too, never the raw value, and the binding is read back (`mingchang-figma-tooling` §3).
  - **Slots count too.** A SLOT node and every frame created inside a slot get their spacing, padding and radius bound like any other frame; slot content is where unbound values pile up unnoticed. Component sets and 0 values count too (`rounded/none`, `spacing/0`). The unit-end scan (§7.5) covers all of these.
  - **No matching token** → propose snapping to the nearest token; keep a raw value only when the user calls it a deliberate exception, and record the exception in the project record.
- **Sizing:** reused elements reset to the new context (buttons and hand-built Radio/Checkbox options hug, fields fill; full-screen overlay components such as lightboxes and drawers bring their own scrim, so add none); text never overflows; equivalent layers keep the same sizing mode across variants. Take spacing from a source in the same state (e.g. submit row with an error shown).
- **Lists and cards structure:** put row/card styling and field cells directly on the variant so structural edits reach every instance. Don't wrap fields in a slot: once an instance edits anything inside a slot, that slot stops receiving structural changes. Slots only where item count varies with data. Instances edit data; structure changes go to the variant.
- **Side accent bars** use an inner shadow bound to a token, not an absolute layer.
- **Icons that look too small:** change the instance's usage size, not the vector paths.
- **New mechanisms** (slots, nested properties, exposed instances): test on a throwaway component that an instance which edited its data still receives a structural change, before deciding the architecture.
- **Library hygiene in two passes, at kickoff and before handoff.** Rules pass: tokens, styles, naming, default names, descriptions, scopes, duplicates (keep the one with more instances), unused components (archive, don't delete), orphan instances. Usage pass: remote/external components and the text they carry (another client's name or domain), component sets with errors, descriptions that contradict recorded decisions, states shown by overrides instead of variants; the remote-component count must be 0. List changes for an itemized yes first (§1); `mingchang-figma-tooling` §2 for which tool scans.
- **Readiness:** say 「可開始實作，但上線前仍需驗證…」 when verification remains; separate blockers, release checks, polish.

## 7. Screen extension

1. **Baseline and difference.** Read the record and only the sources the change needs (outer layout, latest component, current content spec). PM mockup visuals and sample data don't override confirmed conventions. A new condition joins its existing scenario group. When reworking existing screens, also inventory their old defects: instance layers left hidden or swapped against the master's default, and Desktop/Mobile showing different data for the same record. When the current screen, the source and the conventions disagree and no confirmed rule decides, list it as a question for the user instead of picking one (the current screen is not automatically right).
2. **Verify content before multiplying.** Fix consequential inconsistencies first; keep unresolved policies open rather than inventing them.
3. **Update masters and variants.** Reuse before building; before regrouping or remapping, capture instances' displayed content and compare after (§1) — unchanged node IDs don't prove content survived. Before a structural rewrite, inventory each target and skip what the user already changed. Before duplicating a row as a template, confirm it isn't a special case.
4. **Sync affected screens** with each screen's own data; counts, units, summaries, totals together. When carrying over the user's own edits, diff the full layer tree incl. instance overrides and list differences first.
   - **Copy sections** (dark-mode copies, RWD comparison boards) are listed in the record with who regenerates them. After changing a master or a screen, the delivery note names which copies are now stale; copies are regenerated, never patched one by one.
5. **QA:** labels and units mean the same; statuses and summaries coherent; role-specific info survives Desktop/Mobile; conditional info appears wherever it applies; instances render the expected content; sample data agrees across units. Every unit ends with one read-only scan of its sections (slots included, nested instances excluded): unbound values (0 values and component sets included), default layer names, layers hidden by hand on instances, detached frames that should be instances — fixed in one pass before the unit is called done, not before delivery. Text comparison misses layout breakage — also screenshot representative instances after structural changes. Don't shrink text to fit. On library pages, check overlaps after adding variants or resizing a component: a component set that grows inside an absolutely positioned section can cover siblings in that section and in adjacent sections. Writes are verified at the level `mingchang-figma-tooling` §3 sets (`design_diff` included), in the same conversation as the write, before the batch is called done.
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
  5. 本檔案特有的操作備忘 — general Plugin API and tool lessons go to `mingchang-figma-tooling` (§1 Learn at the end of a phase), not into the record.
- `docs/索引.md` — component index (用途｜節點｜重點), variables, unit status (section, representative screen IDs, scenarios, sample data); read on demand. Unit details also live in the repo so Codex and reviewers can read them.
- `DECISIONS.md` — one line per decision with scope and date; newest first within each category; superseded lines move to a 「歷史」 section at the end. It overrides other documents when they conflict.

QA reports follow 結論 → 總表 → 各節 → 待辦 with a coverage line at the top; at closing, open items move to the handoff doc and the report is marked 封存.

## 9. Figma Plugin API pitfalls → `mingchang-figma-tooling` §4

Moved to the companion skill in v3.0.0. Read it before scripts that edit components, instances, slots or many nodes.

## 10. Tool routing → `mingchang-figma-tooling` §1–§3

Moved to the companion skill in v3.0.0: connect check (§1), Figwright vs use_figma routing and reading cost (§2), verification levels and `design_diff` (§3). Read it before the first Figma read or write of a session.

## 11. Delegating execution to Codex

The user also runs Codex CLI (ChatGPT plan) with Figwright on the same Mac. Claude plans and verifies; Codex executes. Delegate only where it pays off.

- **Route per task and state the route in the inventory list** (直接做／交給 Codex／拆分), for the user to confirm. Do it directly when there are judgment questions, new scenarios or layout changes, or the spec would need many conditions. Delegate when the rule is settled and one change repeats across many nodes (≈10+), or the user wants it to run while away. Mixed → split: Claude keeps the judgment parts, Codex gets the mechanical batch. Claude can't see the user's remaining usage; when the user says usage is tight, lean toward Codex. A small, judgment-heavy unit is faster done directly: the spec, relays and fix rounds cost more than execution saves.
- **Contract** (the project's git repo, from the template — §8): `AGENTS.md` (role, reading order, rules), `docs/` and `DECISIONS.md` (the canonical record), `tasks/<task>/TASK_SPEC.md`, `EXEC_LOG.md`. Codex reads this Skill and `mingchang-figma-tooling` from the GitHub canonical files and logs the versions it read; the project repo keeps no copy or excerpt. Claude alone maintains AGENTS, docs and specs; Codex writes only EXEC_LOG. Claude puts the next instruction in `NEXT_PROMPT.md` (emptied when nothing is pending) and the user double-clicks a `.command` launcher instead of typing. Codex can't see Claude Projects, memory or past chats. Tools named in TASK_SPEC override AGENTS defaults; every spec says so explicitly, so the executor doesn't fall back to the AGENTS default tool.
- **Spec:** per item give the fields §1 Model split lists (node ID, how to get it, current state, target, how to read it back), plus the basis and an out-of-scope list. Every TASK_SPEC also fills: tools for this task (overriding AGENTS), the trial item run before the batch, the tool used for verification, a parameter cheat-sheet for those tools, and the decision and unit-detail excerpts the task depends on (Codex can't read the Claude Project). Desktop and Mobile in separate columns — titles, backgrounds and token choices often differ. Name a reference screen for new layouts. Split into stages and stop after the representative change.
- **Codex as reviewer** (§4 QA flow step 2): read-only, given the report plus the decision and unit-detail excerpts; writes `REVIEW_<批>.md` only.
- **Judgment calls are reported, not absorbed.** When a spec value conflicts with a rule or the reference, Codex follows §1 「When the spec, the current state and the rules disagree」 like any executor.
- **Verify independently:** screenshot the changed screens next to the reference, re-read bindings of new layers with the other tool (§4 QA flow step 6; `mingchang-figma-tooling` §2: Figwright binding needs outside proof), check nothing outside scope and no docs changed; don't accept EXEC_LOG at face value. Write results under the spec's 驗收紀錄; each fix round gets numbered items. Small fixes found during verification that a few use_figma script calls can complete: Claude fixes them directly and logs them in 驗收紀錄 instead of opening another Codex round.