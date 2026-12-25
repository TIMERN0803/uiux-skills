# 2026-12-25（uiux-workflow v5.2.0＋delegation v2.1.1）變更與檢查紀錄

- uiux-workflow v5.1.1 → v5.2.0（description 有改）、delegation v2.1.0 → v2.1.1（description 不變），見 CHANGELOG。其他 skill 不動。
- 兩份都先在 claude.ai 以提案卡存檔，再用同一組修改同步到這裡，補回 `metadata.version`。
- 已檢查：每處舊文字在原檔只出現一次才替換；`metadata.version`、標題、README、CHANGELOG 版本一致；description 未超過 1024 字元。
- 未檢查：沒有做有／無修改的對照測試，也沒有測新 description 的實際觸發。第一次使用時留意該用 uiux-workflow 時有沒有啟用。
- 合併後打 tag `uiux-workflow-v5.2.0`、`delegation-v2.1.1`（使用者在網頁 Releases 建立）。

# 2026-12-14（uiux-workflow v5.1.1＋ui-spec-reviewer v2.0.1）變更與檢查紀錄

## 變更
- uiux-workflow v5.1.0 → v5.1.1、ui-spec-reviewer v2.0.0 → v2.0.1（見 CHANGELOG）。description 不變，其他 skill 不動。

## 本次已執行的檢查
- 內文與 claude.ai 存檔版逐字相同（只差 frontmatter 的 metadata.version）。
- 盲測（作答子代理不知道要觀察什麼，虛構退貨列表）：只比對 PC／Mobile／spec → 只讀 ui-spec-reviewer 全文，未讀 uiux-workflow、delegation；交付前 QA（TASK 實作回報）→ 讀 delegation＋uiux-workflow，照 delegation 分級審查。兩題都符合預期。
- ui-spec-reviewer 不再引用 uiux-workflow 的段落編號；uiux-workflow 引用 handoff-note 的「下一步」欄位對得上 handoff-note v2.0.0。

## 待辦
- 合併後打 tag `uiux-workflow-v5.1.1`、`ui-spec-reviewer-v2.0.1`（使用者在網頁 Releases 建立）。
- handoff 字面誤觸 handoff-note（「跑 proto-handoff」「handoff 給 RD」）尚未在 claude.ai 實際觸發驗證。

# 2026-12-14（ui-spec-reviewer v2.0.0＋handoff-note v2.0.0）變更與檢查紀錄

## 變更
- ui-spec-reviewer v1.1.2 → v2.0.0；handoff-note v1.0.0（只在 claude.ai）→ v2.0.0，首次放進 repo（見 CHANGELOG）。其他 skill 不動。

## 本次已執行的檢查
- 改版前 claude.ai 版本與 repo 相同（ui-spec-reviewer 只差標題行）；handoff-note 以 claude.ai v1.0.0 為底改寫。
- 兩個 SKILL.md 搜尋 `mingchang`、`Codex`、`Figwright`、`明彰`：0 筆；`Figma` 只剩「不是 Figma prototype」用語說明。
- 引用的公司 skill（`/proto-build`、`/proto-handoff`）在公司 repo 實際存在（使用者本機唯讀核對，內容未複製）；只寫指向與分工，不抄公司內文。
- 引用 `uiux-workflow` §0、§4，`delegation` §3、§4 都對得上目前版本的段落。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加；frontmatter YAML 可解析。

## 尚未驗證
- claude.ai 存檔後確認標題版號；合併後打 tag `ui-spec-reviewer-v2.0.0`、`handoff-note-v2.0.0`（使用者在網頁 Releases 建立）。
- 尚未做有／無 skill 對照測試與觸發測試（特別是「handoff」一詞在公司情境會不會誤觸發 handoff-note）。

# 2026-12-14（uiux-workflow v5.1.0＋delegation v2.1.0）變更與檢查紀錄

## 變更
- uiux-workflow v5.0.1 → v5.1.0、delegation v2.0.1 → v2.1.0（見 CHANGELOG）。description 不變，其他 skill 不動。

## 本次已執行的檢查
- 內文與這次提給 claude.ai 的修改相同（同一組替換），只補 `metadata.version`。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加。
- 新增內容只有公司 skill 名稱與「照它的 Definition of Done／gate」這類指向，沒有公司名、專案名或公司規範內文。
- 引用的公司 skill 名稱都在公司 repo 實際存在（使用者本機唯讀核對，內容未複製）。

