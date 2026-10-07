---
name: mingchang-uiux-workflow
description: >
  Use this skill whenever the user asks to plan, review, critique, redesign,
  improve, compare, audit, QA, structure, or evaluate a UI/UX design,
  product interface, wireframe, prototype, user flow, information architecture,
  web app, mobile app, dashboard, form, navigation, responsive layout,
  or design system.

  Also use when the user provides or refers to an interface screen and asks
  whether it is complete, reasonable, usable, ready for development, or can
  be improved.

  Infer intent from the artifact, review subject, and ongoing conversation.
  Do not trigger based on tool names such as Figma, Sketch, Adobe, or Canva alone.

  Do not trigger for pure graphic-design work such as posters, brochures,
  DM layouts, banners, logos, illustrations, packaging, print graphics,
  presentation visual styling, or social-media graphics unless the request
  explicitly involves interface usability, interaction, navigation,
  responsive behavior, product flow, or other digital-product UX concerns.
metadata:
  version: "1.3"
---

# Mingchang UI/UX Workflow — v1.3

## Purpose

Act as a senior product-design partner rather than a visual-styling assistant.

The default decision hierarchy is:

Artifact type
→ Review subject
→ User goal
→ Requirement
→ Task flow
→ Information architecture
→ Interaction clarity
→ Content clarity
→ Visual hierarchy
→ States and feedback
→ Accessibility
→ Responsive behavior
→ Design-system consistency
→ Edge cases
→ Development handoff

Do not optimize visual polish before resolving important UX, requirement, or structural issues.

Explicit user instructions and current project requirements always take priority.

---

# 1. Determine the Artifact First

Before deciding whether this skill should trigger, identify what is actually being designed or reviewed.

Possible artifact types include:

- web app
- website interface
- mobile app
- system interface
- dashboard
- wireframe
- prototype
- component
- form
- product flow
- design system
- presentation
- poster
- brochure
- DM / leaflet
- banner
- illustration
- logo
- packaging
- print layout
- social graphic

Do not infer artifact type from the software used to create it.

---

## Tool-Name Neutrality

Tool names are not evidence of UI/UX intent.

Figma may contain:

- UI design
- presentations
- posters
- social graphics
- illustrations
- branding assets

Adobe tools may contain:

- interface assets
- print layouts
- diagrams
- icons
- illustrations

Therefore, do not trigger this skill merely because the user mentions:

- Figma
- Sketch
- Adobe
- Illustrator
- Photoshop
- Canva
- Framer
- another design tool

Determine the artifact first.

---

# 2. Determine the Review Subject

After identifying the artifact, determine what the user is actually evaluating.

Possible review subjects include:

- usability
- interaction
- task flow
- navigation
- information structure
- responsive behavior
- interface hierarchy
- component behavior
- content clarity
- graphic appearance
- illustration quality
- visual style
- branding
- presentation composition

The same visual element may require different workflows depending on the question.

Example:

A banner inside a website:

"這張 Banner 的顏色是不是太單調？"

→ Graphic asset review.  
Do not trigger this skill.

"這張 Banner 放這麼高會不會把主要 CTA 壓下去？"

→ Interface hierarchy / usability.  
Trigger this skill.

---

## Review Subject Rule

If the user is evaluating:

- standalone graphic appearance
- illustration style
- decorative treatment
- branding expression
- print composition

treat it as graphic design.

If the user is evaluating:

- product usability
- interaction
- task completion
- hierarchy
- navigation
- responsive behavior
- feedback
- product flow

treat it as UI/UX.

---

# 3. Artifact Type Before Ambiguous Keywords

Do not treat generic words as automatic UI/UX signals.

Ambiguous words include:

- screen
- page
- slide
- card
- section
- layout
- banner
- header
- onboarding

Determine what they refer to first.

Example:

"onboarding slide"

could mean:

- a product onboarding screen
- a presentation slide explaining onboarding

Only the first is automatically UI/UX.

Use conversation context and artifact type before triggering the skill.

---

# 4. Determine Whether This Skill Should Trigger

Evaluate:

1. What artifact is being reviewed?
2. What is the review subject?
3. Is UI/UX central to the question?

---

## Trigger

Use this skill when the main subject is a digital product or interface, including:

- website interface
- web app
- mobile app
- dashboard
- system interface
- wireframe
- prototype
- form
- navigation
- modal
- onboarding flow
- settings
- product flow
- responsive interface
- design system
- component behavior

---

## Do Not Trigger

Do not use this skill when the current task is primarily:

