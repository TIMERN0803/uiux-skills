# TASK_SPEC｜Figma 公版 v1.1.0 二次審查（Codex，唯讀）

撰寫：Claude（lead，Opus 5.5），2026-11-05。依 Skill `mingchang-uiux-workflow` v2.10.0 §4 QA 第 2 步、§11「Codex as reviewer」，建置計畫 `docs/公版v1.1.0建置/建置計畫.md` 批 7 第 2 步。
使用者 2026-11-05 決定：v1.1.0 已升版，下個新專案開案前由 Codex 唯讀複查一次；2026-11-06 在公司 Mac 執行。

**你是審查員，不是執行者。** 整個任務只讀 Figma、只寫一個檔：同資料夾的 `REVIEW_公版v1.1.0.md`。
規格沒寫到、或與 Figma 現況不符：寫進 REVIEW 的「需要決定」，不要自己補，也不要改任何東西。

## 開工順序
1. 讀 Skill 正本：**本 repo 的** `skills/mingchang-uiux-workflow/SKILL.md`（重點 §4、§5 Type and spacing、§6、§9、§10），在 REVIEW 開頭記下讀到的 `metadata.version`。本 repo 就是 GitHub 正本，啟動檔開 Codex 前已同步到 main；repo 是私人的，不要用網址讀 GitHub（會 404）。
2. 讀同資料夾 `QA_REPORT.md`（檢查者的回報，就是你要審的對象）。
3. 讀 `docs/公版v1.1.0建置/批7_紀錄.md`（第三節寫入內容、第五節掃描、第八節問題）；需要時用 `rg` 查批 0～6 紀錄，不要整份讀。
4. 做「連線檢查」→「試做項目」→ 逐列審查 → 補充 → 寫 REVIEW。

## 本任務工具（優先於任何預設）
- **只用 Figwright 的讀取工具。** 檢查者用的是官方 Figma MCP `use_figma`；你用不同工具，審查才有意義。**不要呼叫 `use_figma`。**
- 允許：`ping`、`list_files`、`use_file`、頁面清單、design-context 讀取（`minimal`／`compact`／`full`）、節點資訊、本地元件清單、元件掃描、元件 API、變數定義、樣式清單、token 對照、圖示對照、字型清單、截圖（只回傳、不存檔）、`search_nodes`、`scan_text_nodes`、`scan_nodes_by_types`。
- **禁止**：任何建立、修改、刪除、移動、改名、綁定、匯入、匯出到檔案、`batch`、`design_diff`（會在使用者電腦寫基準檔）、截圖存檔類工具；發 Figma 留言；執行 git。
- 呼叫預算：Figwright 讀取 **150 次**；到 165 次（+10%）先停，把已完成的部分寫進 REVIEW 並註明停在哪。
- `scan_text_nodes`、`search_nodes` 一定要用 Section 或畫面 `root` 限定範圍。**展示 Section 有 2 萬多個節點，不要整個 Section 掃**，改用下面「參數速查」的代表畫面逐張掃。
- 上次（v1.0.0）的經驗：`get_variable_defs` 不回傳變數說明，讀不到就寫「證據不足」，不要推測。

## 連線檢查（Skill §10，先做完才開始審）
1. `ping`。沒連上 → 停，REVIEW 寫「Figwright 未連線」，請使用者打開 Figma 桌面 App 的 Figwright 外掛。
2. `list_files` → `use_file` 指定公版檔（使用者可能同時開著客戶檔；**只能讀公版**，不要讀其他檔）。fileKey 可能是 null，屬正常；以檔名＋頁面 ID＋探針確認。
3. 確認檔名是 `公版_UI設計系統`，頁面清單與「參數速查」一致。
4. 探針：讀文字節點 `11025:4`，開頭應為 `v1.1.0｜2026-11-05`。不要對頁面 ID 呼叫節點讀取（會逾時）。逾時重試一次；仍不行 → 停，請使用者把公版切到前景（背景分頁會讓 Figwright 逾時，F5）。

