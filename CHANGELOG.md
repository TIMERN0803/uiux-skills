# Changelog

## uiux-workflow v5.2.0＋delegation v2.1.1 — 2026-12-25
- 來源：用影片〈新一代 Skills 的 4 個設計原則〉（Brian 的產品設計手帳，2026-12-09）對照 5 個 skill，Claude 與 Codex（gpt-6.3-astra，唯讀）各自獨立審查，使用者同意後修改。拆成多個檔案的建議這次不採用。
- uiux-workflow：
  - §2 完整、流程分析、Break Test 與 §6 元件需求各補「完成條件」。
  - §2 新增「完成與停下要分開」：沒達到條件就寫出缺哪幾項；等使用者決定不說成完成，不受影響的部分先做完。
  - §1 先報 Skill 版本：和狀態卡的版本不同時，從「停下等決定」改成說明差異後繼續；差異會改變這次做法或推翻已確認的決定時才先問。
  - **description 改寫**：縮窄成設計判斷，逐項比對 Spec 指向 ui-spec-reviewer，派工與交付前驗收指向 delegation。
- delegation：
  - §2 再驗：原本「新發現另列下一批」和 §4「必修擋交付」有歧義。改成新問題照 §4 分級：必修仍擋交付並在這一批修完再驗，應修由使用者決定，建議另列下一批。
  - description 不變。

## uiux-workflow v5.1.1＋ui-spec-reviewer v2.0.1 — 2026-12-14
- 來源：5 個 skill 通盤測試（虛構情境）。只要求比對 spec 時，會串讀 ui-spec-reviewer → uiux-workflow → delegation，約 60–65% 用不到；「只審查卻讀 delegation」第 2 次出現。收尾規則照字面可要求多份重疊內容（開場指令＝handoff-note 的「下一步」）。修正稿經 Antigravity 獨立審查後調整。
- uiux-workflow：
  - 「搭配的 skill」：依產出決定要不要讀 delegation（開新專案、寫 TASK、派工、寫 REVIEW 檔、跑元件 PR 或 prototype 驗收清單時讀；只比對 spec、UX 審查、元件對照或報版本時不讀；分不出先問）。已讀過的 skill 內容還在對話裡就不重讀。
  - §1 先報 Skill 版本：只報本對話實際讀過的 skill，不為了報版本另讀。
  - §1 一個對話一個單元：收尾用 handoff-note 產一份交接（它的「下一步」就是開場指令）；有使用者修正或重工時在待辦加一行「[P3] 候選教訓」；收尾或換對話不等於單元或階段結束。
- ui-spec-reviewer：把原本指向 uiux-workflow §0、§4 的兩處（證據與狀態、「不存在」要兩種查法）寫進本檔；明寫不必另讀 uiux-workflow 或 delegation，寫 TASK 或驗收實作時才照 delegation。
- description 不變。

## ui-spec-reviewer v2.0.0＋handoff-note v2.0.0 — 2026-12-14
- **重大改版**，配合新工作模式（AI＋公司 Storybook 元件做 prototype、很少用 Figma；Antigravity 實作、Claude 審查、使用者用決策卡決定），與 uiux-workflow v5.1.0、delegation v2.1.0 一致。
- ui-spec-reviewer：
  - 比對對象從「Figma UI」改成 prototype（原始碼優先，其次打包 HTML）；wireframe 或其他設計稿改成任何形式的選填輸入。
  - 新增「與其他 skill 的分工」表：本 skill 是 prototype 對 Spec 的差異表（S 編號）；設計端製作照公司 `/proto-build`、定稿後給 RD 的交付清單照公司 `/proto-handoff`、TASK 驗收照 `delegation` §4。已有交付清單時可當輸入，S 號不和公司編號混用。
  - 讀取步驟改成先讀原始碼、再實際操作看隱藏內容；截圖證明不了隱藏內容。
  - 步驟 5「Design System 合規」（Text Style、detach instance 等 Figma 項目）改成「元件合規」：只用公司元件與 token、不用 CSS 模擬、缺口照公司缺口清單；依據公司元件規格與 `/proto-build`。
  - 拿掉舊 skill 名稱（`mingchang-uiux-workflow`、`mingchang-figma-tooling`、`mingchang-delegation`）、Codex、交接 repo 與 R 號；「明彰」改「使用者」；P0 的「金融資訊」改一般說法；待確認問題的回答者加 PL／SA／RD；禁止事項加「公司資料不出公司」。
  - description 改寫（prototype、Jira 需求、和 `/proto-handoff` 的區別）。
- handoff-note（首次進 repo；之前只存在 claude.ai，v1.0.0）：
  - 情境改成流程分析、prototype、元件需求、派工或審查的對話交接；明寫給 RD 的交付清單照公司 `/proto-handoff`、專案狀態卡照 `delegation` §3，本 skill 不取代。
  - 「工具與環境狀態」的 Figwright／Figma／Codex 改成 repo／分支／PR、prototype 位置、派工（TASK 與 Antigravity 進度）、skill 版本。
  - **拿掉 Notion 工作台同步**（使用者 2026-12-14 決策卡選擇「整段拿掉」）；只輸出文字，不建卡片。
  - 新增：公司專案的交接文字不寫進個人雲端；「明彰」改「使用者」；保留既有編號（審查 S 號、公司清單編號、TASK 修正項目）。
  - description 改寫（拿掉 Notion、加上和 `/proto-handoff` 的區別）。

## uiux-workflow v5.1.0＋delegation v2.1.0 — 2026-12-14
- 來源：使用者本機的公司 design system repo 實際有 8 個公司 skill（先前只讀過 PRD 描述的 6 個）。其中設計端做 prototype 的是 `/proto-build`、交付清單是 `/proto-handoff`；`/proto-to-page` 是 RD 把 prototype 做成產品頁面、`/proto-to-storybook` 是 DS 團隊做 Example。本檔只寫指向，不抄公司內容。
- uiux-workflow：
  - 開頭「用語」：v5.0.1 寫的「產品端拼頁面、照 `/proto-to-page`」改成「設計端做討論用的可操作畫面、照 `/proto-build`，定稿交付清單照 `/proto-handoff`」，並說明另外兩個是 RD／DS 團隊的情境。
  - §0 公司 skill 例子改成 `/proto-build`、`/proto-handoff`、`/ds-add-component`。
  - §2 對照既有元件庫：先讀公司 prototype 製作規範與元件規格文件（位置以公司 skill 為準）再對照 Storybook；在公司做 prototype 時缺口照公司 skill 的缺口清單記錄（用既有元件組出來的也照它記），三層只用來標示類別。
  - §7 QA：設計端 prototype 另照 `/proto-build` 的 Definition of Done。
  - §9：TASK 產出預設改成設計端 prototype（照 `/proto-build`）。