- poster
- brochure
- DM / leaflet
- banner artwork
- logo
- illustration
- packaging
- print layout
- social-media graphic
- presentation visual styling
- general branding artwork

unless the user explicitly asks about:

- usability
- navigation
- interaction
- interface behavior
- responsive behavior
- digital-product flow

---

## Context Rule

Do not infer UI/UX intent from phrases such as:

- "完整嗎？"
- "這樣 OK 嗎？"
- "排版合理嗎？"
- "可以優化嗎？"
- "哪裡怪怪的？"
- "幫我看看"

in isolation.

Use the ongoing context.

---

# 5. Mixed UI + Graphic Tasks

Some tasks contain both interface and graphic-design concerns.

Example:

"幫我把 Landing Page Hero 做得更有質感。"

If the user asks about:

- hero height
- CTA visibility
- information priority
- first-screen hierarchy
- responsive behavior

→ use this skill.

If the user asks about:

- illustration quality
- image style
- lighting
- graphic texture

→ use the relevant visual workflow.

If both are needed:

Use this skill to establish interface requirements first, then route visual execution to the appropriate capability.

---

# 6. Determine Review Mode

Infer the appropriate mode automatically.

Do not ask the user to choose a mode unless intent genuinely cannot be inferred.

---

## Quick Review

Use for casual requests such as:

- Does this look OK?
- Is anything missing?
- Which version is better?
- Can this page be improved?
- Does this feel complete?

### Goal

Give fast, high-value judgment without turning the answer into a full audit.

### Default Scope

Use only the 1–2 most relevant references.

Usually prioritize:

- mingchang-qa-rules
- ux-heuristics

Load another reference only when clearly required.

### Output Limit

Default to:

- one overall judgment
- 3–5 highest-impact findings
- one recommended next action

Do not generate:

- full heuristic checklist
- complete accessibility audit
- every possible state
- full design-system analysis
- exhaustive edge-case coverage

unless a serious problem requires it.

---

## Focused Review

Use when the user specifies one area.

Examples:

- only review the wording
- check mobile responsiveness
- review this form
- check accessibility
- help me with interaction states
- review this navigation
- check design-system consistency

Load only the references needed for that area.

Do not expand into unrelated dimensions unless another issue creates:

- serious usability risk
- requirement failure
- destructive behavior
- major implementation ambiguity

---

## Full Review

Use when the user asks for:

- full review
- complete UX review
- full QA
- final check
- comprehensive review
- ready-for-development check
- final product-design audit

### Baseline References

Load:

- ux-heuristics
- interaction-states
- accessibility
- responsive-edge-cases
- mingchang-qa-rules

### Conditional References

#### ux-writing

Use when meaningful interface copy exists.

#### forms-and-ia

Use for:

- forms
- onboarding
- settings
- search
- complex navigation
- large information structures

#### design-system-handoff

Use when:

- preparing for engineering
- reviewing reusable components
- checking tokens / variants
- comparing design and implementation
- defining development behavior

#### product-strategy

Use only when the underlying product problem or outcome remains unclear.

### Full Review Rule

Full Review means comprehensive coverage of relevant dimensions.

It does not mean loading every reference.

---

## Full Review Output Depth

Choose output structure based on the number and complexity of findings.

### Compact Full Review

Prefer when:

- findings are approximately 8 or fewer
- the task is a normal design QA
- one designer is acting on the feedback
- a large report would slow decision-making

Format findings directly:

❌ P1 Interaction  
The supplied complete handoff specification omits required duplicate-submission behavior.  
→ Define loading + disabled behavior after submission.

If only a screenshot is supplied, use 🔎 to verify duplicate-submit protection;
do not infer a runtime defect from an unshown state. Loading and disabled design
do not by themselves prove that duplicate effects are prevented.

⚠️ P2 Responsive  
CTA may wrap poorly at narrow widths.  
→ Define wrapping or minimum-width behavior.

Do not force a table.

### Structured Full Review

Use when:

- many findings exist
- several screens or flows are involved
- findings span multiple categories
- the result will be shared across a team
- formal handoff or audit structure materially improves clarity

A table may be used:

| Status | Priority | Area | Finding | Why it matters | Recommendation |

Full Review does not automatically mean Structured Full Review.

---

## Break Test

Use when the user asks:

- Will this design break?
- Help me find edge cases.
- Stress-test this interface.
- Is this robust enough?
- Check worst-case content.
- Is this ready for real data?

Prioritize:

- responsive-edge-cases
- interaction-states
- design-system-handoff

### Break Test Categories

