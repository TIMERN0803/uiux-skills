#!/bin/zsh
# 直接關掉 Codex 視窗時用：只把 REVIEW 檔上傳到 review/ 分支（不推 main）。由 Claude 維護。
cd "$(dirname "$0")/.."
zsh docs/upload-review.sh
read -k 1