- delegation：
  - 用語補「預設情境同 uiux-workflow」；§0 公司 skill 例子同上。
  - §2 元件 PR 驗收：照 `/ds-add-component` 的流程逐步核對接線、story、元件規格條目與驗證 gate，以該 skill 為準。
  - §2 Prototype 驗收：改成照 `/proto-build` 的 Definition of Done 核對、缺口照公司清單、交付清單照 `/proto-handoff`；RD 與 DS 團隊 skill 的 gate 不拿來驗設計端 prototype。
- description 不變。

## uiux-workflow v5.0.1 — 2026-12-14
- 開頭「用語」的 prototype 補一句：預設情境是「產品端拼頁面」（用已安裝的既有元件呈現畫面展示），不是重現成 Storybook Example；照公司對應的 skill（例如 `/proto-to-page`）與它的規範，使用者另外說明才改。
- §9 補一句：TASK 的產出路徑預設是產品端拼頁面，不用再問。
- 來源：用公司 Storybook 實測 v5.0.0 時，派工題要使用者先選產出路徑；使用者 2026-12-14 說明原意是產品端拼頁面，並同意寫進 skill。claude.ai 已於 2026-12-14 存檔。

## 2026-12-14 改名：拿掉個人名字前綴（repo 改名 uiux-skills）
- skill 名稱：`mingchang-uiux-workflow` → `uiux-workflow`、`mingchang-delegation` → `delegation`、`mingchang-legacy-research` → `legacy-research`；資料夾同步改名。使用者 2026-12-14 決定「把名字拿掉就好」。
- `mingchang-figma-tooling` v1.1.0 停用：移到 `archive/mingchang-figma-tooling/` 原樣封存，不改名、不再更新；claude.ai 卡片刪除（使用者 2026-12-14 決策卡選擇）。
- repo `TIMERN0803/mingchang-uiux-workflow` → `TIMERN0803/uiux-skills`（使用者 2026-12-14 決策卡選擇，合併後由使用者在 Settings 改名）。各 skill 的正本位置改寫新名稱。
- README 改寫：版本表、改名說明、claude.ai 更新方式；移除 Codex 安裝說明（不再使用 Codex）。舊版 CHANGELOG／VALIDATION 條目與 `docs/` 裡的舊名稱不改。

## uiux-workflow v5.0.0 — 2026-12-14
- **重大改版**，配合新工作模式（AI＋公司 Storybook 元件做 prototype、很少用 Figma；Antigravity 實作、Claude 審查、使用者用決策卡決定），與 `delegation` v2.0.0 一致：
  - 全文改繁中；name 改 `uiux-workflow`，標題改「UI/UX 工作流」。
  - §0 新增：公司規範優先、不杜撰、公司資料不出公司（同 delegation §0）。開頭新增用語（prototype、元件規格、實作者、審查者）。
  - 拿掉 Figma 專屬內容：§1 Figma 留言、📦 Archive 頁、Figma Mirror；§4 「Visible」與覆寫判斷；§6 Figma 公版起手、元件庫契約、slot、側邊色條、圖示尺寸、元件庫衛生兩輪；§7.5 掃描未綁定值與固定框架檢查；§9 Plugin API、§10 工具分流（指向 figma-tooling 的部分全刪）。
  - §1 改寫成 Storybook 情境：共用元件從源頭改（走元件需求）、改 prop 預設值會擴散、批次修改共用元件／token／story 要逐項同意、給 PM／工程的備註放公司習慣的位置、舊版照紀錄留存。
  - §2 新增「流程分析」「既有系統改版（指向 legacy-research）」「對照既有元件庫（缺少分三層）」；原 Existing-project intake（Figma 版）移除；Break Test 可以在可執行的 prototype／Storybook 實測，實測確認才標 ❌。
  - §4 「不存在」兩種方法改成元件規格＋程式碼、Storybook＋程式碼；補「Storybook 有 story 不代表產品裡的用法正確」。
  - §5 預設慣例：行為與文案慣例（Desktop／Mobile、表格、清單與卡片、操作與回饋、文案）併回 SKILL.md；視覺數值照公司 token 與元件規格；`references/design-conventions.md` 移到 `archive/`。Taste 參考的用法移除。
  - §6 改成「元件規格是唯一來源、先找再做、缺的寫成元件需求（欄位）、變體 vs props、token、狀態要齊」。
  - §7 畫面延伸改成 prototype 版本；QA 加「只用公司元件與 token、console 0 error、鍵盤與焦點」。
  - §8 指向 `delegation` §3；原 §11「Delegating execution to Codex」改成 §9「派工給 Antigravity、Claude 審查」指向 `delegation` §4。原 §9、§10 刪除，編號重排。
  - description 改寫：加入流程分析、prototype（AI＋Storybook）、元件需求。
- 測試：尚未做有／無 skill 對照與觸發測試。

## delegation v2.0.1 — 2026-12-14
- 改名（原 `mingchang-delegation`），標題改「派工與交付 QA」；內文的 `mingchang-uiux-workflow` 改 `uiux-workflow`，引用主 Skill §1 的段名改成繁中「規格、現況與規則不一致時」，§6 改稱「元件與設計系統」；正本位置改 `TIMERN0803/uiux-skills`。規則不變。

## legacy-research v0.1.3 — 2026-12-14
- 改名（原 `mingchang-legacy-research`），內文不變。

## mingchang-legacy-research v0.1.2 — 2026-12-11
- 新 skill，同步 claude.ai 上已存的 v0.1.2（內文逐字照 claude.ai 版本，只補 `metadata.version`）。v0.1.0、v0.1.1 只存在 claude.ai，沒有進 repo。
- 內容：研究既有系統，As-Is 與 To-Be 分開記錄；來源標記 M 手冊、U 實機、O 待釐清、H 推測或候選，公司 AI 與同事的回答寫來源＋日期；只放方法，公司資料不進本 skill 或個人 repo。
- 測試（虛構盤點系統，有／無 skill 各 3 題）效果明顯；自動觸發尚未測。

