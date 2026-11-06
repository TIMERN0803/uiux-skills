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

（Codex 寫完 REVIEW 後，lead 用 use_figma 抽查成立的項目與所有「找不到」類判斷，結果寫在這裡）
