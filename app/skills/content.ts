export const skills = [
  {
    slug: "context-handoff", title: "Context Handoff", fa: "بستهٔ تحویل کار",
    desc: "Turn an unfinished task into a compact handoff another agent can resume without rereading the whole chat.",
    descFa: "کار نیمه‌تمام را به یک بستهٔ کوتاه تبدیل کنید تا ایجنت بعدی بدون خواندن کل گفتگو ادامه دهد.",
    prompt: "Use context-handoff to package this task so another agent can resume it.",
    body: `---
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
`,
  },
  {
    slug: "verify-the-change", title: "Verify the Change", fa: "راستی‌آزمایی تغییر",
    desc: "Build a small evidence trail that proves a fix works through the path real users take.",
    descFa: "با چند بررسی مستند نشان دهید تغییر از همان مسیری که کاربر طی می‌کند درست کار می‌کند.",
    prompt: "Use verify-the-change to confirm this fix from the user's entry point.",
    body: `---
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
`,
  },
  {
    slug: "release-note-draft", title: "Release Note Draft", fa: "پیش‌نویس یادداشت انتشار",
    desc: "Translate a set of changes into accurate release notes that say what users gain and what they need to do.",
    descFa: "تغییرات فنی را به یادداشت انتشار دقیق تبدیل کنید تا کاربر نتیجه و اقدام لازم را بداند.",
    prompt: "Use release-note-draft to summarize the changes between these two refs.",
    body: `---
name: release-note-draft
description: Draft release notes or changelog entries from an explicit diff or two version refs, with user-facing changes, upgrade actions, and separate unverified items. Do not publish the notes.
---

# Release Note Draft

Start by establishing the exact base and target. If they are ambiguous, say what you used and why; do not silently substitute unrelated changes.

1. Inspect changed files and PR descriptions together. Prefer behavior observed in tests or implementation over the title of a commit.
2. Group changes by user outcome, not by folder name. Drop refactoring detail unless it changes compatibility, usage, or maintenance expectations.
3. Check for migration steps, renamed routes, permissions, configuration defaults, deprecated behavior, and old data compatibility. Put required actions first.
4. Keep a separate note of items implemented but not validated or not yet released. Do not claim speed, reliability, adoption, or rollout status without evidence.
5. Draft in the target reader's language. Use a short highlights list, an Actions heading only if needed, and links to relevant changes. Treat this as a draft; do not post or publish it.

Use plain language. If the range has no user-visible changes, say so rather than inventing a headline.
`,
  },
] as const