## mingchang-delegation v2.0.0 — 2026-12-11
- 同步 claude.ai 上已存的 v2.0.0（內文逐字照 claude.ai 版本，只補 `metadata.version`）。
- **重大改版**：全文改繁中；拿掉 Figma 與 Codex 的派工內容，改成「寫 TASK 規格 → Antigravity（或其他 AI）實作 → Claude 審查 → 使用者用決策卡決定 → 記錄 → 驗收」；新增元件 PR 與 prototype（AI＋公司 Storybook 元件產出的 HTML 等，不是 Figma prototype）的驗收清單；在公司 repo 工作時公司 skill 與規範優先；公司專案紀錄放公司允許的位置，不從個人 template 建 repo。
- §1～§4 編號保留，主 Skill 的指向仍對得上（§4 改為 Antigravity）。主 Skill §11 標題仍寫 Codex，另一個 PR 處理。
- description 改寫（觸發情境改成 TASK 規格、Antigravity、元件 PR、prototype 驗收）。
- 虛構 Badge 測試：有 skill 不編造檢查指令、分級審查、prototype 不走 Figma；無 skill 建議先做 Figma 低保真並誤用公司的 prototype skill。

## mingchang-delegation v1.1.0 — 2026-11-11
- **§2 新增 Design review**（設計評審，QA 之前、設計期間；不是 QA 第 2 步的二次審查）：`ux-reviewer` 每次都跑，`devils-advocate` 只在帳號、權限、金流、個資、多人編輯的單元或需求評審時跑；時機（需求確認後、代表畫面完成後延伸前）；同一份派工單、不附討論；截圖逐張看並回報張數；輸出分兩段（主表 P0–P2 最多 15 項，P3 與推測性業務問題放附錄）；lead 合併前對照 Figma 抽查；同家族評審在這裡可以，交付前 QA 仍照 §1 用不同家族。
- 依據兩個專案（使用者 2026-11-11 決定收）：password-reset 測試專案兩輪（抓到 16、19 項 lead 沒想到的問題）；過去專案單元的回放驗證（設計輪需求規則類 5/5 命中，整體命中 60%（部分算半 66%）、0 誤報；UX 獨有命中 6、DA 0）。紀錄見 `docs/設計評審試行_2026-11-11.md`。
- 範本配套：`codex-handoff-template` v2.5.0（兩個角色的條件與輸出上限、`CLAUDE.md` §1-3 去掉試行）。

## mingchang-uiux-workflow v4.0.2 — 2026-11-11
- 依拆分前後盲測（`docs/拆分前後盲測審查_v4.0.1/測試紀錄.md`）兩版共同的改進候選 E～G，使用者 2026-11-11 決定現在修：
  - **§5（E）**：只引用問題相關的慣例，同一區塊的鄰近慣例不要順手搬進來，除非會改變答案（t8 回覆把手機圖示、提示句號等慣例帶進刪除確認的討論，4～5/6）。
  - **§5（F）**：慣例本身不附理由，不要自己編理由（元件容量、行為）說成事實；要給理由就標明是推論或附來源（t8 六份都說 popconfirm「放不下」說明，Ant Design 5 的 Popconfirm 可以放第二行說明）。
  - **§4（G）**：寫出的比值或量測要附算的數值（對比寫兩個色碼）；提出的新色碼附色碼與算過的對比；沒算的標成估計或不寫（t10 兩份沒給色碼就報近黑字對比，一份算錯）。
- 題庫 T8 檢查點 2 改判法（待查事實直接問算通過），T8、T10 各加一個檢查點對應 E～G。
- description 不變。

## mingchang-uiux-workflow v4.0.1 — 2026-11-11
- 參考檔改英文檔名：`references/設計慣例.md` → `references/design-conventions.md`，內容不變。claude.ai 上傳 zip 時回「Zip file contains path with invalid characters」，中文路徑不能用。SKILL.md 兩處路徑、README、開工必讀同步改。
- 舊版紀錄（v4.0.0 條目、VALIDATION）裡的舊檔名不改。

## mingchang-delegation v1.0.1 — 2026-11-11
- §4 Contract：「Codex reads this Skill」改成「Codex reads `mingchang-uiux-workflow`」。原句在主 Skill 時 this Skill 指主 Skill，v4.0.0 搬進 delegation 後指向變了（Codex 執行時讀的是主 Skill 與 figma-tooling，不需要 delegation）。上傳 claude.ai 前重讀時發現。
- 同一個 PR：主 Skill 的 `references/設計慣例.md` Style reference 段兩處「this file」補上 SKILL.md（原本指整個主 Skill，搬到參考檔後只剩慣例本身）。主 Skill 版號不變（參考檔不帶版號）。

## mingchang-uiux-workflow v4.0.0 — 2026-11-11
- **拆分**（依工作流第三方評估報告 https://claude.ai/artifact/TW6futVgRWc1Krh4yq7UxL 的建議，使用者 2026-11-11 決定現在拆）：主 Skill 只留設計判斷與對話協作規則，約 11,200 → 6,500 tokens（字元數 43,222 → 25,136）。
  - §1 的 Where the work runs、One lead per phase、Model split（含 Route by work type、Verify premises、Decision table → list、Fixed parameters）、§4 QA flow 六步、§8 Project record、§11 Delegating to Codex → 新 skill `mingchang-delegation` v1.0.0（§1～§4），原文搬移，只改章節指向。
  - §5 Default conventions 的各小節（Desktop/Mobile、Tables、Lists and cards、Tabs and sections、Type and spacing、Color、Style reference、Actions and feedback、Copy）→ `references/設計慣例.md`；§5 開頭「預設、不講成既定規則、樣式偏好只當建議」那段留在 SKILL.md，並加上讀取時機。
  - 章節編號不變：§4 QA flow、§8、§11 只留一行指向；§1 留一行「拆工作照 `mingchang-delegation` §1」。
- 開頭 Companion 段補 `mingchang-delegation` 與參考檔；§1 版本回報補「派工或跑交付前 QA 時一併回報 delegation 版本」；§1 Project record first、§2 Existing-project intake 的開案指向改到 `mingchang-delegation` §3；§1 Learn at the end 補「派工與 QA 流程的教訓回寫 delegation」。
- description 不變（避免觸發測試結果失效）。

## mingchang-delegation v1.0.0 — 2026-11-11
- 新 skill：從主 Skill v3.1.0 拆出（見上）。§1 Splitting the work、§2 QA flow、§3 Project record (new project)、§4 Delegating execution to Codex。指向主 Skill 的地方寫「main §n」。

## ui-spec-reviewer v1.1.2 — 2026-11-11
- 「交接 repo 的驗收」指向從主 Skill §11 改成 `mingchang-delegation` §4。

