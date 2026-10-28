# Changelog

## mingchang-uiux-workflow v2.3.4 — 2026-10-28
- §1 Model split 加三條：
  - 依工作類型分流：需要從底稿改結構的新情境畫面，由 Opus 直接做；Sonnet／Codex 只接「已核可代表畫面的延伸」和「規則已定的批次」。委派項目因前提不足停下兩次，就由 Opus 直接完成，不再轉手。
  - 交出前先驗證前提：寫清單前讀過每個要用的底稿節點（結構、範例資料、實際圖層名稱、是否為巢狀實例），只寫驗證過的前提；用節點 ID 指定，不用圖層名稱；明寫複本允許的結構調整。
  - 固定參數（fileKey、page、section）放可複製的程式碼區塊，執行者不手打。
- 背景：2026-10-28 加班簽核 05–07 交給 Sonnet，11 張畫面來回 4 輪；3 輪因清單前提和底稿不符而停下（規劃端沒讀底稿），2 次 fileKey 手打錯誤被拒。

## mingchang-uiux-workflow v2.3.3 — 2026-10-28
- §1 協作預設：新增「模型分工」——Opus（或 Fable）負責企劃與驗收，執行清單存進 Project（`claude/執行清單_<日期>.md`），Codex 的 TASK_SPEC 也由它寫，執行後用與執行者不同的工具驗收；Sonnet 在 Project 開新對話只照清單執行；清單逐條寫節點 ID、目前值、目標值、讀回方式，需使用者先回答的事標「沒回覆就不做」，現況與清單不符就停下交回 Opus；Codex 只接規則已定、數量大的批次。
- §1 One unit per conversation：一串對話處理一個主題；主題結束或對話太長時，給使用者可直接貼到新對話的 prompt。
- §11 Contract：TASK_SPEC 指定的工具優先於 AGENTS 的預設工具，規格須寫明。
- §11 Verify independently：驗收時發現、用 use_figma 腳本幾次呼叫就能完成的小修正，Claude 直接修並記在驗收紀錄，不再開一輪交給 Codex。
- 背景：2026-10-28 試行模型分工後確認；同日 Codex 照 AGENTS 預設改用官方 use_figma、沒照 TASK_SPEC 用 Figwright，結果用完額度。

## mingchang-uiux-workflow v2.3.2 — 2026-10-28
- §10 工具分流：token／style 綁定移出 Figwright `batch`；大量寫入（綁變數、批次改屬性）改用 use_figma，一個分區一支腳本、迴圈寫在腳本內，先試做一項並讀回再跑整批。
- §10：Figwright 綁變數曾回報成功、用 Figwright 讀回也顯示已綁，但實際未寫入檔案（同輪改名正常；原因未查明）。批次前須用 use_figma 或使用者在 Figma 目視確認一項有綁上，否則改用 use_figma。
- §11 交給 Codex：驗收須用與 Codex 寫入時不同的工具重讀；不接受只憑 Figwright 讀回的完成回報。
- 背景：2026-10-28 專案實際經驗——逐元件呼叫 use_figma 用完 Figma MCP 額度，改為分區腳本後只需數次呼叫；綁定未生效是 Claude 用不同工具獨立驗收才發現。

## mingchang-uiux-workflow v2.3.1 — 2026-10-27
- §6 命名：所有工具建立的圖層都要語意化命名，不接受 `Frame 123`／`Rectangle 4`。
- §6 Tokens：明示綁 token／style 的規則適用於所有寫入（含 Figwright `batch`、use_figma 對一般畫面的修改），寫入後重讀確認綁定。
- 背景：停用 claude2figma 外掛（figma-preflight／style-binding／component-rules／reference-interpreter）後，把其中仍有價值且本檔未涵蓋的兩點併入；其餘規則 §6 原本已有。

## ui-spec-reviewer v1.0.0 — 2026-10-26
- 新增獨立審查員 skill：比對 PM Spec、Wireframe 與 UI，只找差異不改稿，輸出差異表（決定欄留空）與三選一結論。
- 狀態與優先級沿用 mingchang-uiux-workflow §4（✅ ❌ 🔎、P0–P3）。
- 需求項目編號用 S01、S02…，與交接 repo 驗收紀錄的 R1、R2… 分開。

## mingchang-uiux-workflow v2.3.0 — 2026-10-26 同步進 repo
- 以 claude.ai 與各交接 repo 使用中的 v2.3.0 取代 repo 的 v1.6.0；內文逐字一致，只補上 `metadata.version`。
- 結構改為單一檔案，只保留明彰的習慣與實務規則；移除 `references/` 與 `tools/build_single_file.py`（舊內容保留在 git 歷史）。
- v1.7.0–v2.3.0 在 claude.ai 與專案協作中迭代，未逐版記錄；主要新增可見於本版：協作預設（§1）、預設慣例（§5）、元件與 DS（§6）、Plugin API 陷阱（§9）、Figwright／use_figma 工具分流（§10）、委派 Codex 執行與獨立驗收（§11）。

## v1.6.0 — 2026-10-12
- 以 v1.5.2 為基礎整理，規則不變，精簡結構（主檔 1,142 → 135 行）。
- 觸發判斷濃縮為單一「範圍確認」；模式、狀態、優先級、輸出格式各只定義一次。
- 「延伸既有畫面」獨立為 `references/screen-extension.md`。
- 新增 skill 分工表、回覆語言規則；description 改為中文精簡版。
- 版本號改為標示於 metadata、內文標題、CHANGELOG 與 git tag。
- 新增 `tools/build_single_file.py`，產生 claude.ai 用的單檔版。

## v1.3
- repo 初始版本（從 v1.3 套件匯入）。v1.4–v1.5.2 為本機迭代，未個別納入此 repo。