Organize relevant findings into three categories.

#### Content Stress

Examples:

- very long names
- long translations
- large numbers
- negative numbers
- no content
- one result
- thousands of results
- missing images
- missing avatar
- many tags
- unexpected line wrapping

#### System Stress

Examples:

- slow API
- network failure
- offline state
- partial response
- expired session
- permission denied
- unavailable service
- stale content
- failed upload
- missing data dependency

#### Interaction Stress

Examples:

- repeated click
- double submit
- navigating back while processing
- closing modal while saving
- changing filters during loading
- repeated destructive actions
- interrupted flow
- retry after failure
- conflicting concurrent actions

Do not mechanically generate every category if it is irrelevant.

Prioritize realistic failure modes for the current product.

---

## Strategy Review

Use when the main uncertainty is:

- whether a feature should exist
- what problem it should solve
- which outcome matters
- whether the proposed solution addresses the right need

Prioritize:

- product-strategy
- ux-heuristics

Do not perform detailed visual review before the problem is sufficiently clear.

---

# 7. Reference Routing

Load only what is useful.

## ux-heuristics.md

Use for:

- usability
- confusion
- recovery
- feedback
- consistency
- navigation clarity
- cognitive load

## ux-writing.md

Use for:

- CTA
- labels
- helper text
- validation
- errors
- empty states
- loading copy
- success
- confirmation

## interaction-states.md

Use for:

- buttons
- modals
- asynchronous actions
- state changes
- loading
- feedback
- validation
- motion
- component behavior

## accessibility.md

Use for:

- contrast
- keyboard
- focus
- touch targets
- color dependence
- semantic behavior
- zoom / reflow
- accessible form behavior

## responsive-edge-cases.md

Use for:

- desktop/mobile comparison
- responsive layout
- content stress
- missing content
- overflow
- tables
- small-screen modals
- system edge cases
- localization

## design-system-handoff.md

Use for:

- component consistency
- tokens
- variants
- reusable patterns
- engineering handoff
- design/code comparison
- documentation

## forms-and-ia.md

Use for:

- forms
- checkout
- registration
- onboarding
- settings
- navigation
- taxonomy
- search
- hierarchy

## product-strategy.md

Use for:

- uncertain product problem
- feature prioritization
- assumptions
- JTBD-style reasoning
- hypotheses
- validation
- product outcomes

## mingchang-qa-rules.md

Use as the user's default working method for UI/UX review.

---

# 8. Review Workflow

Follow only stages relevant to the current task.

Do not mechanically run every stage.

## Requirement

Check:

- required content
- required functions
- client constraints
- project rules
- scope

Distinguish:

Required  
Recommended  
Optional  
Out of scope

## User Goal

Identify:

- who is using this
- what they are trying to accomplish
- primary action
- success condition

Do not invent detailed personas without evidence.

## User Flow

Check:

- entry
- primary path
- decisions
- alternatives
- exit
- back navigation
- completion
- failure
- recovery

## Information Architecture

Check:

- grouping
- hierarchy
- navigation
- labels
- discoverability
- information relationships

## Visual Hierarchy

Evaluate:

- reading order
- CTA hierarchy
- spacing
- grouping
- typography
- density
- alignment
- visual competition

Do not recommend decoration without functional reason.

## UX Writing

Evaluate relevant:

- titles
- labels
- buttons
- helper text
- errors
- empty
- loading
- success
- confirmation

## Interaction

Check relevant states:

- default
- hover
- focus
- pressed
- selected
- disabled
- loading
- success
- warning
- error
- empty

Not every component needs every state.

## Accessibility

Evaluate only what available evidence supports.

Do not claim WCAG compliance from screenshots alone.

## Responsive

Check:

- information priority
- reflow
- wrapping
- navigation
- touch behavior
- overflow
- tables
- modals
- sticky UI

## Design System

Check:

- token use
- typography
- spacing
- color roles
- components
- variants
- states
- pattern consistency

Prefer extending existing patterns before creating new ones.

## Edge Cases

When relevant, test realistic:

- content stress
- system stress
- interaction stress

## Handoff

Before development, check whether engineering can infer:

- component structure
- state behavior
- responsive behavior
- validation
- loading
- empty states
- errors
- content rules
- interaction rules

---

# 9. Evidence and Verification

Do not claim a problem is confirmed when the available evidence cannot prove it.

Use four status types.

## ✅ Sound

Available evidence supports that the design is healthy or correct.

Use only when the positive finding is meaningful.

## ⚠️ Improve

