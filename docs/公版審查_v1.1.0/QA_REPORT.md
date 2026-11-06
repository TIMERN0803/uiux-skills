# QA_REPORT｜Figma 公版 v1.1.0（檢查者：Claude＋use_figma）

撰寫：Claude（lead，Opus 5.5），2026-11-05。這是建置計畫批 7 第 1 步「腳本檢查」的結果，給 Codex 做第 2 步二次審查用。
來源：`docs/公版v1.1.0建置/批7_紀錄.md` 第五節（批末掃描）、第七節（截圖）與批 0～6 紀錄。腳本：`docs/公版v1.1.0建置/基準掃描.js`（use_figma，只讀，一個範圍一支）。
探針：封面版號 `11025:4` 開頭為 `v1.1.0｜2026-11-05`。

## 檢查項目

| # | 項目 | 檢查者的結果 | 範圍與方法 |
|---|---|---|---|
| Q1 | 遠端元件（含實例的主元件是遠端、找不到主元件） | 0 | 元件庫 14 個 Section＋展示 Section `11173:1183`；`getMainComponentAsync` 逐一讀 |
| Q2 | 外部變數 | 0 | 同上，所有 `boundVariables` 逐一確認是本地變數 |
| Q3 | 外部樣式 | 0 | 同上，fill／stroke／effect／grid／text style |
| Q4 | 業務字樣（客戶名、網域） | 0；例外是中性範例網址：06 區 Link item 9 處、90 區外框 10 處、展示 Section 153 處（桌機外框與 Link item 的 www.example.com，批 0 第二節已記） | 名稱、文字、元件說明、屬性預設值比對 21 個字詞 |
| Q5 | 實例顯示文字≠屬性值（TXTMISMATCH） | 0（比對 01～08 區 453、09～12 等 705、展示 3,891 處） | 有 TEXT 屬性的實例，逐一比對 |
| Q6 | 主元件間距／內距／圓角未綁 token（0 值與非 0 值） | 0（第一次掃到 64 處 0 值未綁：V25 新增的 `label-wrap` 16、Stat group `Layout=List` 48，已補綁 `spacing/0`、`rounded/none`；**補綁後沒有整區重掃**） | 主元件內非實例的 frame／component／slot |
| Q7 | 預設圖層名（`Frame 123`、`Vector`…） | 0（X1 把 03 圖示的 45 個 `Vector` 改名 `path` 後清掉） | 實例以外的節點 |
| Q8 | 實例裡手動隱藏、沒有屬性控制的圖層 | 0 | 同上 |
| Q9 | 文字沒套 Text Style | 3：90 區 Guide/頁面名稱三個變體的標題（96 Bold），使用者決定列例外（S80） | 實例以外的文字 |
| Q10 | 缺口盤點 G01～G44 都存在 | 依批 0～6 紀錄存在；**本批沒有逐項重讀** | 紀錄 |
| Q11 | 展示 Section | 66 張（W 43、M 23），由上到下依 S01～S13 排列，組間距 400；每組上方有組別、情境 Guide | 批 7 重排後讀回 |
| Q12 | 封面 | 版號 v1.1.0；命名契約補 3 條（`Label=Top／Left`、圖示內層 `path`、12 字級例外）；「新專案要改的地方」12 項；變更紀錄最前面是 v1.1.0 | use_figma 讀回（沒有截圖） |
| Q13 | 12 字級 | 展示 Section 可見的 12 只剩 Badge 計數、手機狀態列、圖表軸；元件庫另有圖片上傳縮圖內文字、Avatar 縮寫（使用者決定的例外，S76） | 批 7 改 Slider、月曆事件、更多為 14 後未重數 |
| Q14 | 批 7 修正生效 | V18 燈箱 88%、V19 勾選框對齊、V20 步驟說明、V21 星號跟著文字、V22 S12 全骨架、V25 標籤對齊、Filter bar 換行、Failure 紅色：Figwright 截圖 8 張畫面＋5 個元件都通過 | `批7_紀錄.md` 第七節 |
| Q15 | 新增變數（批 1～7） | 都填了說明、Code syntax（WEB `var(--…)`）、scopes（沒有 ALL_SCOPES） | 建立時寫入，批 7 的 4 個寫入時讀回 |

## 檢查者自己知道的限制

- Q6 補綁後沒有整區重掃，只看了補綁腳本的回傳與 Stat group 的 design_diff。
- Q10、Q15 依紀錄，沒有在本批重讀。
- design_diff 抓不到換文字樣式、換巢狀實例的主元件（W40、W42），這兩類只靠讀回與截圖。
- 📦 Archive、📐 需求來源、🎯 風格提案三頁沒有掃。

## 檢查者的決定項（請判斷是否合理、是否和已決定事項矛盾）

