# Mingchang UI/UX Workflow

個人跨電腦使用的 UI/UX review Skill，版本 **v1.6.0**。

## 內容

完整內容位於 [skills/mingchang-uiux-workflow/SKILL.md](skills/mingchang-uiux-workflow/SKILL.md)，包含主檔與 10 份 references（含獨立的「延伸既有畫面」流程 `screen-extension.md`）。

- Artifact／Review Subject 優先的 routing，避免工具名稱或模糊關鍵字誤觸。
- Quick、Focused、Full、Break Test、Strategy 五種 review mode。
- Compact／Structured Full Review，依問題量與協作需求調整輸出。
- ✅ Sound、⚠️ Improve、❌ Problem、🔎 Verify；evidence status 與 P0–P3 分開。
- Desktop／Mobile 先比較內容，再檢查 responsive behavior。
- Break Test 區分適用的 Content／System／Interaction Stress。
- 既有產品畫面延伸（Screen extension）為獨立執行流程，不屬於審查模式。
- 回覆語言跟隨使用者，預設繁體中文。

## 在另一台電腦安裝

1. 登入有權限存取本私人 repository 的 GitHub 帳號。
2. 在該電腦的 Codex 輸入：

   > 請用 $skill-installer 從 https://github.com/TIMERN0803/mingchang-uiux-workflow 安裝 skills/mingchang-uiux-workflow，名稱保留 mingchang-uiux-workflow。如果已有同名版本，先檢查並保留既有修改。

3. 安裝後可使用：

   > 用 $mingchang-uiux-workflow 幫我檢查這個介面。

私人 repository 的安裝需要該電腦已具備適當的 GitHub 存取方式。不要把密碼、token 或其他憑證寫入 repository 或聊天內容。

安裝是每台電腦各自保存本機副本。更新 GitHub 後不代表所有電腦的已安裝副本會自動更新；需在各台電腦請 Codex 更新，並確認來源版本。若技能未出現在清單，可重新啟動 Codex。

## 手動安裝與搬移

下載本 repository，將 `skills/mingchang-uiux-workflow` 整個資料夾複製到目標環境的使用者技能目錄。保留 `references/` 與相對路徑，不要只搬移 `SKILL.md`。

Codex 官方目前列出的使用者技能目錄是 `~/.agents/skills`。部分本機安裝工具使用 `$CODEX_HOME/skills`（通常為 `~/.codex/skills`）；請依目標環境與工具確認發現位置。

## 版本管理

目前版本：**v1.6.0**。版本號必須同時出現在：

| 位置 | 用途 |
|---|---|
| `SKILL.md` 的 `metadata.version` | Codex／repo 讀取 |
| `SKILL.md` 第一個標題 `# Mingchang UI/UX Workflow — vX.Y.Z` | claude.ai 儲存 skill 時只保留 name、description 與內文，不保留 metadata，所以內文標題是唯一看得到版本的地方 |
| [CHANGELOG.md](CHANGELOG.md) | 變更紀錄 |
| Git tag `vX.Y.Z` | 對應 repo 快照 |

claude.ai 使用單檔版（references 併入附錄）。用 `python3 tools/build_single_file.py` 從本 repo 產生，確保兩邊內容一致。更新時：先改 repo、更新上述四處、合併後打 tag，再用產出的單檔更新 claude.ai。

## 維護

主檔與 references 一起維護，版本標記在 SKILL.md 的 `metadata.version`。更新前檢查路徑、命名、routing 及 evidence 規則一致性。此版本的檢查紀錄在 [VALIDATION.md](VALIDATION.md)。

這個 repository 用於雲端保存與分發指引檔案，不包含執行服務。Figma、Product Design 等整合需目標環境具備相關能力。

## 官方文件

- [Codex Skill 建立、發現與安裝](https://learn.chatgpt.com/docs/build-skills)