## mingchang-uiux-workflow v3.1.0 — 2026-11-11
- 收既有專案導入練習的候選（兩個既有專案都遇到：`docs/既有專案導入練習_2026-11-11.md` 兩輪、`docs/既有專案導入練習2_2026-11-11.md`；使用者 2026-11-11 決定全收：候選 1～5，以及第一份筆記第二輪新增、第二個專案也遇到的 6、7）。
- **§2 新增 Existing-project intake 模式**：只讀起手、不 Duplicate 公版、不批次改名，§6 公版起手與 §8 開案等使用者選導入深度；沒有 repo 時記「無紀錄」，寫入前先建最小紀錄；順序（分區盤點含遠端元件來源分類與重複元件實例數 → 衛生兩輪 → 功能對應 → 狀態矩陣 → 代表畫面判斷相關性 → 導入深度選擇題）；**狀態矩陣**表格欄位（候選「狀態檢查清單」）；整類缺少的文字搜尋要含畫面頁。
- **§6 Start from the Figma template**：公版每次升版時一併產生機器可讀元件清單（候選「公版機器可讀清單」）。
- **§1 Project record first**：沒有紀錄時，既有專案的紀錄常在 Figma 檔內的交接頁或封面，先讀它，再走 §2 Existing-project intake（候選 6「先讀檔內交接頁」）。
- **§2 Record**：交接頁在元件庫之前讀，把寫在那裡的規範列成「專案既定做法」，後面的發現先對照它（候選 6）。**§2 Whole classes missing** 改成缺少分三層：元件庫沒有／畫面用別的元件或手刻（🟡 做法差異）／畫面也沒有（只有這層算設計缺漏）（候選 7）。
- **§4 "Missing / not found"**：元件庫沒有的元件，先查畫面是否用別的元件或手刻（候選 7）。
- description 不變（避免觸發測試結果失效）。

## mingchang-figma-tooling v1.1.0 — 2026-11-11
- **§1 新增 Accounts**（候選「跨帳號讀公版」）：use_figma 只有一個帳號，另一帳號的檔連讀都回「沒有編輯權限」；那個檔走 Figwright、另一個走 use_figma，免中途切換；開工先 `list_files`，綁定可能停在不相干的檔（練習 2 的 N1）。
- **§2 新增 Library inventory through Figwright**（候選「公版機器可讀清單」的讀法）：不用 `get_local_components` 讀整區，改 minimal depth 1 列元件組＋只對要比的組讀 property API。
- **§4 Finding nodes**（候選「手動隱藏的判斷條件」）：手動隱藏＝實例內、沒有 `componentPropertyReferences.visible`、主元件對應圖層可見；兩次練習都驗證過（第二次 0 誤報）。

## mingchang-uiux-workflow v3.0.1 — 2026-11-06
- 依團隊版盲測與觸發測試的改進候選 A～D（`docs/團隊版盲測審查_v3.0.0/測試紀錄.md` 第四節；兩位盲評都指出、原版也有）。
- **A**（§5 開頭）：引用預設慣例時說明是預設、專案另有規定以專案為準，不講成既定的團隊規則或缺陷；屬於樣式偏好（不是對比、安全或行為規則）的慣例只在發現裡當建議，不單獨開成發現或問題。團隊版同一句改用〔建議〕標記。
- **B**（§1 Ask decisions as multiple choice）：只有真正的選擇才用選擇題；未知的事實（規格寫什麼、哪一版是現行、畫面存不存在）直接問，不標建議答案。
- **C**（§3 Output 開頭）：先給結論，只問真正阻擋決策的問題；不把一個問題擴成多組選擇題、其他裝置或整套規則。
- **D**（description）：補「評估某個功能值不值得做」與「照代表畫面延伸、列出其餘畫面」兩類說法（觸發測試這兩句 0/3、1/3）。
- 使用者 2026-11-06 決定：照草稿收；A 在主 Skill 用描述區分建議類慣例，不在主 Skill §5 加〔規範〕〔建議〕標記。

## mingchang-uiux-workflow v3.0.0 — 2026-11-06
- **拆分**：§9（Figma Plugin API 陷阱）、§10（工具分流）與散在 §1／§4／§6／§7 的工具操作細節（`skipInvisibleInstanceChildren`、取節點方式、`search_nodes` 只比對圖層名、use_figma 腳本、Figwright batch 綁定、`combineAsVariants` 圓角、design_diff 時機）移到新 skill `mingchang-figma-tooling` v1.0.0。主 Skill 保留章節編號，§9、§10 只留一行指向；開頭加 Companion skill 說明；§1 版本回報補「碰 Figma 時一併回報 figma-tooling 版本」；§8、§11 改成兩個 skill 都讀、Plugin API 經驗回寫 figma-tooling（V3-1、V3-2）。
- **去重複** 13 組：改主元件前後比對（§1 原則，其他指向）、單元結束掃描（只留 §7.5）、不符處理（§11 指向 §1）、留言、讀最少、驗收換工具（只留 §4 第 6 步）、Figwright 綁定要外部證明、清單欄位（§11 指向 §1）、逐項同意與先試一項、寫入後讀回實例、卡片背景分隔（§5 Color 併成一句）、遠端元件掃描＝0（只留 Library hygiene）。
- **移出案例說明**：日期括號、「同家族 subagent 沒幫助」改成規則、試改畫面被複製、§5 萃取來源與證據路徑、Taste 樣本數字與衝突舉例、§7.5 Toast 案例；§9、§10 的案例數字移出後寫進 figma-tooling。案例本身留在批次紀錄與本檔舊版條目。
- §1 Learn at the end of a phase：工具與 Plugin API 的教訓進 figma-tooling；新教訓先留批次或專案紀錄，兩個專案以上用到才寫進 Skill（2026-11-04 決定寫成規則）。
- 使用者 2026-11-06 決定 V3-1～V3-8：拆分範圍含散落的工具細節、保留編號、候選只收 W41、W44、RV-5、範本 repo 本對話另開 PR、團隊版不附第二個 skill、寫通用版（不寫公版）、§5 照清單分規範／建議、團隊版不進 repo 只產檔。
- 背景：`docs/Skill_v3.0.0收斂紀錄.md`（拆分對照、去重複、移出案例、候選標記與證據、團隊版範圍）。

