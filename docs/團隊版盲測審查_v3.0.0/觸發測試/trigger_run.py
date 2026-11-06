#!/usr/bin/env python3
"""團隊版 uiux-workflow 觸發測試（取代 run_eval.py 的偵測方式）。

做法：把團隊版 skill 固定裝在本資料夾的 .claude/skills/uiux-workflow/（跟實際安裝方式相同，
全程只有一份，不會像 run_eval.py 那樣同時產生多份同名 skill），每句請求用 `claude -p` 跑，
讀串流輸出，記錄模型第一個呼叫的 Skill 名稱；直接開始回答文字就記為「沒有呼叫 skill」。
你的帳號從 claude.ai 同步的 skill（包含原版 mingchang-uiux-workflow）也會在清單裡，
所以結果分開記：叫了團隊版、叫了原版、叫了其他 skill、沒有呼叫。
只用 Python 標準函式庫，Python 3.9 可執行。
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

TEAM = "uiux-workflow"
ORIGINAL_HINT = "mingchang-uiux-workflow"


def first_skill_call(query: str, cwd: Path, timeout: int, model: str | None) -> dict:
    cmd = ["claude", "-p", query, "--output-format", "stream-json", "--verbose"]
    if model:
        cmd += ["--model", model]
    start = time.time()
    proc = subprocess.Popen(cmd, cwd=str(cwd), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, encoding="utf-8", errors="replace")
    result = {"skill": None, "outcome": "timeout", "other_tools": []}
    try:
        for line in proc.stdout:
            if time.time() - start > timeout:
                break
            line = line.strip()
            if not line:
                continue
            try:
                ev = json.loads(line)
            except json.JSONDecodeError:
                continue
            t = ev.get("type")
            if t == "assistant":
                for c in ev.get("message", {}).get("content", []):
                    if c.get("type") == "tool_use":
                        if c.get("name") == "Skill":
                            result["skill"] = (c.get("input") or {}).get("skill", "")
                            result["outcome"] = "skill"
                            return result
                        result["other_tools"].append(c.get("name"))
                    elif c.get("type") == "text" and c.get("text", "").strip():
                        result["outcome"] = "answered"
                        return result
            elif t == "result":
                result["outcome"] = "answered" if ev.get("subtype") == "success" else "error:" + str(ev.get("subtype"))
                return result
        return result
    finally:
        if proc.poll() is None:
            proc.kill()
        proc.wait()
        result["seconds"] = round(time.time() - start, 1)


def classify(r: dict) -> str:
    if r["outcome"] != "skill":
        return "none" if r["outcome"] == "answered" else r["outcome"]
    s = r["skill"] or ""
    if s == TEAM or s.endswith(":" + TEAM):
        return "team"
    if ORIGINAL_HINT in s:
        return "original"
    return "other:" + s


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--eval-set", default="trigger-eval.json")
    ap.add_argument("--skill-dir", default="uiux-workflow")
    ap.add_argument("--runs-per-query", type=int, default=3)
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--timeout", type=int, default=120)
    ap.add_argument("--model", default=None)
    args = ap.parse_args()

    root = Path.cwd()
    evals = json.loads(Path(args.eval_set).read_text(encoding="utf-8"))
    target = root / ".claude" / "skills" / TEAM
    target.mkdir(parents=True, exist_ok=True)
    shutil.copy(Path(args.skill_dir) / "SKILL.md", target / "SKILL.md")

    jobs = [(i, e["query"]) for i, e in enumerate(evals) for _ in range(args.runs_per_query)]
    raw: dict[int, list[dict]] = {i: [] for i in range(len(evals))}
    done = 0
    try:
        with ThreadPoolExecutor(max_workers=args.workers) as ex:
            futs = {ex.submit(first_skill_call, q, root, args.timeout, args.model): i for i, q in jobs}
            for f in futs:
                i = futs[f]
                r = f.result()
                r["class"] = classify(r)
                raw[i].append(r)
                done += 1
                print(f"[{done}/{len(jobs)}] {r['class']:<10} {evals[i]['query'][:40]}", file=sys.stderr, flush=True)
    finally:
        shutil.rmtree(target, ignore_errors=True)

    results = []
    for i, e in enumerate(evals):
        runs = raw[i]
        counts: dict[str, int] = {}
        for r in runs:
            counts[r["class"]] = counts.get(r["class"], 0) + 1
        team = counts.get("team", 0)
        either = team + counts.get("original", 0)
        n = len(runs)
        rate = either / n if n else 0
        ok = (rate >= 0.5) if e["should_trigger"] else (rate < 0.5)
        results.append({"query": e["query"], "should_trigger": e["should_trigger"], "runs": n,
                        "team": team, "original": counts.get("original", 0), "counts": counts,
                        "uiux_rate": round(rate, 2), "pass": ok, "detail": runs})
    summary = {"total": len(results), "passed": sum(r["pass"] for r in results),
               "note": "uiux_rate = 叫了團隊版或原版的比例（兩份 description 幾乎相同；同事環境只有團隊版）"}
    print(json.dumps({"method": "trigger_run.py v1", "summary": summary, "results": results}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
