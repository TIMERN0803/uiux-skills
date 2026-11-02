# QA_REPORT｜Figma 公版 v1.0.0 建置驗收（檢查者：Claude Opus＋use_figma，2026-10-30）

> 涵蓋範圍：公版檔 `bzyf0LxwyKTNvSVtd5jpcL` 全檔（6 頁），掃描含隱藏節點、元件說明、圖層名、屬性名與預設值、頁名、變數與樣式。
> 本檔是建置對話（2026-10-30「Figma 公版建置計畫」）結尾回報的整理，給二次審查員逐列驗證用；數字照原回報，**本檔沒有重新量測**。
> 檢查者用的工具：官方 Figma MCP `use_figma`（唯讀腳本）＋ `get_screenshot` 抽查。審查員請用**不同工具**（Figwright）。

## 結論（檢查者自評）
四項驗收門檻全部為 0；慈濟、欣晨原檔未被修改。

## 總表（逐列給審查員判斷，# 對應 REVIEW 的「逐列」）

| # | 項目 | 檢查者回報 | 依據（決定／方案條目） |
|---|---|---|---|
| Q1 | 遠端元件 | 0（元件庫 696 個實例、Mockup 94 個實例） | F10、S11、衝突 11 |
| Q2 | 外部變數、外部 alias | 0 | F3 |
| Q3 | 外部樣式 | 0（手機外框原本連到遠端 iOS 樣式，已重建） | F10 |
| Q4 | 客戶名稱、網域、舊品牌色碼 | 0；案件、契約、例稿等領域字也已清掉 | F1 |
| Q5 | 顯示文字≠屬性值 | 0；所有元件都有說明 | Skill §9 Checkpoint、§6 命名 |
| Q6 | 頁面 | 照 F8：00 封面、❖ 元件庫、✨ Mockup、📐 需求來源、🎯 風格提案、📦 Archive；原 wireframe 頁清空改名為 📐 需求來源 | F8 |
| Q7 | 元件庫分區 | 照 F5 編成 01～11（含 04 Brand & Image）、20 單元元件範例、90 不需開發；照 F6 拼成矩形；12～15 單元區已刪；Filter bar、Segmented tab(s) 移到 09 | F5、F6 |
| Q8 | 圖示 | Lucide 1.5px，共 42 個；保留原節點、只換幾何，實例顏色覆寫保留 | F9 |
| Q9 | 變數 | brand 色階換 Tailwind blue；集合改名 Primitives／Semantic；新增 border-width、layout offset、bg/inverse；font 只留 Default 模式 | F3、衝突 7 |
| Q10 | 命名契約 | Button/Large 併入 Button 的 Size 軸；Required → Show required；table/cell 改英文軸 | F2、衝突 5、6 |
| Q11 | 欣晨來源元件 | 唯讀讀結構後在公版用腳本重建 18 個：Icon button、Time、Switch、Switch field、Badge/count、Drawer、Toast、Notice、Tooltip、Loading、Nav bar、Sidebar、card/field、card/note、Group header、card 範例、手機外框等（完整清單在封面變更紀錄） | F4 |
| Q12 | Mockup | 放一個排列範例 Section | F7 |
| Q13 | 封面 | 版號 v1.0.0、命名契約、「新專案要改的地方」11 項、「不要改」、變更紀錄 | F2、F11、F12 |
| Q14 | 截圖抽查 | 封面、03 Icon、08 Feedback、數個按鈕實例，顏色與覆寫正確 | Skill §4 QA 第 3 步 |

## 檢查者自行決定、未經使用者逐條確認的項目（請審查員特別看）

| # | 決定 | 檢查者的理由 |
|---|---|---|
| D1 | 方案提到的「❖ Symbol 元件庫」不存在，實為元件說明裡的舊來源註記（「由 Symbol 元件庫搬入」），已刪除 | 不是頁面，是說明文字 |
| D2 | 新增 Semantic `bg/inverse`（Light＝gray/900、Dark＝gray/800）給 Toast、Tooltip | 原本用的 bg/overlay 是半透明遮罩色，深色底會變灰 |
| D3 | Guide 標籤「情境」底色從慈濟藍固定色改為中性藍；補「組別」變體 | F7 要求三個變體；固定色是客戶色 |
| D4 | Sidebar 用公版既有 Nav item 組成，沒另做欣晨的 Navigation Item | 避免重複元件 |
| D5 | 欣晨 title／list 是業務專用，沒重建；11 區保留 table/title、table/list 範例組，另加 card 範例 | F4 第 11 區只要求「各放一個範例單元變體」 |
| D6 | 桌機瀏覽器外框兩個來源檔都沒有，這次沒建 | F4 第 90 區列了「瀏覽器外框」 |