## mingchang-figma-tooling v1.0.0 — 2026-11-06
- 新 skill：從 `mingchang-uiux-workflow` v2.10.0 的 §9、§10 與散落的工具細節拆出。§1 連線與檔案確認、§2 工具分流（含讀取成本、`search_nodes`、尺寸上限、Grid）、§3 驗證（每次寫入綁定並讀回、驗證層級、design_diff、截圖延遲與快取）、§4 Plugin API 陷阱（安全流程、覆寫、讀回、Slots、版面、找節點、數值、其他）。
- 收進 3 個候選（兩個專案以上用到）：
  - **W41**（§4 Finding nodes）：腳本中途換變體、換實例或圖示後，先前取得的節點與巢狀 ID 失效——先收好要改的 ID 再換，換完重新找節點。公版批 7＋慈濟、欣晨操作備忘。
  - **W44**（§1 Background tabs，併 F5）：背景分頁的檔可能逾時，也可能不報錯地回傳寫入前的狀態；驗收前請使用者把目標檔切到前景。公版 Codex 審查＋欣晨 R3（桌面版停在修正前）。
  - **RV-5**（§4 Checkpoint）：TXTMISMATCH 只看得到有實例的變體；新增或 clone 變體的腳本也要拿同組其他變體對照文字的屬性引用。公版 Error_Valid 36 個文字＋欣晨 64 張卡＋慈濟 List item。
- 案例數字改成規則本身（例：「≈20KB 安全、48KB 會被退」；Bulk reads「Figwright 逐節點讀呼叫數多很多」）。
- 背景：`docs/Skill_v3.0.0收斂紀錄.md` 第二、五節。

## ui-spec-reviewer v1.1.1 — 2026-11-06
- 「Figma 讀取方式沿用該 skill §10」改成沿用 `mingchang-figma-tooling`（§1 連線確認、§2 工具分流與讀法），配合主 Skill v3.0.0 拆分。

## mingchang-uiux-workflow v2.10.0 — 2026-11-05
- §5 新增 **Type and spacing**（目前 Skill 沒有字級規則）：內文 16、14 只給說明／時間／標籤／輔助、12 只給 Badge 計數，表格照專案紀錄的密度；只有兩層 Bold（卡片標題 18、頁面標題 W 24／M 20），其他強調 Medium，選中狀態可 Bold、不算標題層級；區塊型 Accordion 用卡片標題樣式、頁內分頁 16、header 姓名不大於內文；W 內容區 24、區塊間 20、卡片 24／16，M 卡片 16／16、左右 16；卡片內分頁列上下 12、空狀態／錯誤 48；1440 寬最小高 900；固定寬表單欄置中、底部操作列同寬；版面容器不裁切、只有卡片裁切。依據 repo `docs/版面萃取_2026-11-05.md` 第 5 節「規則補充」（T-a）。
- §5 新增 **Tabs and sections**：頁內分頁跟著文字寬（最小 100）＋整條 1px 底線、手機平均分配；tab 計數用實心計數標籤（選中品牌色、其他中性）；區塊型 Accordion 不要下框線；複合元件（Transfer、日曆）撐滿容器（T-b）。
- §5 既有句子補（T-b）：Lists and cards 狀態標籤在詳情頁放頁面標題旁、不在卡片標題重複；一張卡的多個指標用單欄清單；Color 選中的 Segmented 放在白底加框的底軌；Actions 刪除一律 Modal、Popconfirm 只用在可復原；亮色模式 Toast 是白卡（1px 邊框＋卡片陰影），類型只表現在圖示顏色。
- §5 Style reference 段末補參考圖的用法：逐張拆設計元素 → 標出和本檔或 Taste 衝突處 → 讓使用者選要放寬哪些 → 再畫；拆解時多問「拿掉哪個特徵就變普通」「設計師刻意不做什麼」（R1）。
- §6 Sizing：自組的 Radio／Checkbox 選項跟著文字寬（W21）；全螢幕浮層元件（燈箱、Drawer）自帶遮罩，不再加一層（W18）。
- §7.5 QA：檢查元件庫重疊的時機補「改元件尺寸後」（W13）。
- §9 Overrides：巢狀實例切變體前把覆寫讀出、切完寫回（W35）；`swapComponent` 可以切到同一支腳本剛建的變體，`setProperties` 還找不到（W36）；改實例文字前先看 `componentPropertyReferences.characters`，有綁就改屬性（W26）。
- §9 Read back：含 slot 的變體，任何複製（同一個或另一個元件組）都可能讓 slot 變一般框；複本還是 SLOT 才重綁（W11）。
- §9 Layout：畫面設 `minHeight` 時直接子層（body）與欄位要 FILL（W37）；複製變體做新尺寸時一併處理最小／最大寬（W12）。
- §9 Finding nodes：先定位目標實例或框再往下找，整張畫面 `findOne` 會先找到別的元件裡的節點（W23、W31）；找變體用屬性值或目前的完整名稱（W27）。
- §9 Other：寫入後的 Figwright 截圖可能延遲，先重截一次再判斷（W39）。
- §10 Connect check：探針逾時時先請使用者把目標檔切到前景（背景分頁綁定正確也會逾時），再考慮重開外掛（F5 第三次）。
- §10 Before/after：主元件已有基準時先比對，出現不是本對話做的變更就停下來問（W38）；`design_diff` 抓不到巢狀實例換成另一個元件，換圖示用讀回主元件＋截圖驗收（W40，批 6 收尾 V26 時發現）。
- 使用者 2026-11-05 決定：批 6 的 Skill 候選全部照草稿收、R1 收、版面萃取 T-a＋T-b 都收、版號 v2.10.0。Badge 高 24、狀態頁插圖 120、header 高 56 是公版密度，不進 Skill。§9、§10 拆分留給 v3.0.0。
- 同一個 PR：批 6 紀錄加結論（主元件清單）、標題改「完成」、第四十九節收尾（V26、W40、批 7 準備）；開工必讀現況寫成合併後狀態。
- 背景：`docs/公版v1.1.0建置/批6_紀錄.md` 第二十四、三十一、三十九、四十七節（候選）、第四十九節（收尾決定）；`docs/版面萃取_2026-11-05.md` 第 5 節。

## mingchang-uiux-workflow v2.9.1 — 2026-11-04
- §2 **Break Test** 補用法：做 Break Test 時讀 repo `docs/參考_BreakUI/`（emilkowalski/skills 的 `skills/break-ui/`，commit 2d22863，MIT，`SKILL.md`＋`CATALOG.md` 原文），用 `CATALOG.md` 的分類列測試項；先照它的格式回報，使用者點名才修。只有 Figma 稿時的發現維持 🔎、不能說「壞了」；換行或截斷這類取捨列成決策項由使用者決定。只當參考：讀元件程式碼、開發用的資料切換器、在瀏覽器量尺寸都不適用；跟本檔衝突列出來由使用者決定。
- README：外部參考資料那句補上 `docs/參考_BreakUI/`。
- 使用者 2026-11-04 決定：break-ui 跟 Taste 同做法，放進 Skill repo 的 `docs/` 當參考資料，不安裝成獨立 skill；只取極端資料分類與「先回報、再修」的報告格式。兩個衝突：嚴重度照 §4（不用 Broken／Ugly／Fragile）；描述、備註類文字表格照 §5 Tables 換行，卡片與列表預覽才考慮截斷＋可看全文（寫在 BreakUI README）。原訂 v2.8.4，PR #50（v2.9.0）先合併，改成 v2.9.1。
- 同一個 PR：開工必讀待辦順序新增「公版 v1.1.0（批 7）完成後、下個新專案開案前收斂 Skill，升 v3.0.0」（2026-11-04 決定）。