## 尚未驗證
- claude.ai 存檔後確認標題版號；合併後打 tag `uiux-workflow-v5.1.0`、`delegation-v2.1.0`（使用者在網頁 Releases 建立）。
- 尚未做有／無 skill 對照測試。

# 2026-12-14（uiux-workflow v5.0.1）變更與檢查紀錄

## 變更
- uiux-workflow：v5.0.0 → v5.0.1（用語段一句、§9 一句，見 CHANGELOG）。description 不變，其他 skill 不動。

## 本次已執行的檢查
- 內文與 claude.ai 2026-12-14 存檔的版本相同（同一組修改），只補 `metadata.version`。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加；frontmatter YAML 可解析。
- 新增內容只有公司 skill 名稱（`/proto-to-page`），沒有公司名、專案名或內部規範內容。
- v5.0.0 對照測試已做：虛構情境與公司 Storybook 實測各一輪（紀錄在個人專案，不放本 repo）。

## 尚未驗證
- 合併後打 tag `uiux-workflow-v5.0.1`（使用者在網頁 Releases 建立）。

# 2026-12-14（改名＋uiux-workflow v5.0.0＋delegation v2.0.1＋legacy-research v0.1.3）變更與檢查紀錄

## 變更
- 三個 skill 拿掉 `mingchang-` 前綴；figma-tooling 封存；uiux-workflow 改版 v5.0.0（見 CHANGELOG）。ui-spec-reviewer 不動（內文舊名稱留到 2027-01-07 前改版時更新）。

## 本次已執行的檢查
- `skills/` 內三個 SKILL.md 搜尋 `mingchang`、`Codex`、`figma`：0 筆（`Figma prototype` 用語說明除外）。
- delegation 引用主 Skill 的 §1（決策卡、規格與現況不一致）、§4（證據）、§6（元件與設計系統）都對得上 v5.0.0 的段落；主 Skill 指向 delegation §1–§4、legacy-research 都存在。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加；frontmatter YAML 可解析。
- 不含公司或客戶資料：只有一般工具名（Jira、Storybook、Antigravity、`COMPONENTS.md`、`tokens.css`）與公司 skill 名稱，沒有公司名、專案名或內部規範內容。

## 尚未驗證
- 合併後：使用者在 Settings 把 repo 改名為 `uiux-skills`；打 tag `uiux-workflow-v5.0.0`、`delegation-v2.0.1`、`legacy-research-v0.1.3`。
- claude.ai：用新名稱存三個 skill，刪除 `mingchang-uiux-workflow`、`mingchang-delegation`、`mingchang-legacy-research`、`mingchang-figma-tooling` 四張卡片；存檔後確認標題版號。
- uiux-workflow v5.0.0 尚未做有／無 skill 對照測試與自動觸發測試。
- ui-spec-reviewer、handoff-note 仍引用舊名稱。

---

# 2026-12-11（mingchang-delegation v2.0.0＋mingchang-legacy-research v0.1.2）變更與檢查紀錄

## 變更
- mingchang-delegation：v1.1.0 → v2.0.0；新增 mingchang-legacy-research v0.1.2（見 CHANGELOG）。兩份都是把 claude.ai 上已存的版本同步回正本。其他 skill 不動（mingchang-uiux-workflow 與 claude.ai 版本逐字相同）。

## 本次已執行的檢查
- 兩份 SKILL.md 的內文（frontmatter 以下）與 claude.ai 同步下來的版本逐字相同（`diff` 無差異）；frontmatter 照 repo 慣例補 `metadata.version`，YAML 可解析。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加。
- 不含公司或客戶資料：只有方法與一般工具名（Jira、Bitbucket、Storybook），沒有公司名、專案名或內部資料。

## 尚未驗證
- 合併後打 tag `mingchang-delegation-v2.0.0`、`mingchang-legacy-research-v0.1.2`。
- claude.ai 不用重存（內文已相同）；之後改 skill 一律先改 repo。
- mingchang-uiux-workflow §11 標題仍寫 Codex，另開 PR 修。
- legacy-research 自動觸發尚未測。

---

# 2026-11-11（mingchang-delegation v1.1.0）變更與檢查紀錄

## 變更
- mingchang-delegation：v1.0.1 → v1.1.0（§2 新增 Design review，見 CHANGELOG）。其他 skill 不動。description 不變。

