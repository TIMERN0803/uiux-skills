# UX Heuristics — v1.3

Use for usability, feedback, consistency, navigation, recovery, and cognitive load. The mode, evidence status, and priority rules in [SKILL.md](../SKILL.md) govern the review. Apply relevant lenses; do not output a complete heuristic checklist by default.

## Start with the task

Identify the user's primary task, entry point, success condition, and what evidence supports that understanding. If requirements are unknown, state the working assumption instead of inventing a persona or business goal. Review requirement and task failures before visual polish.

## Decision lenses

- **Visibility and feedback:** Can users identify the current context, selected state, progress, and completion? Distinguish a submitted request from a completed operation. A screenshot can show a feedback design but cannot establish runtime timing.
- **Language and mental model:** Do labels reflect the user's task rather than internal system terminology? Are units, dates, and categories understandable in context?
- **Control and recovery:** Can users go back, cancel, correct input, or recover after failure without losing useful work? Require confirmation or undo only where the consequence justifies it.
- **Consistency:** Do equivalent actions use consistent names and behavior? Different priorities or contexts may justify different treatments; appearance alone does not establish a defect.
- **Prevention:** Does the interface prevent foreseeable mistakes without blocking legitimate actions? Check ambiguous destructive actions, invalid inputs, and accidental repetition where relevant.
- **Recognition:** Are choices, constraints, and needed information available at the decision point? Avoid forcing users to remember details from another screen.
- **Efficiency:** Does the core path avoid unnecessary decisions and repeated entry? Advanced shortcuts should not obscure the ordinary path.
- **Hierarchy and density:** Does reading order lead toward the main task? Evaluate spacing, grouping, and emphasis by their effect on comprehension, not a preferred aesthetic.
- **Error recovery and help:** Does the interface explain what happened, what is preserved, and what the user can do next? Place help where users encounter uncertainty.

## Client-request example

「客戶要把 CTA 移到底部，合理嗎？」

Determine the intended outcome first. If the action requires reading the preceding information, a bottom CTA may fit the task. If the page is long and the action is central, assess discoverability and whether a repeated CTA or suitable sticky action meets the requirement. Do not label the client's preference wrong without task evidence, and do not approve it solely for visual balance.

## Reporting

Connect each finding to a concrete location, user consequence, and feasible correction. Merge findings with the same cause. Reserve ✅ for meaningful supported strengths. A suspected runtime issue is 🔎 with a verification method, not a confirmed ❌. A visual improvement may be ⚠️ without implying a measured usability failure.