## mingchang-uiux-workflow v2.9.0 — 2026-11-04
- §5 Color「Brand color stays scarce」改成 **Brand color marks actions, selection and data**：品牌色可以用在主要按鈕、選中的導覽與 Segmented（600 實心）、連結、選取列淡底（50）、主要圖表系列（`chart/1`，面積用 `chart/1 area` 漸層）、KPI 小圖示塊（`bg/brand-subtle`＋`icon/brand`）；App 畫面不放品牌色實心的裝飾卡或主視覺區塊；每個畫面一顆實心主要按鈕不變（C1）。
- §5 Color 圖表那條後面新增：`chart/compare`（品牌 300）是 3:1 規則唯一的例外，只用在跟 `chart/1` 並排的對照系列（去年、目標），一定要有圖例，不單獨出現、不當文字（C2）。
- §5 Color 陰影那句後面補：卡片用 `card shadow`（6% y8 b24＋3% y1 b3）、`rounded/2xl`、無框；頁面用背景分隔卡片，不用框線（C3，依 S25）。
- §5 Lists and cards 補 KPI 寫法：一列 KPI 放在同一個容器，用結構分隔線分開；每項＝品牌圖示塊＋標籤、數值 Bold＋次要單位、漲跌是小的淡底標籤＋箭頭（往好的方向綠、壞的方向紅、持平灰）＋比較文字（C4，取代 S9 候選「KPI 不放裝飾圖示」）。
- 使用者 2026-11-04 決定：S02 第四版採用（S23），Skill 照草稿 C1～C4 放寬（S24，C3 用 S25 版），元件回寫 W1～W7 完成後一起開 PR，升 v2.9.0。
- 背景：`docs/公版v1.1.0建置/批6_紀錄.md` 第十六、十七節（參考圖拆解、第四版、C1～C4 草稿）、第十八節（元件回寫 W1～W7）。

## mingchang-uiux-workflow v2.8.3 — 2026-11-04
- §5 新增 **Style reference (Taste)**：要調整 App 畫面風格或提升視覺品質時，讀 repo `docs/參考_Taste/`（Leonxlnx/taste-skill，MIT，6 份參考文件）。只用在資訊層級、密度、用色、字級與圖表；Taste 的數字是它的樣本描述，不是門檻；跟本檔衝突（例如 §5 Tables 金額置中、§5 Color 白卡＋淡陰影）列出來由使用者決定，決定前照本檔；不拿掉主要操作、選取、錯誤與警告的必要色彩；先調一張代表畫面、保留調整前版本，動到已核准共用元件的列成決策項。
- README：外部參考資料放 `docs/`、不放 `skills/`，Skill 維持單一檔案。
- 使用者 2026-11-04 決定：Taste 不安裝成獨立 skill（避免跟主 Skill 搶觸發），放進 Skill repo 當參考資料；放 `docs/` 不放 `skills/…/references/`；先用在公版批 6——Dashboard 風格試稿，再用 S03 列表頁驗證延伸效果。Codex 建議的「Taste 只當參考、不當硬規則」寫進 §5 那段。
- 背景：本對話比較 12 個設計類 skill 後選 Taste；Codex 對 Taste 數據用法的意見（樣本描述不能變門檻、衝突先列出）。

## mingchang-uiux-workflow v2.8.2 — 2026-11-03
- §9 Safe pattern：估回傳大小那句補 use_figma 沒有 `TextEncoder`，用 `JSON.stringify(x).length × 3` 估上限（L26）。
- §9 Overrides：「Match property keys」改成用基本名稱（`key.split('#')[0]`）對照時先排除 VARIANT——變體軸與 TEXT／BOOLEAN 屬性可以同名（L19）。
- §9 Read back：INSTANCE_SWAP 那句（v2.8.1 的 L17）改成「內層圖層結構（含名稱）相同才保留顏色覆寫」，建議清單只放同結構圖示、建立時用暫時實例換一次讀回顏色（L24）；複製含 slot 的變體那句補「複製到另一個元件組時 slot 會變成一般框」與 `createSlot()` 重建步驟（L20 後半；前半「屬性引用全掉、依來源圖層重綁」已涵蓋，不改）。
- §9 Finding nodes：沒手動改名的文字圖層名稱會跟著內容變，依名稱重綁或比對前先改成固定名稱（L21）。
- §9 Values：半透明 token 填色用圖層 `opacity`、不用 paint opacity，改完從實例讀回（L23）；`outlineStroke()` 外框搬家後位置會跑掉，外框前讀 `absoluteRenderBounds`、外框後擺回再 flatten（L18，接在 L12 那句後）。
- §10 Connect check：`get_pages` 有回應不代表能讀節點，驗收前用一次小的 `get_nodes_info` 當探針，逾時就停、請使用者重開外掛（L25）。
- §10 Before/after：寫入清單動到的每個既有主元件都在第一次寫入前存 design_diff 基準，不只事先列好的那些（L22）。
- 使用者 2026-11-03 決定：批 4 的 L18～L22 與批 5 的 L23～L26 一起回寫，版號 v2.8.2；對照表 9 條全部照表改；PR #40（批 5 紀錄）先合併再開本 PR；批 4、批 5 紀錄「何時回寫 Skill」那列與開工必讀現況在本 PR 一起更新。
- 背景：`docs/公版v1.1.0建置/批4_紀錄.md` 第六節 W1～W6、第七節 L18～L22；`批5_紀錄.md` 第五節 W1、V1、E1、F1，第六節 L23～L26。

