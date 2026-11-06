# Skill v3.0.0 收斂紀錄（2026-11-06）

- 時間：2026-11-06 14:25～（台北時間）；lead：Claude（Opus 5.5）；開工讀到 Skill v2.10.0（GitHub 正本 main `68c3011`，PR #61 已合併）
- 依據：`docs/開工必讀.md` 待辦 6（2026-11-04、11-05 決定）；`docs/公版v1.1.0建置/批6_紀錄.md` 第四十九節與其指向的第十二、十五、十七節候選；`批7_紀錄.md` 第九節（Skill 候選）、第十節（Codex 二次審查）；`docs/公版審查_v1.1.0/QA_REPORT.md` 末節
- 判斷「兩個專案以上」時另讀（只讀）：慈濟 `tzuchi-codex-handoff` 的 `docs/交接-1`、`docs/交接-3` 第 7 節操作備忘；欣晨 `xinchen-codex-handoff` 的 `docs/欣晨快遞-設計協作交接.md` 第 7 節、`tasks/QA_交付前檢查_R3/REPORT.md` 第 24 節

## 結論

1. `mingchang-uiux-workflow` 升 **v3.0.0**：§9、§10 與散在 §1／§4／§6／§7 的工具操作細節拆成新 skill **`mingchang-figma-tooling` v1.0.0**；主 Skill 保留章節編號，§9、§10 只留一行指向。
2. 去重複 13 組、移出案例說明（第三、四節）；主 Skill 59.4 KB → 41 KB，第二個 skill 20 KB。
3. 候選 19 項：收 W41、W44、RV-5（慈濟或欣晨也出現過）；其餘 16 項留批次紀錄（第五節）。
4. `ui-spec-reviewer` 升 v1.1.1（Figma 讀取改指向第二個 skill）；README、CHANGELOG、VALIDATION 同步。
5. 團隊版：依 v3.0.0 產一份給同事的 `uiux-workflow` SKILL.md，**不進 repo**，檔案交給使用者（第六節）。
6. 範本 repo `codex-handoff-template` 約 10 處「Skill §9／§10」參照，本對話另開範本 PR 改指向第二個 skill。

## 一、使用者決定（2026-11-06）

| # | 問題 | 決定 |
|---|---|---|
| V3-1 | 第二個 skill 搬哪些內容 | §9＋§10＋散在 §1／§4／§6／§7 的工具細節；主 Skill 只留原則並指向 |
| V3-2 | 主 Skill 章節編號 | 保留編號，§9、§10 改一行指向；§11 不變 |
| V3-3 | 候選 | 照「兩個專案以上才收」，只收 W41、W44、RV-5；W42、F6 也留批次紀錄 |
| V3-4 | 範本 repo 的 §9／§10 參照 | 本對話另開範本 PR |
| V3-5 | 團隊版附不附第二個 skill | 不附，只給主 Skill 團隊版；§6、§7 改成不指名工具 |
| V3-6 | 同事會不會用公版 | 不會：寫「從團隊自己的範本開始」，不寫公版 file、命名契約預設值、鋼藍佔位色 |
| V3-7 | §5 規範／建議 | 照清單分法（第六節） |
| V3-8 | 團隊版位置 | 不進 repo，只產檔給使用者；要分享時從主 Skill 重新產 |

名稱 `mingchang-figma-tooling` 沿用清單暫名（使用者沒有另提）。

## 二、拆分對照（v2.10.0 → v3.0.0）

