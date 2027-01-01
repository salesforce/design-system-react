---
name: bugfix-sweep
description: When you review a design-system-react PR, use this skill if the PR is a bug fix and the author is not a maintainer. It searches the codebase for the same bug and, at the end of the review, offers to open a new draft PR that adds ROADMAP.md follow-ups. Use it with /code-review, "review PR #N", or a review draft in .planning/reviews/.
---

# Bug-fix sweep

An outside contributor's bug fix often shows a bug pattern that exists in other places too. This skill finds those places and offers to track them in `ROADMAP.md` through a separate draft PR.

Run it as part of the review, after the main review and before the verdict.

## Steps

1. **Check if the skill applies.** Stop quietly (no output) if either check fails.
   - The PR is a bug fix: the PR title or a commit starts with `fix`.
     ```sh
     gh pr view N --json title,commits,author --jq '{title, author: .author.login, commits: [.commits[].messageHeadline]}'
     ```
   - The author is not a maintainer:
     ```sh
     gh api repos/salesforce/design-system-react/collaborators/<login>/permission --jq .permission
     ```
     `read` or `none` means not a maintainer. `write`, `maintain` and `admin` are maintainers.
2. **Describe the bug pattern.** Use the root cause from the PR body and diff, not the symptom. Write the pattern in one sentence. Example: "an index for one thing is used as an index into a different array."
3. **Search for the pattern.**
   - Use `rg` and `ast-grep` in `components/` and `utilities/`. Leave out tests, `__docs__` and `__examples__`.
   - Look at sibling components and shared helpers first.
   - Read each hit before you report it.
   - Delegate to a search subagent only if the search covers many folders.
4. **Classify the hits.**
   - **Same bug:** the code is affected now. Give `file:line` and a one-line reason.
   - **Looks like it but is safe:** note it in one line. It gets no roadmap entry.
   - Leave out code that the PR itself fixes.
5. **Check for duplicates.** For each hit, search `ROADMAP.md` (on `origin/master`) and open PRs (`gh pr list --search "<component> <keyword>"`). Leave out hits that are already tracked, and say where they are tracked.
6. **Report.** Add a "Same bug elsewhere" section to the review draft (`.planning/reviews/pr-N.md`) if one exists. Otherwise, put it in the reply.
7. **Ask at the end of the review.** After the verdict, ask the reviewer which "same bug" hits to add, with a "No PR" option: "Create a new draft PR that adds these items to ROADMAP.md?"
   - If there are no hits, say "No other places found" and do not ask.
   - Never edit `ROADMAP.md` in the branch under review.
8. **Create the roadmap PR** for the hits that the reviewer selects.
   - The reviewer must be able to push to `salesforce/design-system-react`. If they cannot, give them the ROADMAP.md text and stop.
   - Create a new worktree next to the current checkout, on a new branch from `origin/master`:
     ```sh
     git fetch origin master
     git worktree add ../roadmap-pr-N -b docs/roadmap-followups-pr-N origin/master
     ```
   - In that worktree, add each hit under its component heading in `### P2 — Additive hardening`, for example ``#### `combobox` ``. The headings use the component folder name and are in name order. If the heading is not there, add it in name order. Put a hit that names more than one component under `#### Several components`. Follow the rules in the comment under `## Prioritized Plan`.
   - Add one item per hit, at the end of its group, in the existing style. Put one blank line between items. Wrap lines at about 95 characters, with a 6-space continuation indent:
     ```md
     - [ ] `<component>` — <bug> (`<file>`). Same bug as #N.
     ```
   - Commit as `docs(roadmap): track the <short bug> found while reviewing #N`.
   - Push to `origin` (`salesforce/design-system-react`).
   - Open the PR with `gh pr create --draft --base master`. Fill in `docs/PULL_REQUEST_TEMPLATE.md`. The body lists the hits and links #N.
   - Report the PR URL and the worktree path.

## Rules

- Do not post review comments to GitHub. The roadmap PR in step 8 is the only GitHub action, and only after the reviewer says yes.
- Always open the roadmap PR as a draft. Draft PRs skip the billed Chromatic build. Do not mark it ready.
