# 2026-11-03（v2.7.2）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.7.1 → v2.7.2（公版 v1.1.0 批 2 的 L7 回寫 §7 第 5 點、§9 Layout，見 CHANGELOG）。
- `docs/公版v1.1.0建置/批2_紀錄.md`：第六節回寫說明、第七節 F8 改成已完成（L1～L6 v2.7.1／PR #29、L7 v2.7.2）。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.7.2。
- 章節編號 §0～§11 不變；§7 第 5 點追加一句、§9 Layout 改寫一句、追加一句；§6 未改；新內容沒有引用其他章節編號。
- 與批 2 紀錄第六節 L7 的「建議回寫」對應：§9 包層 FILL ✅、§9 隱藏圖層先顯示再設尺寸 ✅、§7 design_diff 不延後 ✅，漏 0。
- L1～L6 已在 v2.7.1 正文，本次未重複寫入。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.7.2`，再把 SKILL.md 存進 claude.ai。
- 開工必讀現況欄仍寫 v2.7.1，合併後另外更新。
- 未在 Codex 實際讀取新版並試跑。

---

# 2026-11-03（v2.7.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.7.0 → v2.7.1（公版 v1.1.0 批 2 的 Plugin API 陷阱 L1～L6 回寫 §7、§9，見 CHANGELOG）。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.7.1。
- 章節編號 §0～§11 不變；只在 §7 第 5 點、§9 Read back／Checkpoint／Layout／Values 追加句子，§6 未改；新內容沒有引用其他章節編號。
- 六條與 `docs/公版v1.1.0建置/批2_紀錄.md` 第六節 L1～L6 逐條對應，漏 0。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.7.1`，再把 SKILL.md 存進 claude.ai。
- 批 2 紀錄所在的 PR #28 尚未合併。
- 未在 Codex 實際讀取新版並試跑。

---

# 2026-11-02（v2.7.0）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.6.0 → v2.7.0（§5 Color 新增圖表用色、§10 Connect check 新增 One file, one Figwright、Variable scopes 補「Figwright 不回傳變數說明」，見 CHANGELOG）。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.7.0。
- 章節編號 §0～§11 不變；§5 新增一條、§10 Connect check 新增一個子項、§10 Variable scopes 補一句；新內容沒有引用其他章節編號。
- 圖表規則的門檻（對比 ≥ 3:1、色盲 ΔE ≥ 8、一般視覺 ΔE ≥ 15）與公版 `chart/1～6` 的驗證結果一致（`docs/公版v1.1.0建置/批0_紀錄.md` 第六節、`批1_紀錄.md`）。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.7.0`，再把 SKILL.md 存進 claude.ai。
- 未在 Codex 實際讀取新版並試跑。

---

# 2026-11-02 變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.5.0 → v2.6.0（§5 新增 Color，見 CHANGELOG）。
- 新增 `docs/配色萃取_2026-11-02.md`（萃取依據，不屬於 Skill）。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.6.0。
- 章節編號 §0～§11 不變，只在 §5 內新增一段；新段落沒有引用其他章節編號。
- 規則中的色值都來自三案 Figma 變數的實際讀取值；對比值用 WCAG 相對亮度公式計算。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.6.0`，再把 SKILL.md 存進 claude.ai。
- Figma 公版 v1.0.1 的色彩變數尚未依 §5 Color 檢查。
- 未在 Codex 實際讀取新版並試跑。

---

# 2026-10-30 變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.3.5 → v2.5.0（S1～S20，見 CHANGELOG）。README 改為「專案 repo 不放副本」。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.5.0。
- 章節編號 §0～§11 與 v2.3.5 相同，沒有新增或刪除章節；§N 交叉引用都指向存在的章節。
- 與使用者審閱並存進 claude.ai 的版本為同一份內容（由同一個工作檔產生）。

## 尚未驗證
- 本次 claude.ai 先存檔、repo 後合併，與 README 的更新順序相反；合併後請打 tag `mingchang-uiux-workflow-v2.5.0`。
- 未在 Codex 實際讀取新版並試跑。
- 範本 repo `codex-handoff-template` 尚未建立（§8 已寫找不到範本時先問使用者）。

---

# 2026-10-26 變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v1.6.0 → v2.3.0（同步 claude.ai 版本），移除 references 與單檔轉換工具。
- 新增 ui-spec-reviewer v1.0.0。

## 本次已執行的檢查
- v2.3.0 內文與 claude.ai 版本、`tzuchi-codex-handoff` 副本逐字比對，frontmatter 以下完全一致。
- 兩個 SKILL.md 的 frontmatter 皆有 name、description、metadata.version，且與內文標題版本一致。
- repo 內沒有殘留指向 `references/` 或 `tools/` 的連結。

## 尚未驗證
- 未在 Codex 實際重新安裝 v2.3.0 並測試觸發。
- ui-spec-reviewer 尚未用真實 Spec 與 Figma 畫面試跑。
- `xinchen-codex-handoff` 的副本版本未比對。

---

# mingchang-uiux-workflow v1.6.0 變更與檢查紀錄

日期：2026-10-12（Asia/Taipei）。以 v1.5.2 為基礎整理，內容規則不變，主要精簡結構。

## 變更

- 觸發判斷（原第 1–5 節）濃縮為「範圍確認」一節與一張對照表，保留工具名稱中立、模糊關鍵字、混合任務的規則，並新增「載入後發現是平面設計」的處理方式。
- 審查模式、狀態與優先級、輸出格式各只在主檔定義一次；references 內的重複定義已移除。
- 「延伸既有畫面」從 design-system-handoff 拆出為 `references/screen-extension.md`。
- 與其他 skill 的分工改為對照表，並註明名稱僅為範例，環境沒有時直接處理。
- 新增回覆語言規則；版本號僅保留在 `metadata.version`。
- description 改為約 165 字元的中文版。
- 主檔由約 1,142 行縮為 135 行；總行數約 1,570 行縮為 427 行。