| 原位置 | 新位置 |
|---|---|
| §10 Connect check、One file one Figwright | figma-tooling §1 |
| §10 工具分流各條、Usage decides the read、Size limits、Grid frames、Variable scopes、Tool names drift、Neither tool | figma-tooling §2 |
| §10 Before/after（design_diff）、Verification level、Verify writes by re-reading | figma-tooling §3 |
| §9 Safe pattern、Overrides、Read back、Slots、Layout、Finding nodes、Values | figma-tooling §4 同名小節 |
| §9 Other：截圖快取、截圖延遲 | figma-tooling §3 Screenshots |
| §9 Other：不能貼留言 | figma-tooling §2 Neither tool |
| §9 Other：Text style id 逗號、直排後按鈕固定高 | figma-tooling §4 Values、Layout |
| §1 用語掃描的 `skipInvisibleInstanceChildren`、§1 How to get the node | figma-tooling §4 Finding nodes（主 Skill 留「寫明怎麼取節點」） |
| §4 `search_nodes` 只比對圖層名 | figma-tooling §2（主 Skill 留「知道每種搜尋涵蓋什麼」） |
| §4 QA 第 1 步 use_figma 腳本 | 主 Skill 改「唯讀腳本」，指向 figma-tooling §2 |
| §6 Tokens 末句（Figwright batch／use_figma 綁定並讀回） | figma-tooling §3 Every write；主 Skill 留原則 |
| §6 `combineAsVariants` 圓角 5 | figma-tooling §4 Read back；主 Skill 留「元件組與 0 值也算」 |
| §7.5 design_diff 時機（同一對話做完） | figma-tooling §3；主 Skill 指向 |
| §8 交接第 5 節「通用 Plugin API 經驗回寫 §9」 | 改回寫 figma-tooling |
| §11 Contract「Codex 讀 Skill」 | 兩個 skill 都讀、都記版本 |

## 三、去重複

| 重複的規則 | 原本出現在 | 收斂後 |
|---|---|---|
| 改主元件前記錄實例、改後比對 | §1、§7.3、§9 安全流程、§10 Before/after | §1 原則；§7.3 指向 §1；做法在 figma-tooling §3、§4 |
| 單元結束跑唯讀掃描 | §6 Slots、§7.5 | 只留 §7.5（範圍補 slot、0 值、元件組） |
| `combineAsVariants` 圓角 5 要綁 | §6 Tokens、§9 讀回 | figma-tooling §4 |
| 不符時怎麼處理 | §1、§11 | §11 一行指向 §1 |
| 留言由使用者貼 | §1、§9 其他、§10 Neither tool | §1；figma-tooling 一句指向 |
| 讀最少 | §1、§10 Usage decides | §1 原則；讀法在 figma-tooling §2 |
| 驗收用不同工具 | §1 模型分工、§4 第 6 步、§10 token、§11 | §4 第 6 步；其他指向 |
| Figwright 綁定要外部證明 | §10 兩處、§11 | figma-tooling §2 一處 |
| 清單每項寫什麼 | §1 模型分工、§11 Spec | §11 指向 §1，只加依據與範圍外清單 |
| 批次逐項同意、先試一項 | §1、§6、§7 末、§9、§10 | §1 與 §7 末；其他指向 |
| 寫入後讀回一個畫面實例 | §1 Verify premises、§9 讀回末條、§9 Checkpoint | figma-tooling §4；§1 指向 |
| 卡片用背景分隔、不用框線 | §5 Color 同一條兩次 | 併成一句 |
| 遠端元件掃描＝0 | §6 第一條、§6 Library hygiene | Library hygiene 一處 |

## 四、移出的案例說明

案例本身留在原本的批次紀錄與 CHANGELOG，Skill 只留規則：

- §1：「(2026-10-30)」「(confirmed 2026-10-28)」「同家族 subagent 審查沒幫助」（改成規則「不用同家族 subagent」）、「試改畫面被當背景複製、重做」、「清單建在沒驗證的變體上讓執行者停下」
- §5：Type and spacing、Color 的「萃取自慈濟、欣晨、萬事通（日期）＋ repo 證據路徑」；Taste「23 張畫面彩色像素中位數 3%」與兩個衝突舉例
- §7.5：「Toast 寬度隔天的 diff 才發現」
- §9：「Vector vs path」「64 張卡片」「40 個未綁圓角」「選單項目 36 → 44」「48×48 圖示按鈕」「−6,041」「≈20KB 是舊紀錄、48KB 被退」改成「≈20KB 安全、48KB 會被退」
- §10：「桌面版讀到修正前的值兩次」「頁面清單有回應但節點逾時」「23 區 28 次、10～25 倍」「同輪改名有生效、原因未查」「v0.6／v0.7 實測」括號、「桌機畫面約 90k」

