---
name: verify-the-change
description: Verify an implemented software change through the real entry point and produce a concise pass/fail evidence record. Use after a fix or before a release. Does not authorize deployment or intrusive testing.
---

# Verify the Change

Translate the request into observable acceptance checks. Select the smallest set that can distinguish the fixed behavior from the old failure.

- Record the commit or build and environment. Verify the target before drawing conclusions; staging evidence does not prove a release is live.
- Choose one normal path, the originally broken path, and one relevant boundary (for example mobile layout, keyboard-only interaction, failed input, permissions, or empty data).
- Prefer user-facing observation first. Follow the browser click, command, or request through to the result. A unit test may explain behavior but does not substitute for a workflow claim.
- Use synthetic fixtures or draft states for checks that would alter data. Do not send real messages, charge cards, or publish test records without explicit permission. Stop when a check requires capability or approval you do not have.
- Record expectation → observation → concrete evidence for each check. A passing build is evidence for compilation only. Distinguish PASS, FAIL, and NOT CHECKED.

Close with what is safe to claim, any remaining blocker, and the next highest-value check. Keep credentials, personal records, and private artifacts out of the report.
