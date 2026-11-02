# TASK_SPEC｜Figma 公版 v1.0.0 二次審查（Codex，唯讀）

撰寫：Claude（lead，Opus），2026-11-02。依 Skill `mingchang-uiux-workflow` v2.5.0 §4 QA 第 2 步、§11「Codex as reviewer」。
使用者 2026-11-02 決定：新專案試跑之前，先由 Codex 唯讀審一次公版；審查檔放在本 repo 本資料夾。

**你是審查員，不是執行者。** 整個任務只讀 Figma、只寫一個檔：同資料夾的 `REVIEW_公版v1.0.0.md`。
規格沒寫到、或與 Figma 現況不符：寫進 REVIEW 的「需要決定」，不要自己補，也不要改任何東西。

## 開工順序
1. 讀 Skill 正本：**本 repo 的** `skills/mingchang-uiux-workflow/SKILL.md`（重點 §4、§6、§9、§10），在 REVIEW 開頭記下讀到的 `metadata.version`。本 repo 就是 GitHub 正本 `TIMERN0803/mingchang-uiux-workflow`，啟動檔開 Codex 前已同步到 GitHub main，所以讀本機這份就等於讀正本；repo 是私人的，不要另外用網址讀 GitHub（會 404）。
2. 讀同資料夾 `QA_REPORT.md`（檢查者的回報，就是你要審的對象）。
3. 讀本檔「相關決定段落」。
4. 做「連線檢查」→「試做項目」→ 逐列審查 → 補充 → 寫 REVIEW。

## 本任務工具（優先於任何預設）
- **只用 Figwright 的讀取工具。** 檢查者用的是官方 Figma MCP `use_figma`；你用不同工具，審查才有意義。**不要呼叫 `use_figma`**（也避免用掉使用者的官方額度）。
- 允許（依用途；名稱以連線時工具清單為準，Skill §10）：`ping`、`use_file`、取得頁面清單、design-context 讀取（`minimal`／`compact`／`full`）、取得單一或多個節點資訊、本地元件清單、元件掃描、元件 API／屬性、變數定義、樣式清單、token 對照、圖示對照、字型清單、截圖（只回傳、不存檔）、`search_nodes`、`scan_text_nodes`、`scan_nodes_by_types`。
- **禁止**：任何建立、修改、刪除、移動、改名、綁定、匯入、匯出到檔案、`batch`、截圖存檔類工具；發 Figma 留言；執行 git。
- 呼叫預算：Figwright 讀取 **120 次**；到 132 次（+10%）先停，把已完成的部分寫進 REVIEW 並註明停在哪。
- `scan_text_nodes`、`search_nodes` 一定要用 Section `root` 限定範圍（Skill §10：整頁掃描一張畫面就約 90k 字元）。

## 連線檢查（Skill §10，先做完才開始審）
1. `ping`。沒連上 → 停，REVIEW 寫「Figwright 未連線」，請使用者打開 Figma 桌面 App 的 Figwright 外掛。外掛說版本過舊 → 停，請使用者更新。
2. `use_file` 指定公版檔（使用者可能同時開著其他客戶檔）。Figwright 回傳的 fileKey 可能是 null，屬正常；以檔名＋頁面 ID＋探針三項確認是同一個檔。
3. 確認檔名是 `公版_UI設計系統`，頁面清單與下方「參數速查」一致。
4. 探針：讀封面的版號文字節點 `11025:4`（在封面 frame `11025:2` 內），文字開頭應為 `v1.0.0｜2026-10-30`。**不要對頁面 ID 呼叫節點讀取**（整頁讀取會逾時，第 1 次審查就是卡在這裡）。逾時重試一次；再逾時改讀它的父層 `11025:5`（depth 1）；仍不行 → 停，請使用者重新開檔。

## 試做項目（先做這一項，確認讀取大小）
- `03 Icon` Section `9287:5696` 用 design-context `compact`、depth 2 讀一次，記下回傳大小與圖示數。若逾時（約 10 秒）重試一次，再不行就改 depth 1，不要迴圈。

## 參數速查（照抄，不要重打）
```
fileKey: bzyf0LxwyKTNvSVtd5jpcL
檔名: 公版_UI設計系統（Figma「公版」專案；Figwright 回傳 fileKey 可能是 null）
封面: frame 11025:2｜版號文字 11025:4（探針）｜命名契約 11025:10｜新專案要改的地方 11025:17｜變更紀錄 11025:20
頁面:
  00 封面          6539:6487
  ❖ 元件庫         9169:1260
  ✨ Mockup        11011:1453
  📐 需求來源      11011:1454
  🎯 風格提案      11011:1455
  📦 Archive       11011:1456
元件庫 Section（2026-11-02 由 lead 讀 metadata 取得）:
  01 Color                  9302:1158   (0,0)        4788×1950
  02 Typography             9302:1159   (4852,0)     1128×1950
  03 Icon                   9287:5696   (6044,0)     912×1950
  04 Brand & Image          11023:1055  (0,2014)     600×4582
  05 Button                 9287:5698   (664,2014)   1223×4582
  06 Input                  9287:5699   (1951,2014)  1700×4582
  07 Selection & Tag        9287:5700   (3715,2014)  1144×4582
  08 Feedback & Popup       9287:5701   (0,6660)     2791×5114
  09 Navigation & Layout    9287:5702   (2855,6660)  4173×5114
  10 List & Card 基礎       9287:5703   (0,11838)    992×2026
  11 Table & Card｜共用     9287:5704   (1056,11838) 1488×2026
  20 單元元件｜〈單元〉     11023:1522  (2608,11838) 816×2026
  90 不需開發（展示用）     9413:741    (3488,11838) 1208×2026
```

