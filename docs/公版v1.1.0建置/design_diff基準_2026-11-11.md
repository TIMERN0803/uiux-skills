# design_diff 基準重建｜Figma 公版 v1.1.0（個人帳號新檔）

- 日期：2026-11-11 14:00～14:12（台北時間）；lead：Claude（Opus 5.5）；Skill：mingchang-uiux-workflow v3.1.0＋mingchang-figma-tooling v1.1.0（GitHub 正本）
- 對象：file `g65sU9xxyaPMrI8yqHsVQZ`（公版_UI設計系統，個人帳號），❖ 元件庫 `9169:1260`；元件組清單照 `docs/公版元件清單_v1.1.0.txt`
- 範圍：**只讀**。只用 Figwright 讀取工具與 `design_diff`（不改 Figma）；公版沒有被修改
- 依據：figma-tooling §1（連線與綁定）、§3（`design_diff` 給主元件變更用）

## 結論

1. **107 個主元件的基準已在新檔重建**：88 個元件組＋19 個獨立元件（清單裡 icon／illustration 67 個不建，使用者決定；換圖示用讀回＋截圖驗證，§3）。
2. 存放位置：**iMac（`imac-sam-local`）**的 `/Users/sam/Projects/.figwright/snapshots/`，檔名是節點 ID（例：`9170-1304.json`）。之後一律帶 `rootDir: /Users/sam/Projects`（Figwright 預設工作目錄是 `/`，不帶會失敗，這次第一次呼叫又遇到）。
3. 新建時間 2026-11-11 06:08:30～06:10:28Z（台北 14:08～14:10），107 個都是 `baseline-created`。抽查 5 個（Button、Image upload、header、Badge/count、Stat group）再比對都是 `no-changes`。
4. **舊基準沒有刪除**：使用者在終端機把整個資料夾改名為 `/Users/sam/Projects/.figwright/snapshots_舊檔基準_至2026-11-11/`（含批 0～6 對舊檔 `bzyf0LxwyKTNvSVtd5jpcL` 存的基準）。新檔與舊檔的節點 ID 相同、檔名沒有 file key，舊基準留在原處會跟新基準撞名，所以分開放。
5. **另一台電腦還沒建**（F6：基準各台電腦各一份）。在那台改公版主元件前，要先在那台照本紀錄重建（開工必讀待辦已列）。

## 一、連線與綁定（§1）

| 步驟 | 結果 |
|---|---|
| `ping` | Figwright v0.7.0（follower），plugin 連線；目前頁 00 封面 |
| `list_files` | 3 個檔：公版_UI設計系統（routed、bound）、萬事通 客製化行銷系統、雪物嚴選。後兩個沒有讀寫 |
| `use_file`（sessionId `id-mwbi8pe7-8q2z35b4`） | 綁定公版 |
| `get_pages` | 00 封面／❖ 元件庫／✨ Mockup／📐 需求來源／🎯 風格提案／📦 Archive，正確 |
| 探針 `get_nodes_info` Badge/count `11020:968` | 讀到元件、綁定與屬性引用，節點讀取正常；公版在前景（W44） |
| 重建前再 `list_files` | 仍綁公版 |

## 二、過程

1. 第一次 `design_diff` 沒帶 rootDir → `ENOENT: mkdir '/.figwright'`。改帶 `/Users/sam/Projects`。
2. 先用 `update` 跑 8 個（比對後覆蓋，使用者決定）：舊基準確實在這台 iMac，但都是批 0～4 不同時間點存的，差異大多是之後各批的修改（新增變體、X1 `Vector`→`path`、新檔的元件與樣式 key 換新），不是搬檔造成的。差異輸出每個 50～110KB，剩下 99 個照做會超出對話容量。

   | 元件 | 舊基準時間 | 新增／刪除／變更 |
   |---|---|---|
   | Button `9170:1304` | 2026-11-02 | 144／0／166 |
   | Icon button `11020:1091` | 2026-11-02 | 40／0／22 |
   | Input `9170:1336` | 2026-11-03 | 36／0／113 |
   | Textarea `9170:1368` | 2026-11-02 | 81／0／49 |
   | Select `9170:1400` | 2026-11-04 | 0／0／123 |
   | Date range `9253:1557` | 2026-11-04 | 0／0／213 |
   | File item `9170:1504` | 2026-11-02 | 24／0／25 |
   | Upload `9170:1496`、Badge/count `11020:968` | 沒有舊基準 | 新建 |

   刪除數都是 0。
3. 請求 `~/Projects/.figwright` 資料夾權限（想先把舊基準移到備份子資料夾）被系統擋下。使用者改選：自己在終端機把整個 `snapshots` 改名備份、建空的 `snapshots`。
4. 107 個不帶 `update` 重新呼叫，全部 `baseline-created`（等於確認新資料夾沒有殘留的舊基準）。第 2 步那 8 個的 `update` 結果跟著備份資料夾移走了，已用新建的取代。
5. 抽查 5 個再比對 → 都是 `no-changes`。

## 三、已建基準的主元件（107）