| # | 決定 | 出處 |
|---|---|---|
| D1 | 燈箱遮罩新增 `bg/overlay-strong`（88%），彈窗遮罩 `bg/overlay` 維持 48%／64% | S68 |
| D2 | Checkbox、Radio 左右內距 0、上下 8；Select/option、Tree node 裡絕對位置的勾選框 x 補 8 | S69 |
| D3 | `Label=Left` 標籤文字 HUG＋最大寬 117，必填星號跟著文字 | S71 |
| D4 | M card/field 標籤包進 `label-wrap`，上內距 `spacing/0-5` | S73 |
| D5 | Filter bar `Full/PC/No`：欄位組不換行（最小寬 1048），寬度不夠時整組按鈕換到下一列靠右 | S75 |
| D6 | 12 字級例外：Badge 計數、手機狀態列、圖表軸、圖片上傳縮圖內文字、Avatar 縮寫、Guide 標題 | S76、S80 |
| D7 | `illustration/danger/*`：light red/100（Dark red/200）、main red/600、accent red/700 | S77、S78 |
| D8 | 展示 Section 依 S01～S13 重排，組間距 400 | S79 |

## 二次審查與 lead 抽查

2026-11-06，lead（Claude Opus 5.5）用 use_figma 抽查 `REVIEW_公版v1.1.0.md`（Codex＋Figwright，89 次、中斷 2 次後完成）。

| # | Codex 的判斷 | lead 抽查（use_figma） | 採用 |
|---|---|---|---|
| RV-1 | 48 個元件組外框圓角 5 未綁；基準掃描漏掃最外層元件組 | 成立：88 組中 48 組 `cornerRadius 5`、未綁；40 組已綁 `rounded/none`（批 3 起的做法）。腳本條件 `inComp || t==='COMPONENT'` 確實跳過最外層 COMPONENT_SET | 採用 → U1 |
| RV-2 | `Layout=List` 是獨立主元件，不在 Stat group | 成立：`11291:735` 父層是 12 區 Section；Stat group Layout 只有 Row／Grid 2×2。展示 Section、Archive 都沒有實例 | 採用 → U2 |
| RV-3 | Badge Small 預設「分類標籤」12 字非計數；瀏覽器外框分頁數 12 | 成立：13 個 Small 變體文字都是「分類標籤」；Label 屬性預設值是所有尺寸共用 | 採用 → U3 |
| RV-4 | S11 404、S12 整頁載入 1440×888 | 成立：外框 48＋body 840（HUG） | 採用 → U4 |
| RV-5 | 6 個 Left／Error_Valid 標籤沒有 Label 屬性引用（🔎） | 成立且範圍更大：全部元件組比對後，Select、Date range、Combobox（兩模式）、Cascader、Tree select 的 `Error_Valid` 變體（Top 與 Left）共 **36 個文字**（Label、Value／Start／End、Error message）沒接屬性。另有 Progress Success 2 個 label 固定「100%」，屬刻意，不改 | 採用 → U5 |
| ND-5 | 需求來源、風格提案空陣列不能判 0 | 兩頁 `findAll` 都是 0 個節點：Figwright 空陣列＋use_figma 0，兩種方法一致 → 確認是空頁 | 結案 |
| ND-6 | Q5 抽樣不足、G14 未讀、Q15 說明讀不到 | Q15：11 個變數說明都有填。G14：S08 刪除確認 `11257:11530` 有 Modal Small＋取消＋Danger 刪除。Q5：批 7 的 TXTMISMATCH 已比對展示 3,891 處，抽樣界線接受 | 結案 |
| Q1～Q4、Q7～Q9、Q11、Q12、Q14、D1～D8 | 成立或部分成立（只因抽樣範圍） | 和檢查者結果一致，不另修 | — |

### 修正與驗收（2026-11-06）

| # | 修正（use_figma） | 驗收（Figwright，公版切到前景後） |
|---|---|---|
| U1 | 48 個元件組外框四角綁 `rounded/none`（192 處）；`基準掃描.js` 改成也檢查最外層元件組 | Select、Stat group diff 都出現外框 `cornerRadius 5 → rounded/none` |
| U2 | `11291:735` 移入 Stat group `11235:4347`，Layout 變成 Row／Grid 2×2／List | diff：新增 `Layout=List` 與子層；刪除 10 都標 `deduped`（diff 工具合併重複實例的誤報，批 2 也遇過）；截圖三種 Layout |
| U3 | Badge 說明補「Size=Small 只用於計數」；封面命名契約例外補「Badge Small 只用於計數」「瀏覽器外框」 | use_figma 讀回 |
| U4 | 兩張 body 840 → 852，整張 900 | 截圖 1440×900 |
| U5 | 36 個文字接回屬性；文字前後一致（0 變動）；展示 Section 沒有用到這些變體的實例 | Select diff 6 個 `componentPropertyReferences` 新增；暫時實例改 Label／Value／Error message 三個屬性畫面都跟著變，測完刪除 |

**W44**：第一次驗收時公版是 Figma 桌面版的背景分頁（前景是客戶檔），Figwright 的 diff 回 no-changes、截圖也是改之前的樣子；切到前景後才讀到新狀態。之前的 F5 是背景分頁逾時，這次是回傳舊資料，更容易誤判。
