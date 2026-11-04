# 參考_BreakUI

外部參考資料，不是規則。用法以 Skill 正本 `skills/mingchang-uiux-workflow/SKILL.md` §2 **Break Test** 為準，本檔只說明來源與範圍。

## 來源

- Repo：https://github.com/emilkowalski/skills（MIT，授權全文見本資料夾 `LICENSE`，取自該 repo 根目錄）
- 版本：commit `2d228630ba1446365f614a108cb8252f1feda202`（2026-10-11），路徑 `skills/break-ui/`
- 內容原文照搬、未修改；更新時整批換成新 commit，並改本檔的版本列

## 收了哪些

| 檔案 | 用途 |
|---|---|
| `CATALOG.md` | 主要參考：極端資料分類（人名、Email／網址／識別碼、來自資料的標籤與文案、數字與金額、集合、時間、圖片與媒體、狀態），每一列是真實使用者會產生的值和它常弄壞的地方 |
| `SKILL.md` | 只取 Phase 5「先回報、再修」與 Required Output Format 的三段報告（What broke／Decisions for you／What held up）；其餘步驟見下方「讀的時候注意」 |

`break-ui` 資料夾裡只有這兩個檔，全部收了；其他 skill 沒收。

## 讀的時候注意

- **不適用的步驟**（我們的稿子在 Figma，不是程式碼）：
  - Phase 1 讀元件程式碼、從 schema／資料庫／API 型別找長度上限；Phase 2 在專案裡建 fixture 檔；
  - Phase 3 開發用的資料切換器（Demo data / Worst case toggle）與 Hard Rule 2、4；
  - Phase 4 在瀏覽器量尺寸（320px、最寬版面、瀏覽器縮放 200%、dark mode、RTL 截圖）、Failure signatures 表的 CSS 原因與修法；
  - Phase 6 改元件程式碼，以及報告裡的 `file:line` 修正位置；
  - `CATALOG.md` 最後的 **Environment** 一節（它自己寫明那節不是資料，是瀏覽器環境）。
- **只取兩樣**：`CATALOG.md` 的極端資料分類，用來列 Break Test 的測試項；「先回報、再修」的報告格式，回報完就停，使用者說修哪幾項才修。
- **只有 Figma 稿時**，所有發現標 🔎（Skill §2、§4），不能寫「壞了」，也不用它的 **Broken** 嚴重度。
- **換行、截斷、限制行數這類取捨**列進報告的「Decisions for you」由使用者決定；SKILL.md 的「Truncate, wrap, or clamp」一節只拿來寫建議選項，不直接套用。
- 文中的 **Hard Rules**、「must」是 break-ui 自己的規定，不是我們的；跟 Skill 衝突時列出來由使用者決定，決定前照 Skill。已決定的衝突（2026-11-04）：
  - 嚴重度：照 Skill §4，只用 ✅⚠️❌🔎 狀態＋P0～P3 優先級，不用 break-ui 的 Broken／Ugly／Fragile；報告的「What held up」對應 ✅。
  - 描述、備註類文字：表格裡照 Skill §5 Tables 換行；卡片、列表的預覽文字才考慮「結尾截斷＋可看全文」，個別情況仍列成決策項。
- 範例值以英文與歐洲語系為主；中文介面沒有單複數，「1 members」那類不適用，但 0 筆、1 筆、大量的情況照樣要測。

## 決定紀錄

- 2026-11-04：使用者決定把 break-ui 放進 Skill repo 當參考資料，放在 `docs/`（跟 `docs/參考_Taste/` 同做法，Skill 維持單一檔案），Skill v2.9.1 §2 Break Test 加用法。只取極端資料分類與「先回報、再修」的報告格式。
- 2026-11-04：兩個衝突的決定：嚴重度照 Skill §4；描述、備註類文字表格換行、卡片與列表預覽才考慮截斷（見「讀的時候注意」）。
