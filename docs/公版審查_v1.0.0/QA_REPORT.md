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
- 待辦：第 5～6 步（修正、換工具驗收）在新對話做；修完公版升 v1.0.1。方案文件「確認紀錄／進度」那一行未更新（使用者手動）。（→ 已於 2026-11-02 完成，見下節）

## 修正與驗收（Skill §4 第 5～6 步，2026-11-02，公版 v1.0.0 → v1.0.1）

> lead：Claude Code（Sonnet 5.5）。Skill 版本：v2.5.0。寫入用官方 Figma MCP `use_figma`（一個 Section 一支腳本、先試做再整批，約 61 次呼叫，其中寫入 29 次、失敗 1 次）；驗收換 Figwright v0.7.0（約 24 次呼叫，錯誤 1 次：`get_nodes_info` 連線逾時）。時間 12:01～12:31（含等使用者重開檔案）。慈濟、欣晨檔未碰。

### 結論
R1～R10 全部完成並驗收，公版升 v1.0.1。use_figma 全檔門檻：遠端元件 0、外部變數 0、外部樣式 0、業務字樣（限詞表，見更正）0、主元件間距／內距／圓角未綁 0、顯示≠屬性值 0。Figwright 抽查 R1、R5、R6、R7、R8 與截圖皆與寫入結果一致。另有 3 項新發現未修、待決定（見「新發現」）。

### 使用者在修正中的決定（選擇題，全選建議）
| 題 | 決定 |
|---|---|
| R2 範例字 | 中文序號：Select/option＝選項一；Select 展開狀態＝選項一／選項二／選項三／其他；Link item＝範例檔案名稱 |
| R3 非 0 值 | 全部就近 token：Guide 左右內距 50→spacing/12（48）、上下內距 30→spacing/8（32）、圓角 10→rounded/xl（12）；header `9206:7075` itemSpacing 255→spacing/40（160） |
| R7 外框結構 | 單列 |
| R7 外框配色 | 深色，同 mobile/chrome（bg/inverse） |

