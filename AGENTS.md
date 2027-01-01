# Agent Guide: Design System React

Instructions for AI coding agents (and a quick-start for humans) working in this repo. For conventions and rationale, read [docs/codebase-overview.md](docs/codebase-overview.md) — start at [Creating a New Component](docs/codebase-overview.md#creating-a-new-component) before writing component code. Human contributor setup is in [CONTRIBUTING.md](CONTRIBUTING.md), and [How we use AI](CONTRIBUTING.md#how-we-use-ai) says how agent output is reviewed.

## Commands

Setup: Node >= 24 (`.nvmrc`), `npm install`, then `npx playwright install chromium` for the browser test project.

Never run bare `npm test` — it starts Vitest in watch mode and will not exit.

| Command                  | Purpose                                                                        |
| ------------------------ | ------------------------------------------------------------------------------ |
| `npm run typecheck`      | `tsc --noEmit`                                                                 |
| `npm run lint`           | ESLint; must be 0 errors and 0 warnings (`--max-warnings=0`)                   |
| `npm test -- --run`      | All tests: jsdom `unit` project, real-browser `browser` project, and snapshots |
| `npm test -- --run -u`   | Same, and regenerate story HTML snapshots                                      |
| `npm run build`          | Type-check, library build, `.d.ts`, entry shims                                |
| `npm run test:snapshots` | Story HTML snapshot suite only (~3s)                                           |
| `npm run api:check`      | Fail if the committed public API snapshot in `api/` is stale (~2s)             |
| `npm run api:update`     | Regenerate `api/` from the emitted `.d.ts`                                     |
| `npm run api:compat`     | Classify type changes vs. `origin/master` as breaking or additive (advisory)   |
| `npm run test:packed`    | Install the `npm pack` tarball into ESM, CJS and TS consumers (~10s)           |
| `npm run eval:llm-docs`  | Agent writes 5 tasks from `dist/llms/` only; graded pass rate (paid, local)    |
| `npm run test:ci`        | Everything CI runs: typecheck, test, API snapshot, build, packed install, lint |

Add a new command next to the related row, not at the end of the table. Run `npm run test:ci` before requesting review. A husky pre-push hook runs `test:snapshots` and `api:check` and blocks the push if either snapshot is stale.

## Things that are easy to miss

Add a new item inside its topic, not at the end of the list.

### Tests and snapshots

- **Stories are test fixtures, not just demos.** Every story in `components/**/__docs__/*.stories.{jsx,tsx}` (except portal-rendered ones, which need component tests instead) is rendered into `components/__tests__/__snapshots__/story-snapshots.test.jsx.snap`. If you add, remove, or change a story, or change a component's rendered markup, run `npm test -- --run -u`, review the snapshot diff, and commit it in the same PR.
- **A filtered test run does not run the snapshot suite.** `npm test -- --run components/combobox` skips `components/__tests__/story-snapshots.test.jsx`. Always finish with an unfiltered run.
- **Local runs write new snapshots silently.** Outside CI, a plain `npm test -- --run` passes and writes snapshots for new stories without failing; CI then fails if they aren't committed. `test:ci` and `test:snapshots` pass `--update=none` to behave like CI. Check `git status` for `.snap` changes before pushing.
- **Unexpected console output has a budget of 0.** Any test that writes `console.error`/`console.warn` is listed after the run (and, on a PR, annotated on the test file and in the job summary); the run fails past `maxWarnings` in `scripts/vitest-console-reporter.ts`. Fix the cause, or assert an expected warning with `vi.spyOn(console, '<method>')`. Lint warnings are annotated on the PR the same way. Build warnings are printed and never fail.
- **Coverage has a floor.** `npm run test:ci` runs with `--coverage` and fails when coverage of `components/` and `utilities/` is below `coverage.thresholds` in `vitest.config.ts`. Add tests; don't lower the floor to land a change (see [Coverage Expectations](docs/codebase-overview.md#coverage-expectations)). Scripts are not in that number, but each script you add or change needs a test.
- **jsdom vs. browser tests.** Tests that need a real browser (focus traversal, layout/measurement) go in `*.browser.test.jsx`; everything else is jsdom.
- **Run axe on the open state.** A component that opens or expands needs a browser test that renders it open and calls `expectNoAxeViolations()` (`components/__tests__/axe.ts`). Closed, axe can't see the popup and exempts `aria-expanded="false"`. See [Automated Accessibility Assertions](docs/codebase-overview.md#automated-accessibility-assertions).

### Stories and examples

- **Stories must use the component's real prop API.** Cross-check against `components/<name>/__examples__` and `types.ts`; stories written against an assumed API are a common source of "component looks broken" reports.
- **Stories are LLM docs too.** `npm run build:llm-docs` writes each story into `dist/llms/components/<name>.md`. Write new or substantially changed stories as `.tsx` with control stories (`args` only) and recipe stories (a typed `__examples__/*.tsx` file shown with `recipeParameters`), tagged `controls` and `recipe`, as in [Writing stories](docs/codebase-overview.md#writing-stories). Recipes import from the package root (`import { Button, type ButtonProps } from '@salesforce/design-system-react'`), not `~/components`.
- **Restoring or mirroring existing behavior** (stories lost in a rewrite, parity with another implementation): build the inventory from git (`git show <old-ref>:<path>`, `git log --follow`), not from memory, and list the before/after set in the PR description.

### Types and lint

- **Types are the contract.** Runtime PropTypes were removed in the TypeScript migration; the generated `.d.ts` files are what consumers get.
- **The public types are snapshotted in `api/`.** It holds the `.d.ts` that `npm run build` emits for every file the `package.json` `exports` map publishes, with comments stripped. Files the map blocks with `null` (`utilities/`, `private/` folders, `check-props`) are left out unless a public type references them. `test:ci` runs `npm run api:check`, so CI fails on every PR whose public types differ from `api/`. If you change a public type, run `npm run api:update`, review the `api/` diff (it is the change consumers see), and commit it in the same PR. A removed or renamed export, a narrowed or newly required prop, or reordered callback parameters is breaking: use `!` and a `BREAKING CHANGE:` footer. A dependency upgrade (TypeScript, `@types/*`) can change `api/` too; update it in that PR. The `.api.d.ts` files are a review report, not compiled TypeScript (each one joins several modules), so no tsconfig may include `api/`.
- **Breaking type changes are labelled, not blocked.** The `API compatibility (advisory)` workflow (`.github/workflows/api-compat.yml`) runs `scripts/api-compat.ts` on every PR. It compares the types with the PR's base branch and labels each change 🔴 breaking, 🟠 possibly breaking or 🟢 additive. It reports in one PR comment, on the `api/` diff and in the job summary, and warns when a breaking change has no `!` / `BREAKING CHANGE:`. Its check turns red on a 🔴 change, but it is not a required check, so it never blocks a merge in 11.x. Run it locally with `npm run api:compat` (add `-- --base <ref>` for another base).
- **Deprecated APIs fail lint.** `local/no-deprecated` (`eslint-rules/no-deprecated.mjs`) is an error in `components/`, `utilities/` and `types/` source, and `@typescript-eslint/no-deprecated` is an error in examples and stories; tests are exempt. During the 11.x RC a component may read its own deprecated props; any other deprecated use (another component's deprecated prop, a deprecated React or DOM API) fails. Use the replacement instead of disabling the rule.
- **No `as` casts in library code.** `@typescript-eslint/consistent-type-assertions` (`assertionStyle: 'never'`; `as const` is allowed) is an error in `components/` and `utilities/` source. Casts hid real bugs, such as a ReactNode cast to `string` that rendered an "[object Object]" tooltip. Narrow with a type guard, annotate, or use `satisfies`. The casts that predate the rule are listed in `eslint-suppressions.json`; don't add entries. When you remove one, run `npx eslint . --prune-suppressions`. If a cast is truly unavoidable, use an `eslint-disable-next-line` comment that says why.

### Scripts

- **New scripts in `scripts/` are TypeScript.** Write `.ts` and run it with `tsx` (as `release.ts` is); `npm run typecheck` covers them via `tsconfig.scripts.json`. The remaining `.mjs`/`.js` scripts predate this rule; convert one when you substantially change it. Each script needs a test in `scripts/__tests__/`; those stay `*.test.mjs`, the pattern the `scripts` Vitest project picks up.

### Docs and changelog

- **Agents: don't edit the shared release docs in a PR.** Many PRs change these files at the same time, so direct edits conflict.
  - `CHANGELOG.md`: write the entry in the `### Changelog` section of the PR body, under `#### Added`, `Changed`, `Deprecated`, `Removed`, `Fixed` or `Security` (see [docs/PULL_REQUEST_TEMPLATE.md](docs/PULL_REQUEST_TEMPLATE.md)). The release PR writes the file from the merged PR bodies (`scripts/changelog.ts`), so stacked PRs don't conflict on it. To change an entry that is already in `[Unreleased]`, add a `#### Release notes` item; the release PR lists it as a to-do.
  - `docs/migration-v11.md`: write a new entry in the `### Migration` section of the PR body, under a ``#### `Component` `` heading (or `#### Several components`). The release PR adds it to "Per-component changes" (`scripts/migration-guide.ts`) and lists an entry with an unknown heading as a to-do. Edit the file only to change an entry that is already there.
  - `ROADMAP.md`: tick an item in the PR that does the work, and add a new item inside its component or topic group. Follow the rules in the comment under `## Prioritized Plan`. Only the release PR edits the banner, the Status Snapshot and the counts.

## Git and pull requests

- **Maintainers:** push branches to `salesforce/design-system-react`, not a personal fork. Chromatic runs on push, so fork PRs get no visual review. External contributors fork as described in CONTRIBUTING.md.
- **Dependabot PRs open as drafts** (`.github/workflows/dependabot-draft.yml`), so Chromatic does not build them; CI still runs. Mark one ready for review to get a Chromatic build. Updates are grouped in `.github/dependabot.yml`.
- **Conventional commits** are enforced by commitlint (`fix:`, `feat:`, `docs:`, `chore:`, `test:`, `style:`, …). Public API removals or renames are breaking: use `!` and a `BREAKING CHANGE:` footer.
- **Keep lint/format-only changes in their own commit** (`style:`), separate from the `fix:`/`feat:` commit, so the functional diff is reviewable.
- **Resolve conflicts with the base branch before requesting review.** On a branch with the `merge conflicts` label, merge the base in; do not rebase it (see the next item).
- **The `merge conflicts` label keeps a branch current.** A maintainer runs the local `stack-sync` loop, which finds open PRs with the label, bases first. It merges the base into each branch, runs `npm ci` when the lock file changed, regenerates `api/`, typechecks, and pushes. It resolves the conflicts that remain, and it removes the label when the PR closes or merges. Do not rebase or force-push a labeled branch; add new commits on top. Add the label to every PR in a stack.
- **Put dependency changes at the bottom of a stack.** In a stack, put every dependency change (`package.json` and `package-lock.json`) in the bottom PR, or in its own PR below the stack. A lock change in the middle of a stack conflicts with each PR above it that also changes the lock. If a PR above needs a new dependency, move the dependency change down to the bottom PR. When a merge conflicts on the lock, take the base side and run `npm install` to regenerate it; do not merge the lock by hand.
- **Add to lists and tables inside their topic.** A new list item or table row goes next to the related items, not at the end of the list. Two PRs that both add at the end conflict.
- **Merge with the merge queue.** "Merge when ready" adds a PR that targets `master` to the queue, which runs `verify` on the merged result and squashes it. A stacked PR is the exception: a repository admin merges it with the ruleset bypass and "Create a merge commit", so `master` keeps the stack's commits. Wait for `verify` first, because the bypass skips it.
- Fill in [docs/PULL_REQUEST_TEMPLATE.md](docs/PULL_REQUEST_TEMPLATE.md). For bug fixes, state the root cause, not just the symptom, and add a regression test.
- **Report public type changes in the PR description.** Run `npm run api:compat -- --pr` (add `--base <ref>` for a non-`master` base) and paste its output, unedited, into the template's "Public type changes" section. Then add a sentence for maintainers: for 🔴, the migration (what consumers change); for each 🟠, whether it breaks real usage and why; for ⚪/🟢 with a `!` commit, where the non-type break is (behavior, markup). A 🔴 with no `!` / `BREAKING CHANGE:` means fix the commits or explain why the checker is wrong. Don't drop the section.
- **Label runtime changes `needs code review`.** A PR changes runtime code when the JavaScript that ships to consumers changes. That is:
  - library source in `components/`, `utilities/` or `types/` whose output is different when you remove the types (ignore formatting)
  - a shipped file that is deleted, moved or renamed, because consumers can deep-import it
  - `package.json` `exports`, `dependencies` or `peerDependencies`, and shipped CSS

  Add the label when you open the PR (`gh pr create --draft --label "needs code review"`), or with `gh pr edit <n> --add-label "needs code review"` when a later commit adds a runtime change. A PR that changes only types, tests, stories, examples, docs, scripts or CI gets no label; say "type-only" in the description if the diff touches source files. A maintainer reads every line of a labeled PR and removes the label after that review. Agents don't remove it.

- **Reviewing a contributor's bug fix:** when the author is not a maintainer, follow the [`bugfix-sweep` skill](.claude/skills/bugfix-sweep/SKILL.md). It searches the codebase for the same bug and offers a separate draft PR that adds the other places to `ROADMAP.md`.

## Releasing

Maintainers: `npm run release-pr -- next` (or an explicit version such as `11.0.0-alpha.4`) bumps `package.json` on `chore/release-<version>` cut from `origin/master`, commits, pushes, and opens the PR (add `--dry-run` to preview). Optional: add `--eval` to run the LLM-docs eval (`npm run eval:llm-docs -- --build`; Sonnet, paid, about $5) on the release branch before the push, and put its pass rate in the PR body. It needs a local `claude` sign-in, so it never runs in CI. When a task fails, read the transcripts in `.tmp-llm-eval/<run>/` to find the docs gap. It also turns `## [Unreleased]` in `CHANGELOG.md` into the `## [<version>] - <date>` section, with the entries from the `### Changelog` sections of the PRs merged since the last tag. A PR with no section gets an entry from its title (`feat`, `fix`, `perf` or `!`). It also updates `ROADMAP.md`: the banner version ("the latest release is …"), the Status Snapshot date, and the counts between the `release-pr:counts` markers (`scripts/roadmap-snapshot.ts`). At a stable release, edit the banner's status and npm tag and the Publishing row by hand in the release PR. It adds the `### Migration` entries from the same PR bodies to `docs/migration-v11.md`. The release PR body lists those PRs, the added migration entries, and any `Release notes` and migration to-dos. Review and edit the section in the release PR before you merge it. Once it merges, create the GitHub Release with `gh release create v<version> --target master --notes-file <(npx tsx scripts/changelog.ts --section <version>)` (add `--prerelease` for alpha/beta/rc), which triggers `.github/workflows/npm-publish.yml` to publish to npm. See `scripts/release.ts` and `scripts/changelog.ts` for details.

Then run `npm run docs-latest -- v<version>` to publish the docs site (https://opensource.salesforce.com/design-system-react/). It force-pushes the tag's commit to the `docs-latest` branch, and a push to `docs-latest` runs `.github/workflows/docs-site.yml`. It refuses a tag older than the site's version, or a prerelease when the site shows a stable version (`--force` overrides; `--dry-run` previews). For a docs-only fix between releases, land it on master, cherry-pick it onto `docs-latest`, and push. See `scripts/docs-latest.ts`.

For a maintenance line, add `--base <branch>`: `npm run release-pr -- next --base 0.10.x` cuts `chore/release-0.10.66` from `origin/0.10.x` (`next` patch-bumps a stable version there) and opens the PR against that branch. After it merges, `gh release create v<version> --target 0.10.x --generate-notes` runs that branch's own publish workflow. A stable maintenance release publishes under npm's `latest` dist-tag, which is right while the current major is in prerelease.

## Scratch files

Agent-generated notes, plans, and analyses go in `.planning/` (gitignored). Don't commit them.

## Reference

Sections of [docs/codebase-overview.md](docs/codebase-overview.md) to check when a decision is ambiguous:

- [Props Conventions](docs/codebase-overview.md#props-conventions) — naming, callbacks, `labels`/`assistiveText`, boolean defaults
- [TypeScript Patterns](docs/codebase-overview.md#typescript-patterns)
- [SLDS Alignment](docs/codebase-overview.md#slds-alignment) — only SLDS-approved components and markup
- [Accessibility](docs/codebase-overview.md#accessibility) — focus management, keyboard navigation, ARIA
- [Testing](docs/codebase-overview.md#testing)
- [Breaking-Change Taxonomy](docs/codebase-overview.md#breaking-change-taxonomy)
