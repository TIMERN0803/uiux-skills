# 參考_Taste

外部參考資料，不是規則。用法以 Skill 正本 `skills/mingchang-uiux-workflow/SKILL.md` §5 **Style reference (Taste)** 為準，本檔只說明來源與範圍。

## 來源

- Repo：https://github.com/Leonxlnx/taste-skill（MIT，授權全文見本資料夾 `LICENSE`）
- 版本：commit `12af471f627f866411b4bd785b19646d3672784c`（2026-10-25），路徑 `skills/taste-skill/references/`
- 內容原文照搬、未修改；更新時整批換成新 commit，並改本檔的版本列

## 收了哪些

| 檔案 | 用途 |
|---|---|
| `app-screens.md` | 主要參考：Dashboard、後台、設定等「工作中使用」的畫面，從 23 張真實產品畫面量出的觀察 |
| `tells.md` | 看起來像 AI 模板的特徵清單 |
| `critique.md` | 評分方式，用來比較調整前後 |
| `colour.md`、`type.md`、`layout.md` | 用色、字級、版面細節 |

沒收：`SKILL.md` 本體與落地頁流程、`scripts/`、`assets/`，以及 `imagery`、`motion`、`copy`、`research`、`scenes`。

## 讀的時候注意

- 文中的 `draw.mjs`、`inspect.mjs`、`lint.mjs`、`assets/app.css`、`charts.js` 都沒有收，那些步驟不適用（我們的稿子在 Figma，不是 HTML）。
- 文中寫 **banned**、**rule**、「house style」的地方，是 Taste 自己的風格規定，不是我們的；跟 Skill 衝突時列出來由使用者決定。
- 文中的數字（例如 23 張畫面裡彩色像素中位數約 3%）描述的是它的樣本，只能當參考，不是門檻。

## 決定紀錄

- 2026-11-04：使用者決定把 Taste 放進 Skill repo 當參考資料，放在 `docs/`（不放 `skills/`，Skill 維持單一檔案），Skill v2.8.3 §5 加用法。先用在公版批 6：Dashboard 風格試稿，再用 S03 列表頁驗證延伸效果。
