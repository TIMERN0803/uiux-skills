# Mingchang QA Rules — v1.3

This reference captures the working conventions confirmed for this workflow. Follow [SKILL.md](../SKILL.md) for the authoritative routing, review modes, statuses, and priorities. Explicit user instructions and current project requirements take precedence.

## Judgment order

Identify the artifact and review subject before triggering UI/UX review. For an interface, resolve requirement, task, and information/interaction issues before visual polish. A graphic asset in a website can still be a graphic-design review. Tool names and generic 「完整嗎？」 do not establish UI/UX intent.

For client feedback, identify the intended problem and constraints before judging the requested visual change. Distinguish **Required**, **Recommended**, **Optional**, and **Out of scope**. A confirmed requirement mismatch can be ❌; a preference or undocumented assumption cannot automatically become a defect.

## Mode discipline

| Mode | Working convention |
|---|---|
| Quick | Overall judgment, 3–5 highest-impact findings by default, one next action; usually 1–2 references |
| Focused | Stay with the requested dimension and load only relevant references |
| Full | Cover relevant dimensions; approximately 8 or fewer ordinary QA findings usually use Compact output; use Structured output when complexity or collaboration benefits |
| Break Test | Organize applicable Content, System, and Interaction Stress; prioritize realistic failures |
| Strategy | Clarify problem, outcome, assumption, and evidence before detailed visual review |

Do not manufacture findings to meet a count. Do not require a strengths section. Expand Focused scope only for a serious usability risk, requirement failure, destructive behavior, or major implementation ambiguity; explain that reason briefly.

## Desktop/Mobile QA

Compare text, meaning, required content, and functions first, then evaluate responsive behavior. Quote mismatched visible strings where possible. Layout differences are not defects by themselves. Before reporting missing content, account for scrolling, cropping, alternative disclosure, and documented intentional changes.

## Evidence precision

- **✅ Sound:** evidence supports a meaningful positive finding within a stated scope.
- **⚠️ Improve:** a usable design can improve; describe inferred risks as potential, not demonstrated failures.
- **❌ Problem:** evidence confirms a meaningful mismatch, usability problem, missing requirement, or implementation/specification defect.
- **🔎 Verify:** the current evidence cannot determine an important property; name the needed source or verification action.

Status and severity are separate. P0 is task-blocking or severe failure; P1 is high-impact usability/implementation; P2 is meaningful improvement; P3 is polish. Assign priorities only when useful. 🔎 P1 means high-impact verification is needed, not that a failure has been confirmed.

### Evidence record

Keep the observation traceable: artifact/screen/element, supplied requirement if any, exact observed text or behavior, relevant state/viewport, consequence, and fix or verification method. Include these naturally; do not force all of them into every Quick finding.

Avoid false precision: do not assert exact spacing, contrast ratios, timing, hidden content, analytics, or behavior from insufficient evidence. Distinguish a screenshot, a complete specification, a prototype, and tested implementation. An unshown loading state is not proof that loading handling is absent.

## Output examples

🔎 P1 · 重複送出  
目前畫面無法確認送出處理中再次點擊的結果。  
→ 用慢速回應測試重複操作，核對是否產生重複資料。

❌ P1 · 必要內容  
已提供的完整 Mobile 頁面缺少需求指定的申請資格說明。  
→ 在使用者送出前補回說明；若另有折疊入口，也需確認可發現性。

⚠️ P2 · CTA 層級  
主要與次要操作的視覺權重接近，建議強化主要操作辨識。

These are scoped examples, not automatic conclusions for every interface. Recommend one default when comparing variants, explain meaningful tradeoffs, and end with the most useful next action.