| Section | 數量 | 元件（ID） |
|---|---|---|
| 05 Button | 2 | Button `9170:1304`、Icon button `11020:1091` |
| 06 Input | 25 | Input `9170:1336`、Textarea `9170:1368`、Select `9170:1400`、Date range `9253:1557`、Upload `9170:1496`、File item `9170:1504`、Date picker/day `9319:380`、Date picker/nav `9319:405`、Date picker/title `9319:416`、Date picker/option `9319:425`、Date picker `9319:5484`、Select/option `9328:531`、Link item `9449:9705`、Time `11023:1147`、Select/tag `11150:2583`、Input number `11150:2995`、Combobox `11152:3490`、Cascader `11153:3279`、Tree select `11155:3604`、Image upload/item `11156:3312`、Image upload `11156:3313`（獨立）、Image preview `11156:3392`、Transfer/list `11157:3284`（獨立）、Transfer `11157:3342`（獨立）、Slider `11157:3579` |
| 07 Selection & Tag | 8 | Checkbox `9170:1426`、Radio `9170:1452`、Choice card `9170:1482`、Badge `9170:1474`、Filter chip `9203:714`、Switch `11020:949`、Switch field `11020:966`、Badge/count `11020:968`（獨立） |
| 08 Feedback & Popup | 18 | Modal `9275:1739`、List feedback `9203:834`、Load more `9203:811`、Filter page `9663:17920`（獨立）、Toast `11020:987`、Notice `11094:2964`、Tooltip `11020:1015`、Loading `11020:1020`（獨立）、Drawer `11095:2992`、Progress `11130:2106`、Menu item `11131:2125`、Menu divider `11131:2126`（獨立）、Dropdown menu `11131:2128`（獨立）、Dropdown button `11131:2270`、Popover `11132:2142`、Popconfirm `11132:2207`、Skeleton `11133:2211`、Page state `11134:2344` |
| 09 Navigation & Layout | 20 | Breadcrumb item `9203:673`、Breadcrumb `9203:695`、header `9315:697`、Nav item `9315:481`、Nav menu `9315:698`（獨立）、Nav tab `3137:2579`、Theme switch `9047:17843`、User menu `9459:770`（獨立）、Title/內頁 `9637:16577`、Page header `9654:16857`、Segmented tab `9203:723`、Segmented tabs `9209:756`、Filter bar `9879:1192`、Nav bar `11023:1237`、Sidebar `11098:3033`、Pagination/item `11135:2270`、Pagination `11135:2334`、Steps/item `11136:2312`、Steps `11136:2357`、Bottom action bar `11136:2402` |
| 10 List & Card 基礎 | 18 | table/cell `9282:1747`、card/note `11020:1025`（獨立）、Group header `11020:1050`、card/field `11023:1199`、List item `11113:1624`、Notification item `11114:1560`、Avatar `11115:1516`、Accordion `11117:1597`、Timeline item `11118:1631`、table/toolbar `11119:1549`（獨立）、table/column-option `11119:1610`、table/column-settings `11119:1627`（獨立）、table/batch-bar `11123:3407`、Calendar/event `11124:1658`、Calendar/day-cell `11124:1767`、Calendar view `11125:2248`、Tree node `11154:3080`、Tree `11154:3311` |
| 11 Table & Card｜共用 | 3 | table/title `9282:1804`、table/list `9282:2006`、card `11023:1358` |
| 90 不需開發（展示用） | 5 | Guide/頁面名稱 `9413:742`、mobile/chrome `11023:1277`（獨立）、mobile/chrome-2 `11023:1296`（獨立）、mobile/header group `11023:1333`（獨立）、desktop/chrome `11037:1009`（獨立） |
| 04 Brand & Image | 1 | Logo `11023:1057`（獨立） |
| 12 Chart & Statistic | 7 | Stat card `11163:4091`、Chart/legend item `11164:3463`、Chart/tooltip `11164:3464`（獨立）、Chart/plot `11164:3591`、Chart card `11165:3571`、Stat item `11235:4190`、Stat group `11235:4347` |

01 Color、02 Typography、20 單元元件 沒有元件；03 Icon 的 67 個 icon／illustration 不在本次範圍。

## 四、呼叫量

| 工具 | 次數 | 內容 |
|---|---|---|
| Figwright | 128 | ping 1、list_files 2、use_file 1、get_pages 1、get_nodes_info 1；design_diff 122（沒帶 rootDir 失敗 1、試跑 1、update 8、重建 107、抽查 5） |
| 遠端裝置 | 6 | get_device_info 1、device_list_dir 4（只看資料夾名稱）、資料夾權限請求 1（被擋） |

## 五、之後怎麼用

- 改公版既有主元件前，先對要動的主元件跑 `design_diff`（`rootDir: /Users/sam/Projects`，不帶 `update`）：應該是 `no-changes`；有差異代表本紀錄之後有人在對話外改過，要先停下來問（§3）。寫入後再比對，確認沒問題才 `update`。
- 新增的主元件第一次比對會是 `baseline-created`，照 §3 在寫入前先存。
- 換電腦：先確認那台的 `/Users/sam/Projects/.figwright/snapshots/` 有沒有這 107 個（檔名 `<節點ID 冒號改連字號>.json`）；沒有就照第三節清單重建，並在紀錄寫明是哪台電腦。
