# Changelog

## mingchang-uiux-workflow v2.3.5 — 2026-10-29
- §1 Verify premises：Opus 為執行清單新建或修改的元件／變體，交出清單前先在一個畫面實例上讀回確認（§9），避免執行者因未驗證的變體停下。
- §6 Tokens：SLOT 本身與 SLOT 內新建的 frame 一樣要綁間距、內距、圓角變數；單元做完用唯讀腳本掃一次未綁值（含 SLOT、排除巢狀實例）並一次修正。沒有對應 token 時建議改成最接近的值，只有使用者說是刻意例外才保留原值，並記進專案紀錄。
- §7 QA：複製畫面當底稿前與 QA 時，確認固定外框（手機 Nav bar、桌機 header、側欄）是元件庫實例，不是脫離或自製的 frame；靠實例覆寫上色的畫布標籤比照其他單元的配色。
- §9 新增「Read back what you just set」：複製變體會遺失文字與圖示的屬性綁定、INSTANCE_SWAP 換圖示會遺失顏色覆寫、`setProperties` 一次設多個布林可能漏設；之後都要在畫面實例讀回「顯示內容＝屬性值、圖示顏色＝變體」再交出或回報完成。
- §9 其他：SLOT 子層索引用 `findIndex`（`indexOf` 可能回 −1）；元件組有錯誤時改由變體名稱解析軸值；改 `textAutoResize` 前先載字型；唯讀腳本不呼叫 `create*`；重排多列畫面時位移一次從原始位置算完。
- 背景：2026-10-28～29 欣晨快遞加班簽核／加班彙總單元——統計卡複製變體漏綁屬性導致 Sonnet 停下；加班簽核手機自製 App Bar 被複製到 18 張畫面；SLOT 內 1,891 處間距未綁；換圖示後選中卡圖示變灰；一張卡片「金額超標」漏設後被複製到 3 張畫面。

## mingchang-uiux-workflow v2.3.4 — 2026-10-28（claude.ai 已使用，本次一併同步進 repo）
- §1 Model split 新增三條子規則：
  - Route by work type：用底稿重組的新情境畫面由 Opus 直接做；Sonnet、Codex 接已核准代表畫面的延伸與規則已定的批次；同一項因缺前提停下兩次就由 Opus 直接完成。
  - Verify premises before handing off：寫清單前 Opus 先讀過所依賴的底稿節點（結構、範例資料、實際圖層名、是否巢狀實例），只寫確認過的前提；用節點 ID 不用名稱；寫明複本可做哪些結構修改。
  - Fixed parameters：fileKey、page、section 放在可複製的程式碼區塊，執行者複製、不重打。
- 背景：2026-10-28 加班簽核階段 2 兩次停下，原因是清單沒先讀底稿。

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