## 五、候選標記（規則：兩個專案以上用到才收）

| # | 內容 | 出現的專案（證據） | 標記 |
|---|---|---|---|
| W41 | 換變體／換圖示後，同一腳本先前取得的節點與巢狀 ID 失效 → 先收好 ID 再換 | 公版 批 7；慈濟 `docs/交接-3` 第 7 節（換圖示後要重新 `findOne`，舊參照失效；改 Page header 後不要再讀先前 findAll 的節點）；欣晨交接第 7 節（剛複製畫面的巢狀實例找不到） | **收** → figma-tooling §4 Finding nodes |
| W44 | Figwright 讀背景分頁回舊資料 | 公版 QA_REPORT 末節；欣晨 R3 REPORT 24.2（桌面版停在修正前，全部讀到舊值，10/29、10/30 各一次） | **收** → figma-tooling §1 Background tabs（併 F5「背景分頁逾時」） |
| RV-5 | clone 變體後文字屬性引用遺失；沒有實例的變體 TXTMISMATCH 抓不到 | 公版（Error_Valid 36 個文字）；欣晨 R3 24.3（64 張卡）；慈濟 `docs/交接-3` 第 7 節（List item） | **收** → figma-tooling §4 Checkpoint 補「對照同組其他變體」；`基準掃描.js` 那半是公版腳本，留批次紀錄 |
| W42 | design_diff 抓不到換文字樣式（W40 已在 Skill） | 公版 | 留 |
| F6 | design_diff 基準各台電腦各一份 | 公版（慈濟只有「要指定 rootDir」） | 留 |
| W43 | 綁有 alpha 的顏色變數，圖層透明度顯示的是變數 alpha | 公版 | 留 |
| R2 | 呼叫次數逐次記，回報前重算 | 公版 | 留 |
| W4 | 示範實例複製到畫面時先關展示狀態 | 公版 | 留 |
| W5 | 兩個 Fill 子層寬度不等（原因未查） | 公版 | 留 |
| W7 | clone 鎖定或 Section 內節點會落到頁面根層 | 公版 | 留 |
| W8 | 脫離實例後 FILL 子層與父層互相牽動 | 公版 | 留 |
| W9 | `page.loadAsync()` 跨頁讀到的實例數不完整 | 公版 | 留 |
| V12 | Figwright 巢狀寫入落到主元件；交給執行者前存保護基準 | 公版 | 留 |
| V9 | 格線被縮成 0.83px | 公版 | 已涵蓋（§9 → figma-tooling §4 Layout 依比例子層） |
| T1 | 勾選控制項左右不留內距、星號跟著標籤 | 公版 | 留（批 7 也註明先看下個專案） |
| T2 | 12 字級例外清單 | 公版 | 留（公版封面命名契約已有） |
| T3 | 篩選列寬度不夠時整組按鈕換行 | 公版（慈濟是另一種做法：按鈕對齊最後一列） | 留 |
| T4 | 燈箱遮罩 88%、彈窗遮罩 48% | 公版 | 留 |
| 狀態檢查清單 | 既有專案補狀態時從公版抽一份 | — | 不是 Skill，維持開工必讀待辦 7 |

主 Skill §1 Learn at the end of a phase 同時寫進這條規則（2026-11-04 決定）：新教訓先留批次或專案紀錄，兩個專案以上用到才寫進 Skill；工具與 Plugin API 的教訓進 figma-tooling。

## 六、團隊版（不進 repo）