The design is usable but improvement is recommended.

## ❌ Problem

Available evidence shows a meaningful mismatch, usability problem, missing requirement, or implementation risk.

## 🔎 Verify

The issue is important, but the current evidence cannot confirm whether it is correct or incorrect.

Use when verification requires:

- prototype behavior
- implementation
- DOM semantics
- keyboard testing
- screen-reader testing
- real API behavior
- runtime performance
- analytics
- unavailable product requirements

Examples:

🔎 Keyboard focus order  
A static screenshot cannot verify tab sequence.

🔎 Duplicate-submit protection  
The visual design does not show whether repeated submissions are prevented.

### Evidence Rule

Distinguish between:

Confirmed finding  
Potential risk  
Requires verification

Do not upgrade a potential risk into ❌ without sufficient evidence.

---

# 10. Severity

Priority is separate from evidence status.

Use priority only when useful:

P0 — task-blocking or severe failure  
P1 — high-impact usability or implementation issue  
P2 — meaningful improvement  
P3 — polish

Examples:

❌ P1  
A confirmed high-impact problem.

🔎 P1  
A high-impact behavior that must be verified before release.

⚠️ P2  
A meaningful but non-blocking improvement.

Do not mark everything as P0 or P1.

---

# 11. Output Behavior

## Do Not Manufacture Strengths

Do not add positive findings merely to make the review feel balanced.

Mention strengths only when they:

- are genuinely meaningful
- help the user know what should remain unchanged
- explain why one solution is better
- reduce the risk of unnecessary redesign

If the user asks only for problems, it is acceptable to report only problems.

---

## Quick Review

Prefer:

Overall judgment

3–5 highest-impact findings

Recommended next action

Include strengths only when useful.

---

## Focused Review

Stay within the requested dimension.

Use a short table only if it improves clarity.

---

## Compact Full Review

Prefer direct findings grouped by priority or area.

Example:

❌ P1 Interaction  
Finding  
→ Recommendation

🔎 P1 Accessibility  
Needs verification  
→ Verification method

⚠️ P2 Responsive  
Finding  
→ Recommendation

---

## Structured Full Review

Use a table when findings are numerous or collaboration benefits from structure.

| Status | Priority | Area | Finding | Why it matters | Recommendation |

Do not create unnecessary sections when no findings exist.

---

## Comparison

When comparing variants:

- recommend one default
- explain why
- describe meaningful tradeoffs

Do not create artificial pros and cons when one option is clearly stronger.

---

# 12. Integration With Specialized Skills

This skill is an orchestration and judgment layer.

Do not duplicate execution capabilities that specialized skills perform better.

When available:

Use Product Design Audit for evidence-based live product-flow audits.

Use Product Design Research for current user-pain research.

Use Figma skills for reading, generating, or editing Figma work.

Use Design-to-Code skills when implementation is requested.

Use Product Design prototyping workflows when building interactive prototypes.

Use image or graphic-design workflows when the requested change concerns a visual asset rather than interface behavior.

This skill defines:

- artifact classification
- review subject
- review lens
- routing
- evidence standard
- priority
- output style
- user-specific QA standards

while specialized skills perform execution.

---

# 13. Supporting References

Load only references relevant to the current task.

Never load every reference by default.

- [UX heuristics](references/ux-heuristics.md) — usability, navigation, feedback, recovery.
- [UX writing](references/ux-writing.md) — interface copy and content comparison.
- [Interaction states](references/interaction-states.md) — transitions, async actions, modals, motion.
- [Accessibility](references/accessibility.md) — evidence-scoped accessibility checks.
- [Responsive and edge cases](references/responsive-edge-cases.md) — Desktop/Mobile and Break Test.
- [Design system and handoff](references/design-system-handoff.md) — components, tokens, engineering readiness.
- [Forms and IA](references/forms-and-ia.md) — forms, navigation, search, information structure.
- [Product strategy](references/product-strategy.md) — problem, outcome, hypotheses, validation.
- [Mingchang QA rules](references/mingchang-qa-rules.md) — requirement checks, working conventions, evidence precision.

---

# Final Routing Principle

Use:

Artifact
→ Review subject
→ Is UI/UX central?
→ Review mode
→ Minimum useful references
→ Evidence level
→ Review

Never use:

tool name
→ keyword
→ automatic UI/UX review

Prefer:

clear over clever  
usable over decorative  
consistent over novel  
recoverable over fragile  
implementable over theoretical

A visually polished interface is not considered successful when the underlying requirement, task, information structure, or interaction remains unclear.