## 相關決定段落（Codex 讀不到 Claude Project 與 Claude Docs，需要的都在這裡）
出處：方案文件「跨專案工作流優化方案（慈濟 × 欣晨）」第 2-3、3 節，使用者 2026-10-30 確認。

**已決定的衝突**
- 衝突 5：公版**基礎元件**屬性用英文（`Type`／`Size`／`State`／`Device`、`Show X`），**單元元件**用中文。
- 衝突 6：公版狀態值一律 `Disabled`、`Focus`；PM 用詞寫在元件說明。
- 衝突 7：Semantic 用慈濟架構（`bg`／`text`／`border`／`icon`／`ring`／`illustration`，含 Light／Dark 兩個模式），加欣晨的 `border-width` 與 `layout offset`。
- 衝突 11：每個新專案 Duplicate 公版，不發佈 Team Library（所以公版內不能有遠端元件）。

**公版條目 F1～F12（摘要）**
- F1 公版不屬於任何客戶；不帶舊客戶的元件、網域、樣本資料。
- F2 封面寫「命名契約」：軸名與值、Boolean、元件名格式。
- F3 四個變數集合：Primitives（換色只改這層）→ Semantic（Light／Dark）→ size（`spacing/0` 起、`rounded/none`、border-width、layout offset）→ font；**全部預填說明、Code syntax、scopes**（Skill §6：不得用 ALL_SCOPES）。
- F4 05～11 區放跨專案基礎元件，全部符合元件庫契約：Hover／Disabled 變體、Focus 用全域 ring、開關用 Boolean、說明寫好。清單：
  - 05 Button：Button 類型×尺寸×State、Icon button
  - 06 Input：Input、Textarea、Select＋option、Date picker、Date range、Time、Upload、File item、Link item
  - 07 Selection & Tag：Checkbox、Radio、Switch、Choice card、Badge、Chip、未讀數
  - 08 Feedback & Popup：Modal（S 480／M 640／L 1040／Mobile 335，Content Slot）、Drawer、Toast、Notice、Tooltip、List feedback、Loading、Load more
  - 09 Navigation & Layout：header（PC／Mobile）、Sidebar、Nav bar、Nav menu、Nav tab、Breadcrumb、Page header、Title/內頁、Filter bar、User menu
  - 10 List & Card 基礎：table/cell、card/field、card/note、分組小標
  - 11 Table & Card｜共用：title／list／card 元件組，各放一個範例單元變體
  - 90 不需開發：Guide/頁面名稱、手機外框、瀏覽器外框
- F5 分區：01～11 基礎（含 04 Brand & Image）、20～49「單元元件｜〈單元〉」、90 不需開發；預留號段。
- F6 分區排列：整頁拼成矩形、同列等高、區塊間 64、內距 48、內容 y＝160，組與組之間 80。
- F7 Mockup 頁放一個範例 Section：格線 W x＝200＋2575n、M＝W＋2060；`Guide/頁面名稱` 類型＝單元／組別／情境三個變體；命名 `W_單元_NN 情境_狀態`。
- F8 固定頁面：00 封面（版本、命名契約、改動清單）、❖ 元件庫、✨ Mockup、📐 需求來源、🎯 風格提案、📦 Archive。
- F9 圖示預設 Lucide 1.5px；一律 `icon/<名稱>`，顏色綁 icon semantic。
- F10 手機與瀏覽器外框是公版本地元件、網址中性；遠端元件掃描＝0。
- F11 封面「新專案要改的地方」：Duplicate 改檔名「客戶_專案_年」；Primitives 換品牌色階（Semantic 名稱不動）；font 換字型（Text Style 名稱不動）；size 改值不改名；圖示同名取代；04 換 Logo 與插圖；不需深色就刪 Dark 模式；外框網址改中性或本案網域；風格差異只改主元件；依單元新增「2N 單元元件｜〈單元〉」；跑遠端掃描＝0 並把 file key、頁面 ID 填進 repo 現況卡。**不要改**：變數與樣式名稱、屬性軸與值、分區編號、`Guide/頁面名稱`。
- F12 公版有版號與變更紀錄（封面）。