## 本次已執行的檢查
- 依據兩個專案的證據：password-reset 測試（`design-workspace`）、過去專案單元回放（答案卷由獨立 agent 封存、lead 合併時未看、另一 agent 計分）。去識別紀錄在 `docs/設計評審試行_2026-11-11.md`。
- 與 §1「Second review still goes to a different model family」不衝突：新段落寫明它不是 QA 的二次審查。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加。

## 尚未驗證
- 合併後打 tag `mingchang-delegation-v1.1.0`；claude.ai 的 delegation 卡片更新為 v1.1.0。
- 第一個進行中的真實專案實際使用（回放測不到時程成本與使用者處理評審結果的負擔）。

---

# 2026-11-11（v4.0.2）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v4.0.1 → v4.0.2（§4 加一句、§5 加兩句，見 CHANGELOG）。description、參考檔不動。其他 skill 不動。

## 本次已執行的檢查
- 版本號三處一致（metadata、標題、README）。
- 三句都是加在既有段落後面，沒有刪改原句；`git diff` 只動 SKILL.md 的 4 行。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v4.0.2`。
- claude.ai 用 zip 上傳 v4.0.2（含 references），Codex 重新安裝。
- 下次盲測用題庫 T8 新檢查點 5、T10 新檢查點 4 確認 E～G 是否改善（這次沒有重跑）。

---

# 2026-11-11（v4.0.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v4.0.0 → v4.0.1（參考檔改英文檔名，見 CHANGELOG）。description 與規則內容不變。

## 本次已執行的檢查
- `git mv` 改名，參考檔內容逐字不變；SKILL.md 兩處路徑都改到；repo 內除了 CHANGELOG／VALIDATION 舊條目，沒有剩下舊檔名。
- 版本號三處一致（metadata、標題、README）。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v4.0.1`。
- claude.ai 用 zip 上傳 v4.0.1，確認列表只剩一個 mingchang-uiux-workflow。

---

# 2026-11-11（mingchang-delegation v1.0.1）變更與檢查紀錄

## 變更
- mingchang-delegation：v1.0.0 → v1.0.1（§4 Contract 一句的指向，見 CHANGELOG）。主 Skill 參考檔兩處指向（版號不變）。其他 skill 不動。

## 本次已執行的檢查
- 拆分時搬移的句子裡，再找一次「this Skill／this file／above／below」這類相對指向：delegation 只有這一處（已修）；主 Skill 剩下的「this file」都還是指主 Skill；參考檔 Style reference 段有兩處，改成「SKILL.md 或 this file」。
- 版本號三處一致（metadata、標題、README）、CHANGELOG 已加。

## 尚未驗證
- 合併後打 tag `mingchang-delegation-v1.0.1`；claude.ai 的 delegation 卡片以 v1.0.1 建立。

---

# 2026-11-11（v4.0.0／mingchang-delegation v1.0.0／ui-spec-reviewer v1.1.2）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v3.1.0 → v4.0.0（拆分，見 CHANGELOG）。description 不變。
- mingchang-delegation：新 skill v1.0.0。
- ui-spec-reviewer：v1.1.1 → v1.1.2（一個指向）。figma-tooling 不動（它指向主 Skill 的只有 §1 留言規則，仍在主 Skill）。
- 同一個 PR：README、CHANGELOG、開工必讀現況。評估報告在 https://claude.ai/artifact/TW6futVgRWc1Krh4yq7UxL（Claude Docs，不進 repo）。範本 repo 的指向另開 PR。

