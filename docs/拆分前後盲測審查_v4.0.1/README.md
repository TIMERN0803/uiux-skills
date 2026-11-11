# 拆分前後盲測審查（v3.1.0 vs v4.0.1）

目的：確認 `mingchang-uiux-workflow` v4.0.1（§5 移到 `references/design-conventions.md`、流程層拆到 `mingchang-delegation`）的回覆品質沒有比 v3.1.0 差。

- 題目：沿用 `團隊版盲測審查_v3.0.0` 的 t1、t8、t10（t8、t10 的答案依據在 v4.0.1 移到參考檔，最能看出拆分的影響）。
- 作答：乾淨環境的子代理（Opus 5.5），只載入該版本的 Skill 資料夾、禁止呼叫 Skill 工具。每題每版各 3 次，共 18 份。
- 去識別：刪掉回覆開頭的版本與工具名稱；每題 6 份隨機標成 A～F。
- 評審：Claude 子代理與 Codex 各自獨立盲評，規格見 `TASK_SPEC.md`。
- 組別對照在兩位評審都完成後才放進本資料夾（`組別對照.json`），結果寫在 `測試紀錄.md`。