## 試做項目（先做這一項，確認讀取大小）
- `03 Icon` Section `9287:5696` 用 design-context `compact`、depth 2 讀一次，記下回傳大小與圖示數（應為 55 個 icon、12 個 illustration）。逾時重試一次，再不行改 depth 1。

## 參數速查（照抄，不要重打）
```
fileKey: bzyf0LxwyKTNvSVtd5jpcL
檔名: 公版_UI設計系統
封面頁 6539:6487｜版號 11025:4（探針）｜頁面說明 11025:7｜命名契約 11025:10｜新專案要改的地方 11025:17｜變更紀錄 11025:20
頁面: 00 封面 6539:6487｜❖ 元件庫 9169:1260｜✨ Mockup 11011:1453｜📐 需求來源 11011:1454｜🎯 風格提案 11011:1455｜📦 Archive 11011:1456
元件庫 Section:
  01 Color 9302:1158｜02 Typography 9302:1159｜03 Icon 9287:5696｜04 Brand & Image 11023:1055
  05 Button 9287:5698｜06 Input 9287:5699｜07 Selection & Tag 9287:5700｜08 Feedback & Popup 9287:5701
  09 Navigation & Layout 9287:5702｜10 List & Card 基礎 9287:5703｜11 Table & Card｜共用 9287:5704
  12 Chart & Statistic 11163:3423｜20 單元元件｜〈單元〉 11023:1522｜90 不需開發（展示用） 9413:741
展示 Section: 11173:1183（66 張，W 43、M 23）
批 7 動到的主元件:
  Image preview 11156:3392｜Checkbox 9170:1426｜Radio 9170:1452｜Select/option 9328:531｜Tree node 11154:3080
  Steps 11136:2357｜card/field 11023:1199｜Filter bar 9879:1192｜Slider 11157:3579
  Calendar/event 11124:1658｜Calendar/day-cell 11124:1767｜illustration/Failure 11133:2188｜Stat group 11235:4347
  Label=Left 9 組: Input 9170:1336｜Textarea 9170:1368｜Select 9170:1400｜Date range 9253:1557｜Time 11023:1147
                   Input number 11150:2995｜Combobox 11152:3490｜Cascader 11153:3279｜Tree select 11155:3604
展示代表畫面（掃文字、截圖用）:
  W S01 登入 11247:8299｜W S03 列表預設 11179:4776｜W S05 圖片預覽 11245:8011｜M S05 預設 11242:7203
  W S06 新增空白 11255:9892｜W S07 步驟 2 錯誤 11256:11303｜W S09 角色權限 11260:14726｜W S12 區塊載入 11267:16836
```

## 0. 範圍
- 公版檔 6 頁；重點是 ❖ 元件庫 14 個 Section、展示 Section、00 封面。📦 Archive 只看有沒有遠端元件與業務字樣。
- 不審：客戶檔（不要開）；Skill 本身的規則對錯。

## 1. 逐列審查（REVIEW「逐列」表，一列對一個 QA_REPORT 的 Q1～Q15、D1～D8）
每列寫：判斷（成立／部分成立／不成立／證據不足）、證據（節點 ID、讀到的值、用的工具與參數）、建議嚴重度（P0～P3）、修法風險。
- Q1～Q3：元件掃描＋本地元件清單看有沒有非本地主元件；變數定義與樣式清單看有沒有其他檔案來的。數量和檢查者不同時寫出你數到的數與範圍。
- Q4：各 Section 與代表畫面用 `scan_text_nodes`（限定 root），至少搜尋「慈濟」「欣晨」「萬事通」「iTrade」「復華」「行政」「法務」與網址樣式（`.com`、`.tw`、`www.`、`http`）；中性範例網域 example.com 不算。
- Q5：每個有 TEXT 屬性、且在展示畫面有實例的元件組抽 2 個實例，比對顯示文字與屬性值。
- Q6：**這一列請特別看**（檢查者補綁後沒重掃）：10 區 card/field 的 `label-wrap`、12 區 Stat group `Layout=List` 底下的框，間距、內距、圓角是不是都綁了 token；再抽 5 個批 3～5 新增的元件。
- Q7、Q8、Q9：抽查 03、06、07、09、12 區。
- Q10：對照 `docs/公版缺口盤點_2026-11-02/缺口盤點.md` 的 G01～G44 逐項看是否存在（「找不到」要兩種方法都同意才算 ❌）。
- Q11～Q13：展示 Section 的排列、Guide 文字與畫面名稱是否一致；封面文字；代表畫面裡可見的 12 字文字是不是只剩例外。
- Q14：對照 `批7_紀錄.md` 第三節，讀主元件與代表畫面確認每項還在（截圖每組一次）。
- Q15：抽查批 1、批 5、批 7 新增的變數（`chart/1～6`、`chart/compare`、`bg/overlay-strong`、`illustration/danger/*`）的 scopes 與 Code syntax。
- D1～D8：判斷是否合理、是否違反已決定事項（下方「相關決定段落」、Skill §5）；需要使用者決定的寫進「需要決定」。