## 本次已執行的檢查
- **內容 0 遺失**：v3.1.0 原文切成 508 段，逐段到新三個檔（主 Skill、delegation、參考檔）比對（忽略章節指向）；找不到的 7 段都是刻意改寫（標題版號、Companion 段、版本回報、Learn at the end、「the disagreement rule above」改成指向 main §1）。
- **章節指向**：三個檔所有 § 引用逐一核對。改了 `(§4 QA flow)`、`(§11)`、`(§8)` 等 9 處；參考檔的 counting scope 指向 delegation §1、restyle 指向 SKILL.md §1。
- frontmatter 能解析；`metadata.version`、內文標題、README、CHANGELOG 一致（4.0.0／1.0.0／1.1.2）；兩個 description 都是 188 字元、不含角括號。
- 大小：主 Skill 154 行、約 6,500 tokens；delegation 68 行、約 3,100 tokens；參考檔約 2,600 tokens（中文字 1 字約 1 token、其他 4 字元約 1 token 估算）。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v4.0.0`、`mingchang-delegation-v1.0.0`、`ui-spec-reviewer-v1.1.2`；claude.ai：主 Skill 改用 zip 上傳整個資料夾、新增 delegation 卡片、更新 ui-spec-reviewer；Codex 重新安裝三個 skill，確認標題版號。
- **§5 移到參考檔後的審查品質沒有重跑盲測**：t1、t8（刪除用 Modal）、t10（琥珀主色對比）原本靠 §5 判對，要確認 Claude 會照 §5 的讀取時機去讀參考檔。建議重跑這三題。
- **delegation 沒有觸發測試**：主 Skill 開頭與 §1、§4、§8、§11 都寫了「讀 delegation」，不只靠 description；新公司第一次開案或派工時觀察有沒有載入。
- 團隊版下次重產時，§5 內容要從參考檔取。

---

# 2026-11-11（v3.1.0／mingchang-figma-tooling v1.1.0）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v3.0.1 → v3.1.0（§2 新模式 Existing-project intake、§1 一句、§4 一句、§6 一句，見 CHANGELOG）。description 不變。
- mingchang-figma-tooling：v1.0.0 → v1.1.0（§1 Accounts、§2 Library inventory、§4 Finding nodes 一句）。
- 同一個 PR：README 版號、CHANGELOG、開工必讀現況與待辦 7、新增 `docs/既有專案導入練習2_2026-11-11.md`。ui-spec-reviewer 不動。

## 本次已執行的檢查
- 兩個 skill 的 frontmatter 能解析；`metadata.version`、內文標題、README 表格、CHANGELOG 標題一致（3.1.0／1.1.0）。
- 7 個候選各對到一處：導入模式（主 §2）、手動隱藏條件（tooling §4）、跨帳號（tooling §1）、機器可讀清單（主 §6＋tooling §2 讀法）、狀態檢查清單（主 §2 狀態矩陣）、先讀檔內交接頁（主 §1＋§2 Record）、缺少分三層（主 §4＋§2 Whole classes missing）。
- 本分支疊在 #70（`practice-note-round2`）之上；#70 先合併，本 PR 只剩自己的改動。
- 新加段落不含客戶名、file key、節點 ID。
- 主 Skill 的 §1、§6、§8 與新模式不衝突：§1 沒有紀錄時指向 §2；§6 公版起手與 §8 開案在導入模式下延後。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v3.1.0`、`mingchang-figma-tooling-v1.1.0`；claude.ai 更新兩張卡片、Codex 重新安裝，確認標題版號。
- 導入模式沒有實測觸發：description 沒改，靠「審查／設計系統」觸發；新公司第一個既有專案時觀察。
- 公版 v1.1.0 的機器可讀清單還沒產生（§6 新規則的第一次）。
- 團隊版沒有重產：主 Skill §2 有新內容，下次分享前重產。

---

# 2026-11-06（v3.0.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v3.0.0 → v3.0.1（改進候選 A～D，見 CHANGELOG）。只改 description、§1 一句、§3 開頭一句、§5 開頭兩句；章節與其他內容不變。
- 同一個 PR：README 版號、CHANGELOG、開工必讀現況、測試紀錄第七節。figma-tooling、ui-spec-reviewer 不動。

