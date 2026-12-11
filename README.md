# Mingchang UI/UX Workflow

明彰個人跨電腦使用的 UI/UX Skill 正本。這裡是唯一正本：claude.ai 上的 Skill 以這裡的版本為準。各專案交接 repo 不放 Skill 副本或節錄，Codex 直接讀這裡的 SKILL.md（v2.5.0 起）。

## 內容

| Skill | 版本 | 用途 | 誰使用 |
|---|---|---|---|
| [mingchang-uiux-workflow](skills/mingchang-uiux-workflow/SKILL.md) | **v4.0.2** | UI/UX 審查、畫面延伸、設計與對話協作規則；預設設計慣例在 [`references/design-conventions.md`](skills/mingchang-uiux-workflow/references/design-conventions.md)，需要時才讀 | Claude、Codex |
| [mingchang-delegation](skills/mingchang-delegation/SKILL.md) | **v2.0.0** | 派工與交付 QA：寫 TASK 規格交給 Antigravity（或其他 AI）實作、Claude 審查、元件 PR 與 prototype 驗收、分工與 lead、開案紀錄；公司 repo 裡公司 skill 與規範優先（v2.0.0 起全文繁中、不再寫 Figma／Codex） | Claude |
| [mingchang-legacy-research](skills/mingchang-legacy-research/SKILL.md) | **v0.1.2** | 既有系統研究：改版前研究舊系統、整理 As-Is、列疑問、提出 To-Be 候選交給有權責的人決定；只放方法，不放公司資料 | Claude |
| [mingchang-figma-tooling](skills/mingchang-figma-tooling/SKILL.md) | **v1.1.0** | Figma 讀寫執行：連線確認、Figwright／use_figma 工具分流、驗證層級與 design_diff、Plugin API 寫入陷阱（v3.0.0 從主 Skill §9、§10 拆出） | Claude、Codex |
| [ui-spec-reviewer](skills/ui-spec-reviewer/SKILL.md) | **v1.1.2** | 獨立審查員：比對 PM Spec、Wireframe 與 UI，輸出可逐列決策的差異表 | Claude（Codex 不需要安裝，維持「執行者不自己驗收」） |

[`docs/開工必讀.md`](docs/開工必讀.md) 是 Claude 專案「UI 工作流維護」的開工必讀：工作流相關正本位置（Skill、範本 repo、Figma 公版）、現況與待辦；結案回顧也放在 `docs/`。`docs/` 不屬於 Skill，安裝時不會帶到。

`mingchang-uiux-workflow` 自 v2.x 起為單一檔案，只保留明彰自己的習慣與實務規則；一般 UX 知識不再另列 references。v3.0.0 起 Figma 讀寫的做法（原 §9、§10）拆成 `mingchang-figma-tooling`，兩個都是單一檔案；主 Skill 的 §9、§10 只留一行指向。v4.0.0 起協作分工、QA 六步、開案與 Codex 委派（原 §1 的 Where the work runs／One lead／Model split、§4 QA flow、§8、§11）拆成 `mingchang-delegation`；§5 預設慣例移到主 Skill 資料夾的 `references/design-conventions.md`，SKILL.md 只留引用方式與讀取時機。主 Skill 的 §5、§8、§11 同樣保留編號、只留指向。新教訓先留在批次或專案紀錄，兩個專案以上用到才寫進 Skill。外部參考資料放 `docs/`（例如 `docs/參考_Taste/`，v2.8.3 起；`docs/參考_BreakUI/`，v2.9.1 起），不放進 `skills/`、安裝時不會帶到，Skill 內寫明用法與 GitHub 路徑。專案事實寫在各專案的交接文件，不寫進 Skill。

## 更新 claude.ai

`mingchang-figma-tooling`、`mingchang-delegation`、`ui-spec-reviewer` 照舊：把 `SKILL.md` 內容存成 claude.ai 的 Skill（name 與 description 會從開頭的 frontmatter 讀取）。`mingchang-uiux-workflow` v4.0.0 起多了 `references/` 資料夾，改成把整個 `skills/mingchang-uiux-workflow/` 資料夾壓成 zip 上傳，參考檔才會一起帶到。主 Skill、figma-tooling、delegation 三個都要存（v4.0.0 起）。`mingchang-legacy-research` 跟 delegation 一樣存 `SKILL.md` 內容（2026-12-11 起）。

## 在另一台電腦安裝（Codex）

1. 登入有權限存取本私人 repository 的 GitHub 帳號。
2. 在該電腦的 Codex 輸入：

   > 請用 $skill-installer 從 https://github.com/TIMERN0803/mingchang-uiux-workflow 安裝 skills/mingchang-uiux-workflow、skills/mingchang-figma-tooling 與 skills/mingchang-delegation，名稱分別保留 mingchang-uiux-workflow、mingchang-figma-tooling、mingchang-delegation。如果已有同名版本，先檢查並保留既有修改。

3. 安裝後可使用：

   > 用 $mingchang-uiux-workflow 幫我檢查這個介面。

私人 repository 的安裝需要該電腦已具備適當的 GitHub 存取方式。不要把密碼、token 或其他憑證寫入 repository 或聊天內容。

安裝是每台電腦各自保存本機副本，更新 GitHub 不會自動更新已安裝的副本；需在各台電腦請 Codex 重新安裝並確認版本。Codex 官方列出的使用者技能目錄是 `~/.agents/skills`。

各專案交接 repo 不放 Skill 副本或節錄（v2.5.0 起）：Codex 開工時讀 GitHub 上本 repo 的 `skills/mingchang-uiux-workflow/SKILL.md` 與 `skills/mingchang-figma-tooling/SKILL.md`（需要預設慣例時再讀 `skills/mingchang-uiux-workflow/references/design-conventions.md`），並在 EXEC_LOG 記下讀到的版本。

## 版本管理

每個 skill 的版本號必須同時出現在：

| 位置 | 用途 |
|---|---|
| `SKILL.md` 的 `metadata.version` | Codex／repo 讀取 |
| `SKILL.md` 第一個標題 `# ... — vX.Y.Z` | claude.ai 儲存 skill 時不保留 metadata，內文標題是唯一看得到版本的地方 |
| [CHANGELOG.md](CHANGELOG.md) | 變更紀錄 |
| Git tag `<skill>-vX.Y.Z` | 對應 repo 快照 |

更新順序：先改 repo、更新上述四處、合併後打 tag，再更新 claude.ai。每次更新的檢查紀錄寫在 [VALIDATION.md](VALIDATION.md)。

這個 repository 用於雲端保存與分發指引檔案，不包含執行服務。Figma、Figwright 等整合需目標環境具備相關能力。

## 官方文件

- [Codex Skill 建立、發現與安裝](https://learn.chatgpt.com/docs/build-skills)
