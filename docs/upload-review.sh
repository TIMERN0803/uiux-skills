#!/bin/zsh
# 只上傳 Codex 審查結果（docs/*審查*/REVIEW_*.md）到 review/ 分支，不推 main。由 Claude 維護，不需修改。
# 由「▶︎ 執行 Codex 審查.command」在 Codex 關閉後呼叫；直接關掉 Codex 視窗時，雙擊「⬆ 只上傳審查結果.command」。
cd "$(dirname "$0")/.."
export PATH="$HOME/.npm-global/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"

FILES=("${(@f)$(git -c core.quotepath=false status --porcelain --untracked-files=all -- 'docs/*審查*/REVIEW_*.md' | sed -E 's/^...//; s/^"//; s/"$//')}")
FILES=(${FILES:#})
OTHERS="$(git -c core.quotepath=false status --porcelain --untracked-files=all | grep -v -E 'docs/.*審查.*/REVIEW_.*\.md' )"

if [ -n "$OTHERS" ]; then
  echo "注意：下面這些檔案也有改動，不會上傳（只上傳 REVIEW 檔）："
  echo "$OTHERS"
  echo "----"
fi
if [ ${#FILES} -eq 0 ]; then
  echo "沒有新的審查結果（REVIEW_*.md）可以上傳。"
  exit 0
fi

BR="review/codex-$(date '+%Y%m%d-%H%M')"
CUR="$(git rev-parse --abbrev-ref HEAD)"
git switch -q -c "$BR" || { echo "建立分支失敗，請把這個視窗截圖給 Claude。"; exit 1; }
git add -- "${FILES[@]}"
git commit -q -m "Codex 審查結果 $(date '+%Y-%m-%d %H:%M')"
if git push -q -u origin "$BR"; then
  echo "上傳完成：分支 $BR"
  for f in "${FILES[@]}"; do echo "  $f"; done
  echo "可以回 Claude 說「審查完成了」。"
  osascript -e "display notification \"已上傳到分支 $BR\" with title \"Codex 審查完成\" sound name \"Glass\"" 2>/dev/null || printf '\a'
  git switch -q "$CUR"
else
  echo "上傳失敗（結果還在本機分支 $BR），請把這個視窗截圖給 Claude。"
  exit 1
fi