## 本次已執行的檢查
- frontmatter 能解析；`metadata.version`、內文標題、README 表格、CHANGELOG 標題都是 3.0.1。
- 四處改動各出現 1 次（`git diff` 只有這四處＋版號兩行）；description 不超過 1024 字元、不含角括號。
- 改動前後的盲測題目對照：A 對應 t1、t9、t10；B 對應 t8；C 對應整體篇幅；D 對應觸發測試沒過的 2 句。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v3.0.1`；claude.ai 更新主 Skill 卡片、Codex 重新安裝。
- ~~觸發測試要在 Mac 重跑~~ 2026-11-09 完成（測試紀錄第四之一節）：該觸發 25/30、不該觸發 0/30；「照代表畫面延伸」1/3 → 3/3，「功能值不值得做」仍 0/3，使用者決定記成已知限制。
- A～C 沒有重跑盲測；下次實際審查時觀察預設慣例、選擇題與篇幅。

---

# 2026-11-06（v3.0.0／mingchang-figma-tooling v1.0.0／ui-spec-reviewer v1.1.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.10.0 → v3.0.0（收斂：拆分、去重複、移出案例說明，見 CHANGELOG 與 `docs/Skill_v3.0.0收斂紀錄.md`）。章節編號 §0～§11 不變，§9、§10 只留指向。
- 新增 mingchang-figma-tooling v1.0.0（原 §9、§10 與散落的工具細節；收 W41、W44、RV-5）。
- ui-spec-reviewer：v1.1.0 → v1.1.1（Figma 讀取改指向 figma-tooling）。
- 同一個 PR：README、CHANGELOG、收斂紀錄、批 6 第四十九節與批 7 第九節的指向行、開工必讀現況。
- 團隊版 `uiux-workflow` 依 v3.0.0 產檔交給使用者，不進 repo（V3-8）。

## 本次已執行的檢查
- 三個 skill 的 frontmatter 都能解析；`metadata.version`、內文標題、README 表格、CHANGELOG 標題一致（3.0.0／1.0.0／1.1.1）。
- 內容沒有漏：v2.10.0 的 127 個行內程式碼字詞逐一比對新兩檔，只缺 3 個，都是刻意移出（`Vector` 案例、兩個 `docs/` 萃取路徑）；粗體小標只有 6 個改名（Connect check 拆成 5 條、Neither tool、Size limits、Usage decides、Variable scopes、Before/after）。
- 主 Skill 沒有殘留「§9」「§10」文字參照；指向 figma-tooling 的 11 處都對得到存在的小節（§1～§4 與 Finding nodes、read-back）。
- 收進的 3 條各出現 1 次：W41（§4 Finding nodes）、W44（§1 Background tabs）、RV-5（§4 Checkpoint）；R2「逐次記呼叫數」是留批次紀錄的候選，確認沒有寫進去。
- 大小：主 Skill 59.4 KB → 41 KB；figma-tooling 約 20 KB。
- 團隊版：TIMERN0803、明彰、慈濟、欣晨、萬事通、公版、Codex、Figwright、use_figma、design_diff、Opus、Sonnet、Fable、Claude Code、§8～§11、docs/、鋼藍色碼、📦、🗄 都是 0；〔規範〕16 處、〔建議〕21 處。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v3.0.0`、`mingchang-figma-tooling-v1.0.0`、`ui-spec-reviewer-v1.1.1`；claude.ai 更新主 Skill 與 ui-spec-reviewer 卡片、**新增** figma-tooling 卡片；Codex 重新安裝兩個 skill。
- 未實測：claude.ai 兩個 skill 同時存在時，碰 Figma 的工作會不會兩個都載入（主 Skill 開頭與 §9、§10 有指向，figma-tooling 的 description 寫 use_figma／Figwright）。下個新專案第一次寫 Figma 時觀察。
- 範本 repo 改指向 figma-tooling 的 PR 合併前，用範本開的專案仍讀主 Skill §9、§10（只剩指向，內容要再讀 figma-tooling）。

---

