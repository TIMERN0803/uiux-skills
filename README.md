# UI/UX Skills

個人跨電腦使用的 UI/UX Skill 正本（repo 原名 `mingchang-uiux-workflow`，2026-12-14 改名為 `uiux-skills`；舊網址 GitHub 會自動轉址）。這裡是唯一正本：claude.ai 上的 Skill 以這裡的版本為準。各專案 repo 不放 Skill 副本或節錄。

## 內容

| Skill | 版本 | 用途 | 誰使用 |
|---|---|---|---|
| [uiux-workflow](skills/uiux-workflow/SKILL.md) | **v5.1.1** | UI/UX 審查與協作：流程分析、畫面與 prototype（AI＋公司 Storybook 元件）審查、元件需求、畫面延伸、設計與對話協作規則（v5.0.0 起全文繁中、單一檔案、不再寫 Figma） | Claude |
| [delegation](skills/delegation/SKILL.md) | **v2.1.0** | 派工與交付 QA：寫 TASK 規格交給 Antigravity（或其他 AI）實作、Claude 審查、元件 PR 與 prototype 驗收、分工與 lead、開案紀錄；公司 repo 裡公司 skill 與規範優先 | Claude |
| [legacy-research](skills/legacy-research/SKILL.md) | **v0.1.3** | 既有系統研究：改版前研究舊系統、整理 As-Is、列疑問、提出 To-Be 候選交給有權責的人決定；只放方法，不放公司資料 | Claude |
| [ui-spec-reviewer](skills/ui-spec-reviewer/SKILL.md) | **v2.0.1** | 獨立審查員：比對 PM Spec（或 Jira 需求）、wireframe 與 prototype（含 PC／Mobile），輸出可逐列決策的差異表；不是給 RD 的交付清單（公司 `/proto-handoff`） | Claude |
| [handoff-note](skills/handoff-note/SKILL.md) | **v2.0.0** | 對話交接筆記：切換對話或收尾時輸出固定格式的交接文字給下一個對話；只輸出文字 | Claude |

2026-12-14 起 skill 名稱拿掉個人名字前綴：`mingchang-uiux-workflow` → `uiux-workflow`、`mingchang-delegation` → `delegation`、`mingchang-legacy-research` → `legacy-research`。`mingchang-figma-tooling` 停用，原樣封存在 [`archive/`](archive/)，不再更新；主 Skill 舊版的視覺慣例 `references/design-conventions.md` 也移到 `archive/`。

`docs/` 是過去的工作紀錄與外部參考資料（例如 `docs/參考_BreakUI/`、`docs/參考_Taste/`），不屬於 Skill，安裝時不會帶到；Skill 內寫明用法與 GitHub 路徑。專案事實寫在各專案的紀錄，不寫進 Skill。

## 更新 claude.ai

每個 skill 都是單一 `SKILL.md`：把內容存成 claude.ai 的 Skill（name 與 description 從開頭的 frontmatter 讀取）。claude.ai 存檔會去掉 `metadata`，同步回 repo 時要補 `metadata.version`。改名時要用新名稱重存，再刪掉舊名稱的卡片。

Codex 自 2026-12 起不再使用（實作改由 Antigravity），原本的 Codex 安裝說明已移除；需要時看 git 歷史。

## 版本管理

每個 skill 的版本號必須同時出現在：

| 位置 | 用途 |
|---|---|
| `SKILL.md` 的 `metadata.version` | repo 讀取 |
| `SKILL.md` 第一個標題 `# ... — vX.Y.Z` | claude.ai 儲存 skill 時不保留 metadata，內文標題是唯一看得到版本的地方 |
| [CHANGELOG.md](CHANGELOG.md) | 變更紀錄 |
| Git tag `<skill>-vX.Y.Z` | 對應 repo 快照 |

更新順序：先改 repo、更新上述四處、合併後打 tag，再更新 claude.ai。每次更新的檢查紀錄寫在 [VALIDATION.md](VALIDATION.md)。

這個 repository 用於雲端保存與分發指引檔案，不包含執行服務。

