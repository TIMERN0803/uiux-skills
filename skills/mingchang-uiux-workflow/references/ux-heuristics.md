# UX heuristics

Follow [SKILL.md](../SKILL.md) for review modes, evidence status, and priority.

Apply relevant lenses; don't output a full heuristic checklist by default.

**Start with the task.** Identify primary task, entry point, success condition, and what evidence supports that understanding. If requirements are unknown, state the working assumption instead of inventing a persona or business goal.

**Lenses**
- **Visibility & feedback:** current context, selected state, progress, completion. Distinguish a submitted request from a completed operation. A screenshot shows feedback design, not runtime timing.
- **Language & mental model:** labels reflect the user's task, not internal terms; units, dates, categories understandable in context.
- **Control & recovery:** go back, cancel, correct, recover without losing useful work. Confirmation or undo only where the consequence justifies it.
- **Consistency:** equivalent actions share names and behavior. Different priorities may justify different treatments; appearance alone isn't a defect.
- **Prevention:** prevent foreseeable mistakes (ambiguous destructive actions, invalid input, accidental repetition) without blocking legitimate actions.
- **Recognition:** choices, constraints, and needed info available at the decision point.
- **Efficiency:** core path avoids unnecessary decisions and re-entry; shortcuts don't obscure the ordinary path.
- **Hierarchy & density:** reading order leads to the main task; judge spacing/emphasis by comprehension, not taste.
- **Error recovery & help:** explain what happened, what's preserved, what to do next; help where uncertainty occurs.

**Client-request example.** 「客戶要把 CTA 移到底部，合理嗎？」 Determine the intended outcome first. If the action requires reading the preceding content, a bottom CTA may fit. If the page is long and the action central, assess discoverability and whether a repeated or sticky CTA meets the need. Don't call the client wrong without task evidence, and don't approve it just for visual balance.

**Reporting.** Tie each finding to a location, user consequence, and feasible fix. Merge findings with the same cause.