# 2026-11-05（v2.10.0）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.9.1 → v2.10.0（批 6 Skill 候選收尾，見 CHANGELOG）。§5 新增兩段（Tabs and sections、Type and spacing），其餘全部併進既有句子；只有 §9 Finding nodes 的 W27 是新增一句。
- 同一個 PR：README 版號、批 6 紀錄結論與第四十九節、版面萃取第 5 節註記、開工必讀現況。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.10.0。
- 章節編號 §0～§11 不變；§5 新段落放在 Lists and cards 與 Color 之間。
- 草稿 23 處改動逐條用關鍵字比對，各出現 1 次（W11、W12、W13、F5、W18＋W21、W23＋W31、W26、W27、W35～W40、R1、T-a、T-b 6 處）。
- 不進 Skill 的公版密度（Badge 24、插圖 120、header 56、表格 14／48）沒有寫成數值規則；表格寫「照專案紀錄的密度」。
- W40 的依據：本 PR 前的 V26 寫入，`design_diff`（Stat group `11235:4347`）回 no-changes，Figwright 截圖與 use_figma 讀回主元件名稱都已換成新圖示。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.10.0`，用 Skill 卡片更新 claude.ai，Codex 重新安裝。
- 未實測：新專案第一個單元照 Type and spacing 做時，字級與間距會不會跟專案客戶的既有規範衝突（衝突時以專案紀錄為準，§0）。
- W40 只出現一次；批 7 換 X1 圖示時再確認 `design_diff` 是否也抓不到。

---

# 2026-11-04（v2.9.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.9.0 → v2.9.1（§2 Break Test 補 BreakUI 用法，見 CHANGELOG）。原訂 v2.8.4，PR #50 先合併後改號。
- 新增 `docs/參考_BreakUI/`：`SKILL.md`、`CATALOG.md` 原文（emilkowalski/skills commit 2d22863，`skills/break-ui/` 全部檔案，未修改）＋ LICENSE（MIT，取自該 repo 根目錄）＋ README（來源、範圍、讀的時候注意、決定紀錄）。
- 同一個 PR：README 表格版號與外部參考資料那句；開工必讀現況欄寫成合併後狀態、待辦順序新增 Skill 收斂（v3.0.0）一項。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.9.1。
- 以 v2.9.0 的 main 為底重新套用：章節編號 §0～§11 不變；只在 §2 Break Test 那條後面接一段，v2.9.0 的 §5 改動沒動到。
- `SKILL.md`、`CATALOG.md`、`LICENSE` 與來源 commit 逐位元比對一致（`cmp`）。
- README 兩個衝突（使用者已決定）已對照現行條文：§4 狀態＋優先級（✅⚠️❌🔎、P0～P3）；§5 Tables 把原因、備註、描述列為會換行的自由文字欄。
- `docs/參考_BreakUI/` 不在 `skills/` 底下，安裝 Skill 時不會帶到；§2 已寫明要讀 GitHub。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.9.1`，用 Skill 卡片更新 claude.ai，Codex 重新安裝。
- 未實測：只有 Figma 稿時，Claude／Codex 會不會照 CATALOG 分類列測試項、全部標 🔎，並把換行／截斷列成決策項而不是直接改。

---

# 2026-11-04（v2.9.0）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.8.3 → v2.9.0（§5 Color 放寬品牌色用法、新增 `chart/compare` 例外、卡片陰影／圓角／無框；§5 Lists and cards 補 KPI 寫法，見 CHANGELOG）。
- 同一個 PR：批 6 紀錄第五段（第十八節，元件回寫 W1～W7）；README 表格版號；開工必讀現況欄寫成合併後狀態。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.9.0。
- 章節編號 §0～§11 不變；只改 §5：Lists and cards 段尾加 2 句（C4）、Color 的陰影那條加 1 句（C3）、品牌色那條整條換掉（C1）、圖表那條後面加 1 條（C2）。其他條文沒改。
- C1～C4 跟批 6 紀錄第十七節草稿逐字對照（C3 用 S25 版）；第一段 Q3 的密度只寫在紀錄，沒有進 Skill。
- 跟 §5 Style reference (Taste) 那段對照：它舉的衝突「§5 Color 白卡＋淡陰影」仍成立，不用改。
- 規則跟公版現況一致：Segmented 選中 bg/brand＋白字對比 5.08:1；`chart/compare`＝brand/300；`card shadow` 已改成兩層。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.9.0`，用 Skill 卡片更新 claude.ai，Codex 重新安裝。
- C1「選中的 Segmented 用實心」目前只在 S02、S03 驗證過；其餘 11 張做完後再看品牌實心色塊會不會太多（V17）。
- C2 的對比例外只在一張折線圖實測過（去年 vs 本年）；目標線、長條圖對照系列還沒試。

---

# 2026-11-04（v2.8.3）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.8.2 → v2.8.3（§5 新增 Style reference (Taste) 一段，見 CHANGELOG）。
- 新增 `docs/參考_Taste/`：app-screens、tells、critique、colour、type、layout 6 份原文（commit 12af471，未修改）＋ LICENSE（MIT）＋ README（來源、範圍、讀的時候注意）。
- 同一個 PR：README 表格版號與「外部參考資料放 docs/」一句；開工必讀現況欄寫成合併後狀態。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.8.3。
- 章節編號 §0～§11 不變；只在 §5 Color 與 Actions and feedback 之間加一段，其他條文沒改。
- §5 那段舉的兩個衝突已對照現行條文：§5 Tables 把金額列在置中的短值裡；§5 Color 寫白卡＋淡陰影（≈ 黑 5%）。
- `docs/參考_Taste/` 不在 `skills/` 底下，安裝 Skill 時不會帶到；§5 那段已寫明要讀 GitHub。
- MIT 授權：LICENSE 原文保留，README 寫明來源 repo 與 commit。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.8.3`，用 Skill 卡片更新 claude.ai，Codex 重新安裝。
- 未實測：Codex 讀到 §5 這段後，會不會照「參考、不是門檻」的方式用 Taste，以及衝突有沒有列出來而不是直接改。第一次實測是公版批 6 的 Dashboard 風格試稿。
- 參考文件是英文原文，`app-screens.md` 約 1,200 行；實測時記錄 Codex 實際讀了哪幾份、讀取量是否造成負擔。

