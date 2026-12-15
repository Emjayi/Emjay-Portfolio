---
name: context-handoff
description: Package an unfinished coding, research, or operational task for another agent or session to resume from evidence rather than rereading the conversation. Use for handoff, context compaction, or cross-agent transfer; not for marking work complete.
---

# Context Handoff

Produce a standalone handoff with these headings: Outcome, Constraints, Verified state, Open risks, Next action, Pointers.

1. Recheck the current state at the authoritative location (working tree, build, document, or service). Separate what was observed from what was inferred. State which repository/ref, environment, or source version was checked.
2. Capture decisions with their rationale only when rerunning the decision would waste work. List rejected approaches only if they are likely to be retried.
3. Record the exact next action and its success criterion. If a blocker needs a human or an unavailable capability, name the missing input and a safe action the successor can do independently.
4. Give narrow pointers (path plus symbol, PR, URL, or logical resource name). Mention uncommitted work explicitly. Omit secrets and private user data not required for the successor.
5. Label each material claim as confirmed, reported, or unverified. Distinguish work prepared from work published. Never imply a handoff grants permission to publish, deploy, send, or spend.

Aim for one screen. Put detailed logs or supporting research behind one documented pointer, not inside the handoff.