## 二次審查與 lead 抽查（2026-11-02，Skill §4 第 2～3 步）

- 第 2 步：Codex＋Figwright 唯讀審查完成（`REVIEW_公版v1.0.0.md`，11:30～11:38，Figwright 106 次、錯誤 0）。20 列：成立 5、部分成立 13、不成立 1（Q5）、證據不足 1（Q14）；補 RV-1～RV-7、需要決定 RQ-1～RQ-3。第 1 次（11:16）停在連線檢查，見 `REVIEW_公版v1.0.0_第1次_連線未通過.md`。
- 第 3 步：lead 換工具（官方 Figma MCP `use_figma`，唯讀腳本 6 支，1 支因 `TextEncoder` 不存在報錯後改寫重跑）抽查所有 ❌ 與「找不到」類判斷：

| 項目 | Codex 判斷 | lead 抽查（use_figma） | 結論 |
|---|---|---|---|
| RV-1 Guide 組別文字未綁 | ❌ P1 | 組別變體文字 `11024:1010` 的 characters 屬性引用＝null（單元、情境兩變體都有 `名稱#9413:0`）；Mockup 4 個 Guide 實例中 1 個顯示≠屬性值（`11024:1014` 屬性「組別名稱」、顯示「單元名稱」） | ❌ 成立 P1 |
| RV-2 業務樣本字 | ❌ P2 | 06 區 8 個文字含民事／刑事／研究單位；`Select/option 9328:531` Label 預設「民事」、`Link item 9449:9705` Title 預設「研究單位提供之原始合約範本」；其他區與元件說明 0 | ❌ 成立 P2 |
| RV-3 scopes／說明 | 🔎 | Primitives 78 個＋`theme/switch` scopes＝[]（不是 ALL_SCOPES）；231 個變數說明、WEB code syntax 全有 | 不成立：空陣列＝刻意不出現在挑選器 |
| RV-4 0 值未綁 | ❌ P2 | 主元件（不含實例內部）各區共 368 處 0 值間距／內距未綁；非 0 未綁：90 區 Guide 內距 50／30、圓角 10，09 區 `9206:7075` itemSpacing＝255 | ❌ 成立 P2（範圍比 Codex 抽查大） |
| RV-5 Guide 外溢 | ❌ P2 | set x＝48、寬 1648，Section 寬 1208，超出 488 | ❌ 成立 P2 |
| RV-6 說明／屬性名 | ❌ P2 | 4 組說明寫「Required」；基礎區中文 TEXT 屬性：table/cell「內容」，**另有 User menu `9459:770`「姓名」「單位」（Codex 未列）**；基礎區變體軸 0 個中文 | ❌ 成立 P2 |
| RV-7 Toast 訊息 | ❌ P2 | 屬性只有 Show action、Action label、Type；Message 文字引用＝null | ❌ 成立 P2 |
| D6 桌機外框 | 「找不到」 | 元件庫頁全部元件／frame／實例名稱搜尋 browser／瀏覽器／chrome／外框／window：只有 mobile/chrome、mobile/chrome-2 | ❌ 成立（Figwright search_nodes＋use_figma 名稱搜尋，兩種方法一致） |
| RQ-2 狀態變體 | 待決定 | Input 無 Hover；Checkbox、Radio 無 Hover；Choice card、Upload、Filter chip 無 Disabled | 事實成立，交使用者決定 |
| Q2／Q3 外部變數／樣式 | 部分成立 | 元件庫頁 3,924 節點（含隱藏、實例內部、填色／筆畫／效果上的綁定）：129 個變數、27 個樣式全本地；變數別名 0 個連外；Mockup 頁 47 變數、10 樣式全本地 | ✅ 成立（補足 Codex 未覆蓋的範圍） |

- 第 4 步：使用者決定見 `決定表.md`（U1～U4，全選建議）。修正清單 R1～R10，負責人與清單編號逐列對到決定，0 漏。
- 待辦：第 5～6 步（修正、換工具驗收）在新對話做；修完公版升 v1.0.1。方案文件「確認紀錄／進度」那一行未更新（使用者手動）。
