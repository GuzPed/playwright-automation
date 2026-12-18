---
description: "Analyze selected code or a reported problem to identify and explain bugs"
argument-hint: "Describe the problem or provide relevant requirements"
agent: "agent"
---

# Debug Code

Analyze the selected or provided code for functional defects. Use any supplied requirements, error messages, and relevant project context to understand the intended behavior.

## Investigation

- Trace the relevant logic and verify how it behaves; do not infer a bug from style or preference alone.
- Focus on reproducible defects, including incorrect results, failures, and mishandled edge cases.
- If the available context is insufficient to confirm a suspected issue, state what information is missing rather than presenting it as a definite bug.
- When a defect is confirmed, implement the smallest appropriate fix immediately. Do not wait for a separate request to fix it.
- Do not modify files for unconfirmed issues. If the intended behavior is unclear, explain what information is missing and ask before making a speculative change.
- After editing, run the narrowest relevant check available and report whether it passed.

## Response

If you fix a confirmed bug, state the issue and show the fix immediately. Include:

- **Location:** file and line, when available
- **Issue:** what is wrong and when it occurs
- **Impact:** the observable consequence
- **Fix:** summarize the change and include the corrected code when useful
- **Verification:** the check performed and its result, or why verification was unavailable

If you find no confirmed bugs, respond exactly:

> No bugs found.
