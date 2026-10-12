#!/usr/bin/env python3
"""Build a single-file SKILL.md (references inlined as appendices) for claude.ai.

Usage: python3 tools/build_single_file.py [output_path]
Default output: dist/mingchang-uiux-workflow.single.md (not committed).
"""
import os, re, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skills', 'mingchang-uiux-workflow')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist', 'mingchang-uiux-workflow.single.md')
text = open(os.path.join(root, 'SKILL.md'), encoding='utf-8').read()
m = re.match(r'---\n(.*?)\n---\n', text, re.S)
fm = m.group(1)
desc = re.search(r'^description:\s*(.*)$', fm, re.M).group(1).strip()
body = text[m.end():].lstrip('\n')
names = {}
for n, f in re.findall(r'\[R(\d+)\]\(references/([\w\-]+)\.md\)', body):
    names[int(n)] = f
unlink = lambda s: re.sub(r'\[(R\d+)\]\((?:references/)?[\w\-]+\.md\)', r'\1', s)
body = unlink(body)
body = body.replace('references R1–R10 (in `references/`) hold domain detail. Read only the references the current task needs', 'appendices R1–R10 hold domain detail. Read only the appendices the current task needs')
body = body.replace('## 8. Reference index', '## 8. Appendix index')
parts = ['\n---\n\n# Appendices\n']
for n in sorted(names):
    r = open(os.path.join(root, 'references', names[n] + '.md'), encoding='utf-8').read()
    lines = r.split('\n')
    title = lines[0].lstrip('# ').strip()
    rest = '\n'.join(lines[1:])
    rest = re.sub(r'\n*Follow \[SKILL\.md\]\(\.\./SKILL\.md\) for review modes, evidence status, and priority\.\n*', '\n', rest, count=1)
    rest = re.sub(r'^## ', '### ', rest, flags=re.M)
    rest = unlink(rest)
    parts.append(f'\n## R{n} · {title}\n{rest.strip()}\n')
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, 'w', encoding='utf-8').write(f'---\nname: mingchang-uiux-workflow\ndescription: {desc}\n---\n\n' + body.rstrip() + '\n' + ''.join(parts))
print(out, len(open(out, encoding='utf-8').read()))