---

# 2026-11-03（v2.8.2）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.8.1 → v2.8.2（公版 v1.1.0 批 4 的 L18～L22、批 5 的 L23～L26 回寫 §9、§10，見 CHANGELOG）。
- 同一個 PR：批 4 紀錄第八節、批 5 紀錄第七節「何時回寫 Skill」改成已回寫；開工必讀現況欄寫成合併後狀態。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.8.2。
- 章節編號 §0～§11 不變；只改 §9 Safe pattern／Overrides／Read back／Finding nodes／Values 與 §10 Connect check／Before/after；沒有新增章節或條目，全部併入既有句子。
- 與紀錄的對應：L18 Values ✅、L19 Overrides ✅、L20 Read back（前半已涵蓋不改，後半併入 slot 那句）✅、L21 Finding nodes ✅、L22 §10 Before/after ✅、L23 Values ✅、L24 Read back（改寫 L17 那句）✅、L25 §10 Connect check ✅、L26 Safe pattern ✅，漏 0。
- 沒有寫入專案像素值：批 4 W1 的 −0.75、批 5 V1 的 0.12 都沒進 Skill；L24 的 `Vector`／`path` 是 Figma 預設圖層名，不是專案數值。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.8.2`，用 Skill 卡片更新 claude.ai，Codex 重新安裝。
- 未在 Codex 實際讀取新版並試跑。
- L20、L23～L25 的做法各只在公版批 4 或批 5 出現一次；L24 的結構判斷只有 03 圖示 `Vector`／`path` 這一組例子。

---

# 2026-11-03（v2.8.1）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.8.0 → v2.8.1（公版 v1.1.0 批 3 的 L8～L17 回寫 §6 Tokens、§9，見 CHANGELOG）。
- 批 3 紀錄（第九節、第七節 L13～L17、H11 版號更正）與開工必讀現況欄另開 PR，不在本 PR。

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG 皆為 2.8.1。
- 章節編號 §0～§11 不變；只改 §6 Tokens 一句、§9 Overrides／Read back／Slots／Layout／Finding nodes／Values；沒有新增章節，新內容沒有引用其他章節編號。
- 與批 3 紀錄第七節的對應：L8 Finding nodes ✅、L9 Overrides ✅、L10 Read back ✅、L11＋L16 Slots ✅、L12 Values ✅、L13 Read back＋§6 ✅、L14 Layout ✅、L15 Layout ✅、L17 Read back（改寫既有一句）✅，漏 0。
- L17 改寫的依據只有公版兩例（List item、Menu item），所以寫成「可能丟、換完讀回」，沒有寫成「不會丟」。

## 尚未驗證
- 合併後打 tag `mingchang-uiux-workflow-v2.8.1`，把 SKILL.md 存進 claude.ai，Codex 重新安裝。
- 未在 Codex 實際讀取新版並試跑。
- L13～L15 的做法只在公版批 3 的 08、09 區用過一次。

---

# 2026-11-03（v2.8.0／ui-spec-reviewer v1.1.0）變更與檢查紀錄

## 變更
- mingchang-uiux-workflow：v2.7.2 → v2.8.0；ui-spec-reviewer：v1.0.0 → v1.1.0（見 CHANGELOG）。
- 範本 `codex-handoff-template`：v2.1.0 → v2.2.0（另一個 PR）。

## Codex 建議的對照（核對 2026-11-03 最新版）
| 建議 | 最新版 | 處理 |
|---|---|---|
| 三.1 規格衝突 | 部分涵蓋，且 §1／§11、範本 AGENTS §0／§3 互相矛盾 | 已改：§1 新規則、§11 與範本改指向它 |
| 三.2 驗收層級 | 大致涵蓋；§7.5（v2.7.2）與 §10 的 design_diff 用語不一致 | 已改：§10 四級、§7.5 加條件 |
| 三.3 依賴與共用元件 | 部分涵蓋（追加／取代、Section 分工已有） | 已改：§1 Dependencies、範本執行清單 |
| 三.4 計數口徑 | 未涵蓋；範本 AGENTS §3-1 第 7 項寫成「＝看得到的列數」 | 已改：§1、§5、範本 AGENTS／TASK_SPEC／執行清單 |
| 四.1 figma-quality-check | 大多涵蓋（範本 prelude 的 VIS、TXTMISMATCH、RET；§4 兩種方法；§3-1 自檢）；欣晨 prelude 是範本的舊版子集 | 不另建；裁切與掃描涵蓋率等需要時再加進 prelude |
| 四.2 QA 證據有效性 | 部分涵蓋（node、依據、上一輪對照、涵蓋狀態） | 已改：§4 狀態、範本 QA_REPORT 兩欄 |
| 四.3 ui-spec-reviewer | 部分涵蓋 | 已改：v1.1.0 |
| 六 暫緩項目 | — | 照暫緩 |

## 本次已執行的檢查
- frontmatter `metadata.version`、內文標題、README 表格、CHANGELOG：主 Skill 皆 2.8.0、ui-spec-reviewer 皆 1.1.0。
- 章節編號 §0～§11 不變；新增內容引用的 §1、§4、§10、§11 都存在，§11 引用的規則標題與 §1 的粗體標題逐字相同。
- 全文搜尋 `closest fit`：只剩 §1、§11 的「不要先照最接近的做法」語意；範本全文搜尋「最接近」「看得到的列數」：只剩否定句。

## 回歸案例（規則推演，未實測）
以下是把案例套進新版文字的推演：確認規則會怎麼判，沒有呼叫另一個模型試跑，也沒有在 Figma 實測。

| # | 案例 | 新版會怎麼判 | 依據 | 現行版（v2.7.2）差異 |
|---|---|---|---|---|
| 1 | 圖層 visible=true，祖先 opacity=0 | 不可見 | §4「Visible means」；範本 prelude `VIS` | 相同（已涵蓋） |
| 2 | 瀏覽器列在巢狀背景裡 | 先用兩種方法找；找到就不是「不存在」，位置或裁切另驗 | §4「Missing / not found needs two methods」 | 相同（已涵蓋）；裁切沒有專用 helper |
| 3 | 手機只展示部分卡片，總筆數較多 | 先看 TASK_SPEC 計數口徑；刻意節錄不列錯；沒寫口徑列「需要決定」 | §1 Counting scope、§5、範本 AGENTS §3-1 第 6、7 項 | 舊版範本會判成錯誤（「筆數＝看得到的列數」） |
| 4 | 修正前的 QA 命中留在累計 CSV | 不算殘留；受影響列改「證據過期」並補驗 | §4 Findings keep a status、範本 QA_REPORT | 舊版沒有規則，靠執行者自己註記 |
| 5 | 代表畫面試改待確認，被後續畫面複製 | 清單標「不得當複製來源」，前提檢查會擋下 | §1 Dependencies、範本執行清單、AGENTS §3 依賴 | 舊版沒有規則（欣晨 6A-7→6A-8） |
| 6 | 不同 Section 引用同一主元件 | 派工前列出共用主元件與負責人，另一份清單不動 | §1 Dependencies、範本執行清單 | 舊版只按 Section 切，會視為獨立（欣晨 6B-10） |
| 7 | icon 綁了 text token | 「有綁定」與「語義正確」分開；語義依專案規則判，沒規則列待確認 | §6 Tokens（prefer semantic）、§1 不符處理 | 判斷依據相同；本次未新增規則 |
| 8 | 只要求核對 PC／Mobile | ui-spec-reviewer 用一致性核對模式，不加 UX 評論與全站稽核 | ui-spec-reviewer v1.1.0 審查模式 | 舊版第 4～6 步固定執行，會擴張 |

## 尚未驗證
- 以上 8 例沒有實際模型試跑、沒有 Figma 實測；誤報／漏報、停工次數、越界修改、返工次數、工具呼叫量都還沒有數據。
- 合併後打 tag `mingchang-uiux-workflow-v2.8.0`、`ui-spec-reviewer-v1.1.0`，再把兩個 SKILL.md 存進 claude.ai；Codex 端重新安裝。
- 範本 v2.2.0 的 PR 合併前，新專案仍會拿到舊的 AGENTS（含「筆數＝看得到的列數」）。

---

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