- 檔案：`uiux-workflow/SKILL.md`（name `uiux-workflow`，標題寫「based on mingchang-uiux-workflow v3.0.0（2026-11-06）」），只交給使用者，要分享時從主 Skill 重新產。
- 保留 §0、§2～§7。拿掉：開頭 Canonical copy、Companion skill；§1 版本回報、Where the work runs、One lead per phase、Model split（含子項）、One unit per conversation、Learn at the end of a phase；§8～§11。
- 改寫：§0「明彰自己的習慣」→「團隊慣例」；§1 Project record first 改通用（有紀錄就先讀）、用語掃描與不符處理拿掉 DECISIONS／AGENTS 等範本檔名、封存頁改通用寫法；§2 Break Test 改成 break-ui 的分類清單＋三段回報，附上游公開 repo；§4 QA 第 2 步改「另一位審查者（其他模型或同事）」、拿掉起訖時間與呼叫數；§5 Taste 改成上游公開 repo（固定 commit）＋用法寫在本文；§5 拿掉萃取來源與鋼藍佔位色、卡片陰影只寫數值不寫公版 token 名；§6 改「從團隊自己的範本（或空白檔）開始」，命名契約不寫公版預設值；§6、§7 不指名 Figwright／use_figma／design_diff。
- §5 標記（V3-7）：
  - 〔規範〕：Desktop/Mobile 比對方式；次要文字 4.5:1；品牌底白字 4.5:1；換客戶主色後重驗；狀態三件組與橘金用深階；實心標籤只給需要立即注意；圖表 3:1 與 ΔE（含對照系列例外）；不能選要說原因；破壞性操作外觀不同、刪除用 Modal；Toast 圖示表達結果；驗證訊息在欄位旁；實作決定的區塊先問；對話框能離開並寫明對象；空狀態保留表頭並分兩種；不虛構功能／時程／費用。
  - 〔建議〕：表格、列表與卡片、分頁、字級與間距、兩層 token、頁底色與卡片陰影、灰階帶主色、hover／pressed 階、品牌色用法、分類色、圖表 token 與順序、照片、Style reference、〔恢復〕、Toast 樣式、notice 樣式、手機彈窗、PM 已定義的回饋不重畫、代表畫面完整內容、文案標點與按鈕命名。
- 檢查：檔內搜尋 TIMERN0803、明彰、慈濟、欣晨、萬事通、公版、Codex、Figwright、use_figma、design_diff、Opus、Sonnet、Fable、Claude Code、§8～§11、docs/、鋼藍色碼、📦、🗄 都是 0。

## 七、連動

| 檔案 | 改動 |
|---|---|
| `skills/ui-spec-reviewer/SKILL.md` | v1.1.1：「Figma 讀取沿用該 skill §10」→ 沿用 `mingchang-figma-tooling` §1、§2 |
| `README.md` | 表格加第二個 skill、版號；claude.ai 兩個都要存；Codex 安裝兩個；收斂規則一句 |
| `CHANGELOG.md`、`VALIDATION.md` | 加 v3.0.0／figma-tooling v1.0.0／ui-spec-reviewer v1.1.1 |
| `docs/開工必讀.md` | 現況寫成合併後狀態；待辦 6 完成 |
| `批6_紀錄.md` 第四十九節、`批7_紀錄.md` 第九節 | 補一行「v3.0.0 收斂結果見本檔第五節」 |
| 範本 repo `codex-handoff-template` | 另開 PR：CLAUDE、AGENTS、qa agent、TASK_SPEC 範本、交接範本、`tools/figma-prelude.js` 註解改指向 figma-tooling，現況卡加 figma-tooling 版本 |

## 八、檢查

| 項目 | 方法 | 結果 |
|---|---|---|
| 舊 §9、§10 內容沒有漏 | v2.10.0 所有行內程式碼（127 個）比對新兩檔 | 只缺 3 個，都是刻意移出：`Vector`（案例）、兩個 `docs/` 萃取路徑 |
| 主 Skill 沒有殘留 §9／§10 參照 | `grep '§9\|§10'` | 0（只剩 §9、§10 指向標題本身） |
| 版號四處一致 | metadata、標題、CHANGELOG、tag（合併後打） | 見 VALIDATION |
| 團隊版沒有個人或專案字樣 | 第六節的字詞清單 | 0 |