### 逐列結果
| # | 做了什麼 | 讀回／驗收 |
|---|---|---|
| R1 | Guide 組別變體文字 `11024:1010` 綁 `名稱#9413:0` | use_figma：三個變體都綁；Mockup 4 個 Guide 實例顯示＝屬性值（`11024:1014` 現為「組別名稱」）。Figwright：該實例文字引用 `名稱#9413:0`、顯示「組別名稱」 |
| R2 | Select/option Label 預設與 4 個變體→選項一；Select 展開狀態 4 個選項實例→選項一／二／三／其他；Link item Title 預設與 2 個變體→範例檔案名稱 | 依賴預設值的實例：Select/option 4 個（全在 Select Focus 變體內）、Link item 0、Mockup 頁兩者 0。元件庫頁＋Mockup 頁業務字樣（含「行政」）0 |
| R3 | 324 個主元件、5,569 個間距／內距／圓角屬性：0 值綁 `spacing/0`／`rounded/none`；非 0 值依決定綁 token | 全頁重掃未綁＝0。header 子層位置修正前後完全相同（間距值被 SPACE_BETWEEN 忽略）。Guide 三個變體 496×175→492×179，Mockup 4 個實例同步（492／292／392×179），範例 Section 肉眼無撞版 |
| R4 | 90 區 Section 寬 1208→1732（右內距 48）；R7 加入 1920 寬外框後再放到 2016 | 同頁無其他 Section 被壓到（90 區在該列最右）；子層座標不變 |
| R5 | 4 組說明「Required（」→「Show required（」（只改這個詞，且確認各組有 Show required 屬性）；table/cell `內容`→`Content`；User menu `姓名`→`Name`、`單位`→`Unit`（皆用 `editComponentProperty` 改名） | table/cell 28 個實例改名前後屬性值與顯示文字完全相同；Figwright component API 讀到 Content／Name／Unit。基礎區（01～10）中文屬性名 0；11 區 table/title、table/list、card 的中文軸是封面契約允許的單元變體 |
| R6 | Toast 新增 TEXT 屬性 `Message`（預設「已儲存變更」），3 個變體都綁 | 暫時實例改值後顯示跟著變（已刪除）。Toast 全檔 0 個實例，無依賴；Figwright 讀到 `Message#11036:0` |
| R7 | 90 區新建 `desktop/chrome`（`11037:1009`，1920×48）：返回／前進／重新整理＋網址列（鎖頭＋`www.example.com`）＋更多；底 bg/inverse、網址欄 bg/neutral、文字 text/on-color、圖示 icon/on-color；網址欄複製自 mobile/chrome 保留 token；附說明 | 元件內間距／內距／圓角未綁 0；Figwright 截圖與 use_figma 截圖一致 |
| R8 | 6 個狀態＝9 個變體（Selected 軸兩值都補）：Input Hover（外框 border/control→border/hover）；Checkbox、Radio Hover（未選＝bg/hover＋border/strong，已選＝bg/brand-hover）；Choice card Disabled（底 bg/neutral-subtle、邊框 border/default、文字 text/disabled，已選的勾選框 text/disabled）；Upload Disabled、Filter chip Disabled（底 bg/neutral-subtle、邊框 border/default、文字與圖示 text/disabled）。元件組放大：Checkbox、Radio 寬 1348（07 區放寬到 1444）、Choice card 高 212（其下 6 項從原始位置一次算完下移 98）、Upload 寬 1424、Filter chip 寬 856。6 組說明已補新狀態 | 每個新變體：文字／顯示／圖示屬性引用與來源變體完全相同，暫時實例逐一改 TEXT 屬性後顯示文字＝屬性值（已刪除）；Filter chip 既有 6 個實例前後不變；各區內無重疊。Figwright 讀到 6 組的 State 選項，Input Hover 的外框綁 border/hover、屬性引用齊全，Input、Filter chip 截圖正常 |
| R9 | 封面版號→v1.0.1｜2026-11-02；「新專案要改的地方」第 6 項→「04 Brand & Image 換 Logo、03 Icon 的 illustration/* 換成客戶插圖（名稱、比例不變）」；變更紀錄頂端新增 v1.0.1（R1～R8 摘要、bg/inverse 正式採用），v1.0.0 原文保留 | 文字區段樣式維持單一 Text Style；封面高度隨內容 1156→1412，截圖版面正常 |
| R10 | 重跑門檻並用 Figwright 抽查 | 見下表 |

### 驗收門檻（R10）
| 門檻 | 結果 | 工具 |
|---|---|---|
| 遠端元件 | 0（元件庫 707 個實例、Mockup 94 個實例；元件定義 0 個遠端） | use_figma |
| 外部變數／外部別名 | 0／0（元件庫 130 個綁定變數、231 個本地變數；Mockup 49 個） | use_figma |
| 外部樣式 | 0（元件庫 27 個、Mockup 10 個） | use_figma |
| 業務字樣 | ⚠️ 詞表內 0（文字、圖層名、說明、屬性名、屬性預設、變體值；詞表含「行政」），**但詞表不完整，見下方更正** | use_figma |
| 主元件間距／內距／圓角未綁 | 0（含換行用的 counterAxisSpacing） | use_figma |
| 顯示文字≠屬性值 | 0（元件庫 302 個屬性綁定、Mockup 24 個） | use_figma |
| R1、R5、R6、R8、R7 抽查＋截圖 | 與寫入一致 | Figwright |

### 與決定表不同、決定表沒列到的事
1. **R2 多出 2 處**：Select 展開狀態的 4 個選項是實例，其中「刑事」「行政」是覆寫、「民事」走預設值，決定表只列了主元件文字，已一併換掉。
2. **R3 數字和 lead 抽查不同**：抽查寫「368 處 0 值未綁」，本次同範圍（主元件、不含實例內部）掃到 144 個節點／838 個屬性 0 值未綁＋25 個非 0 屬性（Guide 24、header 1），差異原因不明（推測計法不同）。以本次掃描定義為準，修後重掃 0；另有 1 處換行用的 counterAxisSpacing（Filter footer `9879:1174`）原掃描未含，已補。
3. **R4 最後放到 2016**：決定表寫「放大 Section 或重排」，先放到 1732（容得下 Guide），R7 外框 1920 寬加入後再放到 2016。
4. **R8「6 個」＝ 9 個變體**：決定表 U3 說「全部補齊」，Checkbox、Radio、Choice card 的 Selected 兩值都補。Choice card 既有 Hover 只有未選中（2026-10-30 決定）沒有動。
5. **驗收工具要先對時**：Figwright 第一次讀到修正前內容（Toast 沒有 Message、table/cell 還是「內容」），使用者重開檔案後探針對上才開始驗收（Skill §10 過期情況）。
6. **TXTMISMATCH 檢查的盲點**：只比「已綁屬性的圖層」，抓不到「圖層根本沒綁」（R1 就是這種）。本次補了覆蓋度檢查（每個變體的每個 TEXT 屬性有沒有圖層綁到）：Guide 缺口已消除；其餘 41 個缺口變體（Input、Textarea、Select、Date range、Time、Load more、Nav bar、table/cell）多半是該狀態不顯示該圖層（例：Default 沒有錯誤訊息圖層），未逐一確認，🔎。

### 新發現（未修，待使用者決定）
| # | 項目 | 狀態 | 說明 |
|---|---|---|---|
| N1 | User menu 的 `Unit`（原「單位」）TEXT 屬性沒有任何圖層綁定 | ⚠️ P3 | 單位 Badge 的文字來自巢狀 Badge 實例自己的 Label 屬性，改 Unit 不會改畫面；全檔 0 個 User menu 實例，目前沒有實際影響 |
| N2 | table/cell 12 個變體中 2 個沒有綁 `Content` | 🔎 | 修正前就是 10／12；可能是 Tag、Action 類型用巢狀元件而刻意不綁，未確認 |
| N3 | Mockup 範例 Section 的桌機畫面沒有放 `desktop/chrome` | 🔎 | 手機畫面有放 mobile/chrome，桌機範例只有 header；是否要放進範例由使用者決定 |

> 工具備註：shell 連不到 www.figma.com（截圖網址下載被代理拒絕），截圖改用工具的 base64 回傳。

### 更正（2026-11-02，代表頁面實測時發現）
上表「業務字樣 0」只在驗收用的詞表範圍內成立。詞表（民事、刑事、行政、研究單位、合約、案件、慈濟、法務、欣晨、快遞、例稿）沒有涵蓋 header 導覽項的舊客戶字樣（管理中心、法遵通報、商標授權、內部控制制度、政策專區）和 table 範例資料的真實案名與人名（新莊環保站場地租賃案、林佳慧、CR-2026-0012）。實測時把全頁文字列出來才發現。v1.0.1 封面與 `開工必讀.md` 寫的「業務字樣 0」應讀作「詞表內為 0、G1／G2 待處理」，處理方式見 `docs/公版實測_v1.0.1/缺口表.md`。之後字樣檢查改成列出全檔不重複文字逐一過目，不只用詞表。
