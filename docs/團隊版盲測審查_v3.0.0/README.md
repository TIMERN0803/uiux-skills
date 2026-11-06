# 團隊版 uiux-workflow 測試（v3.0.0）

目的：確認給同事用的團隊版 `uiux-workflow`（依主 Skill v3.0.0 產出，本身不進 repo，V3-8）
1. 改寫時沒有掉東西：和原版比兩邊共有的 §0、§2～§7；
2. 對同事有實質幫助：和「不載 skill」比，要明顯拉開差距。

## 做法（2026-11-06 使用者決定）
- **靜態對照**：原版 §0～§7 的粗體規則逐條比對團隊版。原版獨有 8 條（Route by work type、Verify premises、How to get the node、Counting scope、Dependencies、Append or replace、Decision table、Fixed parameters）都屬 Model split 底下的派工子項，是收斂紀錄第六節刻意拿掉的；計數口徑核心保留在 §5 Desktop/Mobile。沒有計畫外的漏失。
- **盲測對照**：`題庫.md` 10 題 × 三組（不載 skill／原版 v3.0.0／團隊版），每組在乾淨環境各跑 1 次（Claude 子代理，Opus 5.5，禁止呼叫 Skill 工具以免載入已安裝的原版）。回覆刪除版本與工具字樣後隨機標成 A／B／C（`盲評包/`）。
  - 第一位評分者：Claude 子代理盲評（逐條檢查點＋實用度＋排名）。
  - 第二位評分者：Codex 依 `TASK_SPEC.md` 獨立盲評，結果寫 `REVIEW_團隊版盲評.md`。
  - 為了不破壞 Codex 的盲評，**組別對照表與第一位評分者的結果先不放進 repo**（在使用者手上的結果包），Codex 完成後與 REVIEW 一起進下一個 PR，寫成 `測試紀錄.md`。
- **觸發測試**：使用者在 Mac 用 Claude Code 執行（20 句、每句 3 次）。skill-creator 的 `run_eval` 結果失準，改用自寫的 `觸發測試/trigger_run.py`。
- **同事試用**：前三項完成後再決定。

## 狀態
- 2026-11-06：題庫確認、30 次執行、第一位盲評、Codex 盲評完成，結果見 `測試紀錄.md`（團隊版 ≥ 原版 ≫ 不載 skill，兩位評分者一致）。觸發測試完成：不該觸發 0/30、該觸發 22/30（`測試紀錄.md` 第四之一節）。
- 回歸案例 #5：團隊版判對，不需要補回（`測試紀錄.md` 第三節）。
