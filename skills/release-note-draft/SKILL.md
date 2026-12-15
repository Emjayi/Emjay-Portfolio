---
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