## 2. 補充（檢查者可能漏掉的）
依 Skill §6 兩段檢查（規則面、用法面），每個 Section 至少看一次；展示畫面看固定框架是不是實例（不是手做 frame）、有沒有被裁切的文字。找到的寫進 REVIEW「補充」表，編號 RV-1 起。不要為了湊數量製造問題（Skill §2）。

## 相關決定段落（Codex 讀不到 Claude Project，需要的都在這裡）
- 公版不屬於任何客戶；新專案 Duplicate，不發佈 Team Library，所以不能有遠端元件。
- 基礎元件屬性用英文（Type／Size／State／Device、`Show X`），單元元件用中文；狀態值一律 `Disabled`、`Focus`。
- 只新增元件、變體與 token，不改既有變數名、樣式名、屬性軸與值、分區編號、`Guide/頁面名稱`（建置計畫原則，F11「不要改」）。
- B2：輸入類加新軸 `Label=Top/Left`，既有實例維持 Top。
- 版面（Skill v2.10.0 §5 Type and spacing）：內文 16；14 只給說明、時間、標籤、輔助文字；12 只給 Badge 計數；表格維持 14／48。卡片標題 18 Bold、頁面標題 W 24／M 20 Bold。
- 公版密度（不進 Skill）：Badge 高 24、Page state 插圖 120、header 高 56。
- 批 7 使用者決定 S68～S80：見 `批7_紀錄.md` 第一節。

## 3. 不做
- 不改 Figma 任何東西（包括「順手」修正）。
- 不改 `QA_REPORT.md`、`TASK_SPEC.md` 或本 repo 任何其他檔案；不執行 git。
- 不發 Figma 留言；不開客戶檔。

## 4. 交付
- 只寫 `docs/公版審查_v1.1.0/REVIEW_公版v1.1.0.md`（同資料夾已有骨架，照骨架填）。
- 開頭記：Skill 版本、Figwright 版本、開始／結束時間、呼叫次數（失敗次數與原因）、截圖張數。
- 寫完就停，告訴使用者「審查完成，請輸入 /quit 關閉，啟動檔會自動上傳」。之後由 lead 用 use_figma 抽查所有成立項與「找不到」類判斷，再請使用者決定。

## 驗收紀錄
- 第 1 次（2026-11-06 10:01～11:57，公司 Mac，`REVIEW_公版v1.1.0.md`）：完成，Figwright 89／150 次，中斷 2 次（10:1x 讀展示 Section Guide 群後；使用者貼續作限制後完成）。lead 用 use_figma 抽查結果與修正見 `QA_REPORT.md`「二次審查與 lead 抽查」：採用 RV-1～RV-5（`決定表.md` U1～U5），ND-5、ND-6 以第二種方法結案。
- 規格改進（下次審查沿用）：展示 Section 不要讀 Guide 群；`get_nodes_info` 一次最多 5 個節點；空陣列要第二種方法；公版要在 Figma 前景（W44）。
