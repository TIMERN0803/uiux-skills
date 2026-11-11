---
name: mingchang-delegation
description: 專案開案、派工與交付 QA：開新專案（建交接 repo、開案檢查、交接文件）、把 Figma 工作拆給子代理或 Codex（執行清單、TASK_SPEC）、決定 lead 與分工、跑交付前 QA 或驗收 Codex 的執行結果時使用。設計判斷與審查規則照 mingchang-uiux-workflow，Figma 讀寫做法照 mingchang-figma-tooling。
metadata:
  version: "1.1.0"
---

# Mingchang Delegation — v1.1.0

How the user's UI/UX work is split, handed off and verified across conversations, subagents and Codex. Moved out of `mingchang-uiux-workflow` v3.1.0 (§1 Where the work runs, One lead per phase, Model split; §4 QA flow; §8; §11) in its v4.0.0. That file's rules apply here unchanged — evidence and priority (its §4), the disagreement rule (its §1 「When the spec, the current state and the rules disagree」), the library contract (its §6) — and `mingchang-figma-tooling` holds the Figma mechanics. Below, a bare §n points inside this file; 「main §n」 points to `mingchang-uiux-workflow`.

**Canonical copy:** GitHub `TIMERN0803/mingchang-uiux-workflow` (`skills/mingchang-delegation/SKILL.md`). claude.ai is saved from it; the version appears in `metadata.version`, this title, CHANGELOG and the git tag, all four the same. Project repos hold no copy or excerpt.

## 1. Splitting the work

- **Where the work runs.** Design discussion and representative screens: Claude app. Execution lists and QA: Claude Code, with subagents for checking and execution so the user doesn't relay prompts between threads; independent sections can run in parallel. Second review still goes to a different model family (§2 QA flow), never a same-family subagent.
- **One lead per phase.** One conversation is the lead for each phase; only it writes decisions, reports, rule docs and the record. Other conversations and subagents write only their own files (REVIEW, EXEC_LOG) or hand conclusions to the lead. Parallel executors split by Section and each list names the Sections not to touch. Changing lead: the old lead commits, pushes and writes one handover line; the new lead pulls first. Two conversations got different answers from the user → the lead stops and asks.
- **Model split.** Opus (or Fable) plans and verifies: reads the current state, makes the judgment calls, and writes what to execute as an execution list in the project repo (`tasks/<任務>/執行清單_<執行者>.md`); it also writes Codex's TASK_SPEC, and verifies after execution (§2 QA flow step 6). Sonnet (a subagent, or a new conversation) only follows the execution list, never continuing the planning thread. Each list item gives node ID, how to get the node, current value, target value, and how to read it back; anything that needs the user's answer first is marked 「沒回覆就不做」; if the current state doesn't match the list, that item goes back to Opus under main §1 「When the spec, the current state and the rules disagree」. Codex takes only settled-rule, high-volume batches (§4).
  - **Route by work type.** New-scenario screens built by restructuring a base (adding rows, hiding blocks, adding a card, new data) → Opus does them directly. Sonnet and Codex take extensions of an approved representative screen and settled-rule batches. If a delegated item stops twice for missing premises, Opus finishes it directly instead of another relay.
  - **Verify premises before handing off.** Before writing the list, Opus reads every base node it relies on — structure, sample data, real layer names, whether an instance is nested — and writes only premises it checked. Point to node IDs, not names (unnamed frames can't be found by name). State explicitly which structural edits the copy may take (duplicate a row, hide a block, switch a top-level instance's state). Components or variants Opus created or changed for the list are checked on one screen instance first (`mingchang-figma-tooling` §4 read-back). Every item also states:
    - **How to get the node.** Say how to reach each node — children of hidden layers inside instances can't be fetched by ID (`mingchang-figma-tooling` §4 Finding nodes).
    - **Counting scope** for any number: which pages and sections, whether Archive and copy sections count. For record counts shown on screens, which count is meant (total, loaded, shown as sample, valid, per group; cancelled included or not); a count label is not always the visible row count.
    - **Dependencies.** Whether the source screen is approved — a trial edit still awaiting the user is never a copy source for other screens. Which items wait on an open decision (「沒回覆就不做」). Which main components or variables the item touches that another list also touches: Sections sharing a master are not independent, so the shared master gets one owner and the other list leaves it alone. When a base changes after dispatch, which items must be re-checked.
    - **Append or replace** for any text field (descriptions, notes); for replace, quote the old text and say which information must survive.
    - Before handing over, run one read-only script that checks every item's premises (node exists, current value matches); hand over only when all pass.
  - **Decision table → list, 0 missing.** The decision table has 負責人／清單編號 columns. After splitting into lists, the lead checks each adopted row maps to a list item; dispatch only at 0 missing.
  - **Fixed parameters** (fileKey, page, section) go in a copy-paste code block; executors copy them, never retype.