## 本次已執行的檢查

- 主檔與 10 份 references 的相對連結全部指向存在的檔案（0 個失效連結）。
- 合併／拆分過程沒有殘留舊的「附錄」或「本檔主體」標示。

## 尚未驗證

- 未逐段比對 v1.5.2 與 v1.6.0 的規則語意是否完全等價；這是人工整理，不是自動證明。
- 未在 Codex 或其他目標環境實際安裝並測試 skill 發現與觸發。
- 未重跑 v1.3 紀錄中的 16 個情境回歸；已在 Claude 環境以一張真實畫面截圖做過一次 Quick Review 試用。

---

# 以下為 v1.3 歷史紀錄

# mingchang-uiux-workflow v1.3 檢查紀錄

日期：2026-10-07（Asia/Taipei）。

## 來源與整理範圍

- 從「UIUX Skill 建議」讀取完整 v1.3 主檔與第三輪測試／修正說明。
- 沿用既定 Artifact → Review Subject → UI/UX relevance → Mode → minimum references → evidence → review routing。
- 保留 Quick／Focused／Full／Break Test／Strategy、Compact／Structured、✅⚠️❌🔎 與 P0–P3 定義。
- 新增 9 份完整 references；主檔補版本 metadata 與相對 Markdown 連結。
- 精確化 Compact Full 的 duplicate-submit 例句，區分完整規格缺漏與截圖無法驗證，沒有改變原 evidence 標準。

## 自動結構與封裝檢查

檢查包含：10 份 Skill 檔案與指定 9 個 reference 名稱完全對應、資料夾與 frontmatter name 一致、YAML 語法及欄位合法、description 長度限制、版本一致、UTF-8 內容、沒有 scaffold placeholder、相對連結存在且留在 Skill 內、沒有 symlink 或本機絕對路徑依賴。

ZIP 檢查包含：12 個成員（Skill 10 檔＋INSTALL／VALIDATION）、沒有額外檔案、CRC 完整、封裝內容與來源逐檔一致、沒有不安全解壓路徑。另提供 ZIP 的 SHA-256 檔供搬移核對。

結果：結構與封裝檢查通過；共 10 份 Skill 檔案、9 份 references、26 個有效相對連結。YAML 解析後的 description 為 978 字元，符合 1024 字元限制。

Skill Creator 的 `quick_validate.py` 已嘗試執行，但現有 Python 環境缺少 PyYAML，因此該工具未完成驗證。替代檢查使用 Ruby 的 YAML safe parser 加上實際檔案／連結／封裝檢查，覆蓋其適用的 frontmatter、命名及 placeholder 檢查；不將替代結果宣稱為原工具通過。

## 小幅情境回歸檢查

以下為對完成檔案的規則推演與人工一致性檢查。它確認指引如何路由與判斷，沒有呼叫另一個模型、操作真實 UI、或證明每次模型輸出都相同。

| 情境／證據 | 規則推演結果 | 檢查 |
|---|---|---|
| App 首頁：「完整嗎？」 | Quick；通常 QA＋heuristics；總結＋3–5 重點＋下一步 | 通過 |
| A5 DM：「完整嗎？」 | 不觸發 UI/UX；從 Artifact 與上下文判斷 | 通過 |
| Figma 簡報：「排版 OK 嗎？」 | 不因工具名稱觸發 | 通過 |
| 網站 Banner：「顏色太單調？」 | 視覺素材 review | 通過 |
| 同一 Banner：「高度會壓低 CTA 嗎？」 | 介面層級／可發現性；觸發 UI/UX | 通過 |
| Web UI：「只看文案」 | Focused；ux-writing，不加入陰影／間距評論 | 通過 |
| 完整 Desktop/Mobile：手機缺需求指定說明 | 先比較內容；確認缺漏可列 ❌，版面差異不直接判錯 | 通過 |
| 裁切的 Mobile 截圖，看不到說明 | 🔎；不能確定整頁缺漏 | 通過 |
| Modal 靜態截圖：Tab 順序？ | 🔎；列初始焦點、Tab 行為與關閉後焦點驗證 | 通過 |
| 截圖沒顯示 duplicate-submit 防護 | 🔎；不能宣稱 runtime 有缺陷 | 通過 |
| 完整交付規格確定漏掉必要的重複送出規則 | ❌ documentation gap；與 runtime failure 區分 | 通過 |
| 工程交付 QA，5 個發現 | Full baseline＋handoff／其他條件式 references；Compact | 通過 |
| 多頁 onboarding，15 個發現，供團隊共享 | Full；Structured，按需加入 forms、copy、handoff | 通過 |
| Dashboard：「幫我故意弄壞它」 | Break Test；相關 Content／System／Interaction Stress；測試計畫與已測結果分開 | 通過 |
| 「這功能值不值得做？」 | Strategy；問題、結果、假設、證據與驗證，先於細節視覺 | 通過 |
| 「只列問題」 | 不強迫 Strengths 或 ✅ | 通過 |

## 證據與內容一致性

逐份檢查：沒有把未展示狀態當成已確認缺漏；沒有把狀態與 severity 混為一談；沒有以截圖宣稱 accessibility compliance；Focused 不任意擴張；Full 不強制載入全部 references；Break Test 不強制無關分類；Strategy 不捏造研究或產品數據。

這是可搬移檔案包的結構與規則檢查。安裝後的技能發現、實際模型選用與真實產品行為尚需在目標環境驗證。