**Skill 規則（審查時套用，原文在 SKILL.md）**
- §4 證據：「不存在／找不到」要兩種不同方法都同意才算 ❌，否則最多 🔎；`search_nodes` 只比對圖層名、不比對文字內容。「可見」＝ visible 為 true、opacity > 0、所有祖先可見。覆寫問題要對照實例自己的主元件，先讀它目前的屬性值；只看覆寫清單最多 🔎。
- §6 元件庫兩段檢查：**規則面**（token、樣式、命名、預設圖層名 `Frame 123`、說明、scopes、重複元件、未使用元件、孤兒實例）、**用法面**（遠端／外部元件與其中的文字、出錯的元件組、與決定矛盾的說明、用覆寫而非變體表現狀態）。
- §6 Tokens：間距、內距、圓角、顏色、文字樣式在建立時就綁定；SLOT 與 SLOT 內的 frame 也要綁；每個文字圖層都用 Text Style。

## 0. 範圍
- 公版檔全部 6 頁；重點是 ❖ 元件庫的 13 個 Section 與 00 封面。
- 不審：慈濟、欣晨原檔（不要開）；方案文件本身的對錯。

## 1. 逐列審查（REVIEW「逐列」表，一列對一個 QA_REPORT 的 Q1～Q14、D1～D6）
每列寫：判斷（成立／部分成立／不成立／證據不足）、證據（節點 ID、讀到的值、用的工具與參數）、建議嚴重度（P0～P3）、修法風險。
- Q1～Q3 遠端元件／外部變數／外部樣式：用元件掃描與元件清單看有沒有非本地主元件；變數定義與樣式清單看有沒有來自其他檔案的。數量對不上 696／94 時寫出你數到的數與計數範圍（哪些頁、是否含 Archive）。
- Q4 客戶字樣：各 Section 用 `scan_text_nodes`（限定 root）抽查文字內容，另讀元件說明；至少搜尋「慈濟」「欣晨」「iTrade」「復華」以及網址樣式（`.com`、`.tw`、`www.`）。只能抽查時寫明抽了哪些 Section。
- Q5 顯示文字≠屬性值：每個有 TEXT 屬性的元件組抽 2 個實例，比對顯示文字與屬性值；抽查無說明的元件。
- Q6～Q8：對照 F8、F5、F6、F9（F6 間距可由參數速查的座標計算，也請讀 Section 內第一個子層的 y 確認 160）。
- Q9 變數：每個集合的模式、命名是否符合衝突 7；抽查各集合的說明、Code syntax、scopes 是否齊全，有沒有 ALL_SCOPES；`spacing/0`、`rounded/none` 是否存在。
- Q10 命名契約：05～11 區每個元件組的屬性軸名與值是否符合衝突 5、6（`State` 值是 `Disabled`／`Focus`，不是 `Disable`／`Focused`）；有沒有 `Property 1`、`Variant4`。
- Q11：F4 清單逐項對照是否存在（「找不到」要兩種方法）；重建的 18 個元件抽 5 個看 token／Text Style 綁定與圖層命名。
- Q12～Q14：Mockup 範例 Section 是否符合 F7；封面內容是否涵蓋 F2、F11、F12。
- D1～D6：判斷是否合理、是否違反任何已決定事項；需要使用者決定的寫進「需要決定」。

## 2. 補充（檢查者可能漏掉的）
依 Skill §6 兩段檢查，每個 Section 至少看一次；找到的寫進 REVIEW「補充」表。不要為了湊數量製造問題（Skill §2）。

## 3. 不做
- 不改 Figma 任何東西（包括「順手」修正）。
- 不改 `QA_REPORT.md`、`TASK_SPEC.md` 或本 repo 任何其他檔案；不執行 git。
- 不發 Figma 留言。
- 不開慈濟、欣晨或其他客戶檔。

## 4. 交付
- 只寫 `docs/公版審查_v1.0.0/REVIEW_公版v1.0.0.md`（同資料夾已有骨架，照骨架填）。
- 開頭記：Skill 版本、Figwright 版本、開始／結束時間、呼叫次數（失敗次數與原因）、截圖張數。
- 寫完就停，告訴使用者 REVIEW 已完成。之後由 lead 用不同工具（use_figma）抽查你所有成立的項目與「找不到」類判斷，再請使用者決定。

## 驗收紀錄
（lead 抽查後寫在這裡：採用、不採用的列，修正項以 R1、R2… 編號）

- 第 1 次（2026-11-02 11:16～11:19，`REVIEW_公版v1.0.0_第1次_連線未通過.md`）：停在連線檢查，0 項實質審查。原因與修正：① 規格要 Codex 用網址讀 GitHub 正本，私人 repo 回 404 → 改讀本 repo（啟動檔已同步）；② 規格寫的檔名多了 `00_` → 使用者決定以 Figma 實際檔名「公版_UI設計系統」為準，文件全部改正（範本 v2.0.2）；③ 探針對頁面 ID 讀取逾時 → 改讀文字節點 `11025:4`。RQ-3（D6 瀏覽器外框）留到第 2 次審查完一起請使用者決定。
- 第 2 次（2026-11-02 11:30～11:38，`REVIEW_公版v1.0.0.md`）：完成，未超預算（106／120）。lead 用 use_figma 抽查結果見 `QA_REPORT.md`「二次審查與 lead 抽查」；採用 RV-1、RV-2、RV-4～RV-7、D6，不採用 RV-3；RQ-1～RQ-3 交使用者決定 → `決定表.md` U1～U4、修正 R1～R10。