## 2. QA flow

**Design review** (during design — not a QA step and not the second review below). Two read-only reviewers with a clean context, run as Claude Code subagents (definitions in the template repo's `.claude/agents/`):
- **Who:** `ux-reviewer` every time; `devils-advocate` only when the unit touches accounts, permissions, money, personal data or multi-user editing, or at the requirements review. In two projects UX found most accepted issues; the devil's advocate's unique finds were security, permission and edge-case issues.
- **When:** after requirements are confirmed (requirements and unit details only), and after the representative screens, before extending (with screenshots). Optional once more after extension.
- **Brief:** the same brief to both — files and task only, never the discussion or the lead's view. Reviewers can't open Figma: the lead saves the screens as screenshots first, and the brief requires reading every one and reporting how many were read; a partial read is noted in the merge.
- **Output in two parts:** a main table of P0–P2, at most 15 items; P3 and speculative business questions go to an appendix for the PM, not into the decision table.
- **Merge:** the lead merges into `tasks/<單元>/設計評審_<日期>.md`, spot-checks claims against Figma before listing them (reviewers misread screenshots), and asks the user to decide (main §1); adopted items go to `DECISIONS.md`.
- Same-family reviewers are acceptable here because this challenges the design before it is settled; pre-delivery QA still takes its second review from a different family (§1 Where the work runs).

**QA flow** (pre-delivery checks; each step uses a different checker from the one before):
1. **Script check:** read-only scripts, one per Section, returning counts and node IDs (`mingchang-figma-tooling` §2).
2. **Second review by a different model family** (Codex read-only, or a model not below the checker's level), given the relevant decision and unit-detail excerpts; saved as `REVIEW_<批>.md`, never edited into the report.
3. **Lead spot-check with a different tool:** every A/B finding and every "missing / not found" claim.
4. **Only then ask the user to decide** (multiple choice, main §1).
5. **Fix.**
6. **Verify with a different tool than the writer used** — the lead's own fixes included.
Log start/end time and tool-call counts per batch.

## 3. Project record (new project)

**The project's git repo is the only canonical record**, created from the template repo `TIMERN0803/codex-handoff-template` (if the template is unavailable, say so and ask before copying another project's repo). The Claude Project holds just one pointer file (`開工必讀_repo位置.md`: repo location and how to start). Memory keeps pointers only (repo, Figma key, current phase), never rules. Execution lists, QA scopes, reports and reviews live in `tasks/`; Claude Docs is only for human-facing summaries.

**Kickoff:** create the repo from the template, run its first-setup script, fill the status card, and tick every item of `docs/開案檢查清單.md` before building the first component (sources and priority, term table, breakpoints, mobile dialogs and validation timing, implementation-dependent blocks, copy sections, Figma from the template, library contract, token completeness, remote-component scan = 0, roles and single lead, connect check, QA rhythm, usage budget).

Three documents, user's language, facts only:
- `docs/交接.md` — rules and current state, target ≤ 25k characters. Opens with a status card of ≤ 15 lines: 更新、階段與 lead、進度、下一步、待決定數、Skill 版本、Figma 頁面、工具狀態、repo 最後 push、閱讀順序. Body:
  1. 專案與來源（產品、角色、Figma file／頁面 ID、需求來源）＋判斷優先序＋用語表
  2. 本專案的工作方式差異（只寫和本檔不同或專案特有的）
  3. 已確認的設計規則（尺寸、色彩語意、特有樣式）
  4. 待確認（待 PM 以 comment 註記／待使用者）
  5. 本檔案特有的操作備忘 — general Plugin API and tool lessons go to `mingchang-figma-tooling` (main §1 Learn at the end of a phase), not into the record.
- `docs/索引.md` — component index (用途｜節點｜重點), variables, unit status (section, representative screen IDs, scenarios, sample data); read on demand. Unit details also live in the repo so Codex and reviewers can read them.
- `DECISIONS.md` — one line per decision with scope and date; newest first within each category; superseded lines move to a 「歷史」 section at the end. It overrides other documents when they conflict.

QA reports follow 結論 → 總表 → 各節 → 待辦 with a coverage line at the top; at closing, open items move to the handoff doc and the report is marked 封存.

## 4. Delegating execution to Codex

The user also runs Codex CLI (ChatGPT plan) with Figwright on the same Mac. Claude plans and verifies; Codex executes. Delegate only where it pays off.

- **Route per task and state the route in the inventory list** (直接做／交給 Codex／拆分), for the user to confirm. Do it directly when there are judgment questions, new scenarios or layout changes, or the spec would need many conditions. Delegate when the rule is settled and one change repeats across many nodes (≈10+), or the user wants it to run while away. Mixed → split: Claude keeps the judgment parts, Codex gets the mechanical batch. Claude can't see the user's remaining usage; when the user says usage is tight, lean toward Codex. A small, judgment-heavy unit is faster done directly: the spec, relays and fix rounds cost more than execution saves.
- **Contract** (the project's git repo, from the template — §3): `AGENTS.md` (role, reading order, rules), `docs/` and `DECISIONS.md` (the canonical record), `tasks/<task>/TASK_SPEC.md`, `EXEC_LOG.md`. Codex reads `mingchang-uiux-workflow` and `mingchang-figma-tooling` from the GitHub canonical files and logs the versions it read; the project repo keeps no copy or excerpt. Claude alone maintains AGENTS, docs and specs; Codex writes only EXEC_LOG. Claude puts the next instruction in `NEXT_PROMPT.md` (emptied when nothing is pending) and the user double-clicks a `.command` launcher instead of typing. Codex can't see Claude Projects, memory or past chats. Tools named in TASK_SPEC override AGENTS defaults; every spec says so explicitly, so the executor doesn't fall back to the AGENTS default tool.
- **Spec:** per item give the fields §1 Model split lists (node ID, how to get it, current state, target, how to read it back), plus the basis and an out-of-scope list. Every TASK_SPEC also fills: tools for this task (overriding AGENTS), the trial item run before the batch, the tool used for verification, a parameter cheat-sheet for those tools, and the decision and unit-detail excerpts the task depends on (Codex can't read the Claude Project). Desktop and Mobile in separate columns — titles, backgrounds and token choices often differ. Name a reference screen for new layouts. Split into stages and stop after the representative change.
- **Codex as reviewer** (§2 QA flow step 2): read-only, given the report plus the decision and unit-detail excerpts; writes `REVIEW_<批>.md` only.
- **Judgment calls are reported, not absorbed.** When a spec value conflicts with a rule or the reference, Codex follows main §1 「When the spec, the current state and the rules disagree」 like any executor.
- **Verify independently:** screenshot the changed screens next to the reference, re-read bindings of new layers with the other tool (§2 QA flow step 6; `mingchang-figma-tooling` §2: Figwright binding needs outside proof), check nothing outside scope and no docs changed; don't accept EXEC_LOG at face value. Write results under the spec's 驗收紀錄; each fix round gets numbered items. Small fixes found during verification that a few use_figma script calls can complete: Claude fixes them directly and logs them in 驗收紀錄 instead of opening another Codex round.