## mingchang-uiux-workflow v2.8.1 — 2026-11-03
- §6 Tokens：Slots count too 後面補「元件組與 0 值也算」——`combineAsVariants` 建出的元件組圓角預設 5、沒綁，要綁 `rounded/none`。
- §9 Overrides：主元件裡改「綁了 TEXT 屬性的文字」改的是整個元件組共用的預設值；各變體要不同預設文字時不綁同一個屬性，或只在實例改。
- §9 Read back：INSTANCE_SWAP 換圖示「會」丟顏色覆寫改成「可能」丟（公版裡兩個圖示圖層結構相同時保留了），換完一律讀回；新增 `isExposedInstance` 要等實例放進元件後才能設；新增元件組圓角與自檢條件要和批末掃描相同。
- §9 Slots：開頭新增 `createSlot()` 會自動建 SLOT 屬性、屬性名稱跟著 slot 節點名稱（改名改節點，不能用 `editComponentProperty`）、`combineAsVariants` 後合併多個 slot 屬性的做法、實例改過 slot 內容後 slot 以外的結構仍會同步。
- §9 Layout：建立元件時先 `resize()` 再設 AUTO；依比例算寬的子層（進度條、SCALE 約束）等兄弟層放好、父層寬度定了再設。
- §9 Finding nodes：在變體裡用名稱找圖層會找到巢狀實例內部的同名圖層；只找主元件自己的圖層。
- §9 Values：`flatten` 後讀到的 x、y 不能沿用，依原始 viewBox 算；`createNodeFromSvg` 不 flatten、直接搬子層到同尺寸的框，座標正確。
- 使用者 2026-11-03 決定：批 3 的 L8～L17 一起回寫（H11），版號 v2.8.1，Skill 與批 3 紀錄分兩個 PR。
- 背景：`docs/公版v1.1.0建置/批3_紀錄.md` 第六節 W1～W5／V1～V4、第九節之四 W6～W8／V5～V8、第七節 L8～L17。

## mingchang-uiux-workflow v2.8.0 — 2026-11-03
- §1 新增 **When the spec, the current state and the rules disagree**：已有決定能解決的照做並記依據；需要新決定的只停那一項，不先照最接近的做法改完再問；其他獨立項目繼續；整批共用的前提不對才整批停。§1 Model split 的「不符就停」與 §11 原本的「Codex may follow the closest fit」改成指向這條（原本互相矛盾）。
- §1 Verify premises：Counting scope 補「畫面上的筆數是哪一種口徑」（總筆數／已載入／示意／有效／分組；含不含已取消），筆數文字不一定等於看得到的列數；新增 **Dependencies**：試改待確認的畫面不當複製來源、等待中的決定、跨 Section 共用的主元件或變數只給一個負責人、基準改變後要重核的項目。
- §4 新增 **Findings keep a status**：未處理／已修改待複驗／已確認修復／核准例外／證據過期；修正前的命中是歷史，不是殘留數；續跑時只讓受影響的證據過期並補驗，不把新舊結果相加。
- §5 Desktop/Mobile：判定筆數或資料不一致前，先確認計數口徑，以及兩邊是同一筆資料、同情境的不同示例，還是刻意節錄。
- §7 第 5 點：v2.7.2 的「寫入批的 design_diff 在同一對話做完」改成「需要 design_diff 的寫入批」，時機規則不變。
- §10 原本「少量直接修改可略過 design_diff」改成 **Verification level follows the change's risk**：文字／版面／主元件與結構／token 綁定四級；自檢與獨立驗收分開記錄；小修只補驗改到的部分；沒跑的檢查不能寫成通過。
- 使用者 2026-11-03 決定：採用 Codex 建議中的必要 5 項（規格衝突、驗收層級、依賴與共用元件、計數口徑、QA 證據狀態）與 ui-spec-reviewer 小改；figma-quality-check 不另建 Skill（範本 `tools/figma-prelude.js` 已有 VIS、TXTMISMATCH、RET）；版號 v2.8.0；回歸案例只做規則推演、標明未實測。範本同步升 v2.2.0。
- 背景：Codex 對 v2.7.2 與慈濟、欣晨紀錄的分析；欣晨 `tasks/QA_修正_R2_批6BC/EXEC_LOG.md`（6A-7、6B-10、6D-2）、慈濟 `tasks/qa-scan/EXEC_LOG.md` 階段 3 續跑。

## ui-spec-reviewer v1.1.0 — 2026-11-03
- 新增**審查模式**：一致性核對（預設，PC → Mobile → WF／Spec，不擴張成 UX 評論）／規格完整性（加狀態、錯誤處理與恢復、DS 合規）／UX 評估（明確要求才加）。一致性核對不必有 Spec。
- 判定結果新增「示意缺口」（Spec 有寫、只是沒獨立畫面）與「證據不足」；原文不同但意思相同列「文案」不列「缺漏」；筆數先確認口徑。
- 優先級依實際影響判斷，不依類型固定（文案或 DS 問題會造成誤讀時可給 P0／P1）。
- Spec 矛盾只影響個別條目時，該條列待確認、其他繼續；版本不明或整份衝突才整份停（與主 Skill §1 的不符處理一致）。

## mingchang-uiux-workflow v2.7.2 — 2026-11-03
- §7 第 5 點 QA：寫入批的 `design_diff` 要在寫入的同一個對話做完，才能說這批完成——文字掃描抓不到尺寸變化（Toast 寬度跑掉，是隔天的 diff 才發現）。
- §9 Layout：原本「Hidden FILL text may sit at width 0」改寫成同時涵蓋隱藏圖層不吃 auto layout 尺寸——先顯示、設定尺寸（先 resize 到父層），再隱藏回去。
- §9 Layout：`createAutoLayout` 包層那句後面新增：原本在舊父層 FILL 的子圖層包層後不會保持 FILL，要先把新框設成 FILL，再把子圖層在新框裡設成 FILL。
- 使用者 2026-11-03 決定：L7 另升 v2.7.2（v2.7.1 已打 tag、存進 claude.ai）；隱藏圖層規則併進現有「Hidden FILL text」那句；design_diff 時機放 §7 第 5 點；批 2 紀錄 F8 在同一個 PR 改成已完成。
- 背景：`docs/公版v1.1.0建置/批2_紀錄.md` 第六節 L7（Toast 包層，F9 已修），v2.7.1 只回寫了 L1～L6。

