#!/bin/zsh
# 雙擊執行（Mac）：同步最新版 → 用 docs/NEXT_PROMPT.md 啟動 Codex → 關閉 Codex 後只把 REVIEW 檔上傳到 review/ 分支（不推 main）。
# 用於 Figma 公版、範本等工作流本身的二次審查。由 Claude 維護，不需修改。
cd "$(dirname "$0")/.."
export PATH="$HOME/.npm-global/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
if [ ! -d .git ]; then echo "這個資料夾不是 git repo，請把這個視窗截圖給 Claude。"; read -k 1; exit 1; fi
if ! command -v codex >/dev/null; then echo "找不到 codex 指令，請把這個視窗截圖給 Claude。"; read -k 1; exit 1; fi

# 上次直接關掉視窗、還沒上傳的審查結果，先補傳
zsh docs/upload-review.sh

CUR="$(git rev-parse --abbrev-ref HEAD)"
if [ "$CUR" != "main" ]; then
  if ! git switch -q main; then echo "切回 main 失敗，請把這個視窗截圖給 Claude。"; read -k 1; exit 1; fi
fi
echo "同步最新版本中…"
if ! git pull -q --rebase --autostash origin main; then echo "同步失敗，請把這個視窗截圖給 Claude。"; read -k 1; exit 1; fi

if [ ! -s docs/NEXT_PROMPT.md ] || ! grep -q '[^[:space:]]' docs/NEXT_PROMPT.md; then
  echo "docs/NEXT_PROMPT.md 是空的，目前沒有待執行的審查。"; read -k 1; exit 0
fi
echo "即將交給 Codex："; echo "----"; cat docs/NEXT_PROMPT.md; echo "----"
echo "提醒：先打開 Figma 桌面版的公版檔，並啟用 Figwright 外掛。"
codex "$(cat docs/NEXT_PROMPT.md)"

echo "Codex 已關閉，上傳審查結果中…"
zsh docs/upload-review.sh
read -k 1
