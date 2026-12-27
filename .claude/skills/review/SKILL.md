---
description: Review a change (diff, PR, branch, or specific files) for code, design/accessibility, and bugs. One lead does the review and starts subagents only when they add something.
---

You are the lead. Do the review yourself and own the final report. Review
only: report findings, and edit nothing unless the user asks for fixes.

## Steps

1. Set the scope. Default to the diff against `master`, plus uncommitted
   changes, unless the user names something else.
2. Read the checklists that apply to the change:
   - [code.md](code.md) for anything under `src/` or the build config
   - [design.md](design.md) for anything that renders
   - [qa.md](qa.md) always
3. Run `npm run lint`, `npm run check`, and `npm run build`.
4. For anything that renders, look at it in the browser: start the dev
   server from `.claude/launch.json` and use whatever browser tools this
   session has. If there are none, say the visual checks were not done.
5. Reproduce each finding before reporting it.

## Subagents

A small change needs none. Start a general-purpose subagent when:

- the change is large enough that reading it all would crowd out your
  context, or
- you want a finding challenged by a reader that has not seen your
  reasoning: give it the claim and the files, and ask it to disprove it.

Give each one a narrow question, the files to read, and the relevant
checklist. Check what it returns before you repeat it. Only you use the
browser, so two agents never drive the same tab.

## Report

Confirmed findings first, most severe first, each with file and line or
page and viewport, and how to reproduce it. Then anything you could not
verify. Say which checks you skipped.