## mingchang-uiux-workflow v2.7.1 — 2026-11-03
- §7 第 5 點 QA：元件庫頁加變體後要檢查重疊——元件組在絕對定位的 Section 裡變寬或變高，會蓋到同 Section 與相鄰 Section。
- §9 Read back what you just set 新增一項：移除框線做出新樣式（Outline → Ghost）前，先確認 Focus 狀態是不是靠那條框線；是的話在 Focus 變體補回。
- §9 Checkpoint：引用完整性檢查（屬性引用是否指向存在的 key）只檢查主元件自己的圖層，跳過巢狀實例。
- §9 Layout：複製變體做新尺寸前，先確認來源是 FIXED 還是 AUTO（FIXED 改內距尺寸不變，改成 AUTO）；把子圖層包進新的 auto layout（`createAutoLayout`）前，先列出絕對定位的子圖層——新框會裁切它們並成為新的參考框，要設 `clipsContent=false` 並依參考變體擺回。
- §9 Values：搬到新父層的節點沿用舊父層的 x、y（暫存框裡 `createNodeFromSvg`＋`flatten` 的路徑落在 −6,041），搬完要明確設定 x、y。
- 使用者 2026-11-03 決定：L1～L6 照提案位置與句子寫入；L2 只放 §9（不重複寫進 §6）；版號 v2.7.1（批 2 紀錄第七節 F8）。
- 背景：Figma 公版 v1.1.0 建置批 2（既有元件補狀態與變體），`docs/公版v1.1.0建置/批2_紀錄.md` 第六節 L1～L6（PR #28）。

## mingchang-uiux-workflow v2.7.0 — 2026-11-02
- §5 Color 新增**圖表用色**：圖表分類色是獨立的 Semantic token（`chart/1`～`chart/6`，Light／Dark），不借用狀態色或分類色；系列依 1→6 取色；`chart/1` 是主色 500 階、跟著換主色；其餘避開狀態色系（橘不是琥珀、青綠不是綠、洋紅不是紅）；只上圖形（線、面、長條、圖例點），不當文字，軸文字與格線用 `text/secondary`、`border/divider`；出色盤前與換主色後都要驗證：兩種模式對比 ≥ 3:1、相鄰色色盲模擬 ΔE ≥ 8、一般視覺 ΔE ≥ 15。
- §10 Connect check 新增 **One file, one Figwright**：`use_file` 的綁定由同一個 Figwright 伺服器上的所有工作階段共用，可能被別的工作階段改走；建置一個檔時只在那個檔開 Figwright；每批 Figwright 讀取先 `get_pages` 確認頁面清單；探針選目標檔獨有的節點（從別的檔複製出來的檔節點 ID 相同，讀錯檔不會報錯）。
- §10 Variable scopes 補一句：Figwright 的變數讀取不回傳說明（v0.7.0 實測），變數說明要用 use_figma 讀回確認。
- 使用者 2026-11-02 決定：版號升 v2.7.0（新增規則）；§10 兩項補充與 §5 放同一個 PR。
- 背景：Figma 公版 v1.1.0 建置批 0（`docs/公版v1.1.0建置/批0_紀錄.md` 第三節：Figwright 兩次讀到慈濟檔）與批 1（新增 `chart/1～6`，候選色以 dataviz 驗證腳本檢查）。

## mingchang-uiux-workflow v2.6.0 — 2026-11-02
- §5 新增 **Color**：從慈濟、欣晨、萬事通三案 Figma（唯讀）萃取的配色習慣。內容包括：Primitives＋Semantic 兩層；淺灰頁底＋白卡片；冷灰帶主色色相；品牌底色用 600–700 階、500 階只給 focus／插圖；主色用量克制、一畫面一個實心主按鈕；狀態色三件組；橘／金當文字用深色階；分類色只上 icon 與小標題；關鍵頁可用照片撐氛圍。
- 使用者 2026-11-02 決定：藍色是客戶品牌色，公版主色必須能整組替換；公版佔位主色用低飽和鋼藍（S ≈ 50%）；狀態標籤預設淡底＋細框＋深字，實心＋白字只給需要立即注意的狀態；規則以精簡版寫進 SKILL.md（維持單檔），完整萃取紀錄放 `docs/配色萃取_2026-11-02.md`。
- 背景：使用者反映 Claude 做公版時配色與美感不足，原因是缺少可檢查的配色規則，Claude 只能用通用預設。

## mingchang-uiux-workflow v2.5.0 — 2026-10-30
跨專案工作流優化（慈濟 × 欣晨）43 條提案中 S1～S20 與 12 項決定，使用者 2026-10-30 逐條確認。
- 開頭：正本是本 repo，claude.ai 依此存檔；版號四處一致；專案 repo 不放副本或節錄，Codex 直接讀本 repo。
- §1：開工先回報 Skill 版本，與專案現況卡不同就停；需要使用者決定時用選擇題、建議放第一、同階段一次問；手機代表畫面先實機或 Figma Mirror 看過；改屬性預設值前先數依賴預設的實例；用語／決定變更一次掃完（含隱藏節點、屬性預設文字、副本）；交付前先讀 Figma 現有留言；執行與 QA 用 Claude Code＋subagent、設計討論用 Claude app；每階段一個 lead；執行清單改放 repo `tasks/`；清單每條寫取得節點方式、計數範圍、追加或取代，交出前跑前提腳本；決定表逐列對到清單、漏 0 才派工。
- §4：「找不到」要兩種方法；腳本先抽查命中點；可見＝visible＋opacity＋祖先；覆寫比對實例自己的主元件；新增 QA 六步。
- §5：手機表單／清單彈窗改整頁、列表次要操作只顯示圖示；由實作決定外觀的區塊先問、未定前只畫低擬真。
- §6：新專案從 Figma 公版開始、遠端元件掃描＝0；元件庫契約（公版預設：基礎元件英文軸、單元元件中文、Disabled／Focus）；實例不手動隱藏、第 2 次出現就元件化；圖示太小改使用尺寸；元件庫檢查分規則面與用法面兩段。
- §7：副本 Section 由負責者重產；每個單元結束跑一次唯讀掃描。
- §8：改寫為 repo 唯一正本、範本 repo `codex-handoff-template`、開案檢查清單、三份文件（交接＋現況卡／索引／DECISIONS）。
- §9：回傳大小以 UTF-8 位元組估；slot 用 slotContentId 補綁；clone 變體腳本回傳「顯示≠屬性值」數，0 才派工；Text Style id 結尾逗號；直排後按鈕固定高。
- §10：連線檢查加 use_file、檔名與探針節點；大量讀取與 QA 改用 use_figma 一個 Section 一支，預算超 10% 停，額度不足改 Figwright；元件庫檢查用 use_figma 掃、Figwright 抽查。
- §11：契約是專案 git repo；TASK_SPEC 必填本任務工具、試做項目、驗收工具、參數速查、相關決定段落；Codex 當審查員只寫 REVIEW。
- 背景：慈濟法務平台（10/14～10/30）與欣晨快遞（10/22～10/30）專案總結；比較文件 https://claude.ai/artifact/1Lwz8syKhdnDV4PmckRdNV 。欣晨 repo 先前引用的「v2.5.0」是未存檔的草稿，內容以本版為準。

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
