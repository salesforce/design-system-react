# Agent Guide: Design System React

Instructions for AI coding agents (and a quick-start for humans) working in this repo. For conventions and rationale, read [docs/codebase-overview.md](docs/codebase-overview.md) — start at [Creating a New Component](docs/codebase-overview.md#creating-a-new-component) before writing component code. Human contributor setup is in [CONTRIBUTING.md](CONTRIBUTING.md).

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
| `npm run test:ci`        | Everything CI runs: typecheck, test, API snapshot, build, packed install, lint |

Run `npm run test:ci` before requesting review. A husky pre-push hook runs `test:snapshots` and `api:check` and blocks the push if either snapshot is stale.

## Things that are easy to miss

- **Stories are test fixtures, not just demos.** Every story in `components/**/__docs__/*.stories.{jsx,tsx}` (except portal-rendered ones, which need component tests instead) is rendered into `components/__tests__/__snapshots__/story-snapshots.test.jsx.snap`. If you add, remove, or change a story, or change a component's rendered markup, run `npm test -- --run -u`, review the snapshot diff, and commit it in the same PR.
- **A filtered test run does not run the snapshot suite.** `npm test -- --run components/combobox` skips `components/__tests__/story-snapshots.test.jsx`. Always finish with an unfiltered run.
- **Local runs write new snapshots silently.** Outside CI, a plain `npm test -- --run` passes and writes snapshots for new stories without failing; CI then fails if they aren't committed. `test:ci` and `test:snapshots` pass `--update=none` to behave like CI. Check `git status` for `.snap` changes before pushing.
- **Stories must use the component's real prop API.** Cross-check against `components/<name>/__examples__` and `types.ts`; stories written against an assumed API are a common source of "component looks broken" reports.
- **Stories are LLM docs too.** `npm run build:llm-docs` writes each story into `dist/llms/components/<name>.md`. Write new or substantially changed stories as `.tsx` with control stories (`args` only) and recipe stories (a typed `__examples__/*.tsx` file shown with `recipeParameters`), tagged `controls` and `recipe`, as in [Writing stories](docs/codebase-overview.md#writing-stories). Recipes import from the package root (`import { Button, type ButtonProps } from '@salesforce/design-system-react'`), not `~/components`.
- **Unexpected console output has a budget of 0.** Any test that writes `console.error`/`console.warn` is listed after the run (and, on a PR, annotated on the test file and in the job summary); the run fails past `maxWarnings` in `scripts/vitest-console-reporter.ts`. Fix the cause, or assert an expected warning with `vi.spyOn(console, '<method>')`. Lint warnings are annotated on the PR the same way. Build warnings are printed and never fail.
- **jsdom vs. browser tests.** Tests that need a real browser (focus traversal, layout/measurement) go in `*.browser.test.jsx`; everything else is jsdom.
- **Run axe on the open state.** A component that opens or expands needs a browser test that renders it open and calls `expectNoAxeViolations()` (`components/__tests__/axe.ts`). Closed, axe can't see the popup and exempts `aria-expanded="false"`. See [Automated Accessibility Assertions](docs/codebase-overview.md#automated-accessibility-assertions).
- **New scripts in `scripts/` are TypeScript.** Write `.ts` and run it with `tsx` (as `release.ts` is); `npm run typecheck` covers them via `tsconfig.scripts.json`. The remaining `.mjs`/`.js` scripts predate this rule; convert one when you substantially change it. Tests in `scripts/__tests__/` stay `*.test.mjs`, the pattern the `scripts` Vitest project picks up.
- **Deprecated APIs fail lint.** `local/no-deprecated` (`eslint-rules/no-deprecated.mjs`) is an error in `components/`, `utilities/` and `types/` source, and `@typescript-eslint/no-deprecated` is an error in examples and stories; tests are exempt. During the 11.x RC a component may read its own deprecated props; any other deprecated use (another component's deprecated prop, a deprecated React or DOM API) fails. Use the replacement instead of disabling the rule.
- **No `as` casts in library code.** `@typescript-eslint/consistent-type-assertions` (`assertionStyle: 'never'`; `as const` is allowed) is an error in `components/` and `utilities/` source. Casts hid real bugs, such as a ReactNode cast to `string` that rendered an "[object Object]" tooltip. Narrow with a type guard, annotate, or use `satisfies`. The casts that predate the rule are listed in `eslint-suppressions.json`; don't add entries. When you remove one, run `npx eslint . --prune-suppressions`. If a cast is truly unavoidable, use an `eslint-disable-next-line` comment that says why.
- **Agents: don't edit `CHANGELOG.md` in a PR.** Write the entry in the `### Changelog` section of the PR body, under `#### Added`, `Changed`, `Deprecated`, `Removed`, `Fixed` or `Security` (see [docs/PULL_REQUEST_TEMPLATE.md](docs/PULL_REQUEST_TEMPLATE.md)). The release PR writes the file from the merged PR bodies (`scripts/changelog.ts`), so stacked PRs don't conflict on it. To change an entry that is already in `[Unreleased]`, add a `#### Release notes` item; the release PR lists it as a to-do.
- **Types are the contract.** Runtime PropTypes were removed in the TypeScript migration; the generated `.d.ts` files are what consumers get.
- **The public types are snapshotted in `api/`.** It holds the `.d.ts` that `npm run build` emits for every file the `package.json` `exports` map publishes, with comments stripped. Files the map blocks with `null` (`utilities/`, `private/` folders, `check-props`) are left out unless a public type references them. `test:ci` runs `npm run api:check`, so CI fails on every PR whose public types differ from `api/`. If you change a public type, run `npm run api:update`, review the `api/` diff (it is the change consumers see), and commit it in the same PR. A removed or renamed export, a narrowed or newly required prop, or reordered callback parameters is breaking: use `!` and a `BREAKING CHANGE:` footer. A dependency upgrade (TypeScript, `@types/*`) can change `api/` too; update it in that PR.
- **Breaking type changes are labelled, not blocked.** The `API compatibility (advisory)` workflow (`.github/workflows/api-compat.yml`) runs `scripts/api-compat.ts` on every PR. It compares the types with the PR's base branch and labels each change 🔴 breaking, 🟠 possibly breaking or 🟢 additive. It reports in one PR comment, on the `api/` diff and in the job summary, and warns when a breaking change has no `!` / `BREAKING CHANGE:`. Its check turns red on a 🔴 change, but it is not a required check, so it never blocks a merge in 11.x. Run it locally with `npm run api:compat` (add `-- --base <ref>` for another base).
- **Restoring or mirroring existing behavior** (stories lost in a rewrite, parity with another implementation): build the inventory from git (`git show <old-ref>:<path>`, `git log --follow`), not from memory, and list the before/after set in the PR description.

## Git and pull requests

- **Maintainers:** push branches to `salesforce/design-system-react`, not a personal fork. Chromatic runs on push, so fork PRs get no visual review. External contributors fork as described in CONTRIBUTING.md.
- **Conventional commits** are enforced by commitlint (`fix:`, `feat:`, `docs:`, `chore:`, `test:`, `style:`, …). Public API removals or renames are breaking: use `!` and a `BREAKING CHANGE:` footer.
- **Keep lint/format-only changes in their own commit** (`style:`), separate from the `fix:`/`feat:` commit, so the functional diff is reviewable.
- **Rebase on `master` and resolve conflicts before requesting review.**
- Fill in [docs/PULL_REQUEST_TEMPLATE.md](docs/PULL_REQUEST_TEMPLATE.md). For bug fixes, state the root cause, not just the symptom, and add a regression test.
- **Report public type changes in the PR description.** Run `npm run api:compat -- --pr` (add `--base <ref>` for a non-`master` base) and paste its output, unedited, into the template's "Public type changes" section. Then add a sentence for maintainers: for 🔴, the migration (what consumers change); for each 🟠, whether it breaks real usage and why; for ⚪/🟢 with a `!` commit, where the non-type break is (behavior, markup). A 🔴 with no `!` / `BREAKING CHANGE:` means fix the commits or explain why the checker is wrong. Don't drop the section.
- **Reviewing a contributor's bug fix:** when the author is not a maintainer, follow the [`bugfix-sweep` skill](.claude/skills/bugfix-sweep/SKILL.md). It searches the codebase for the same bug and offers a separate draft PR that adds the other places to `ROADMAP.md`.

## Releasing

Maintainers: `npm run release-pr -- next` (or an explicit version such as `11.0.0-alpha.4`) bumps `package.json` on `chore/release-<version>` cut from `origin/master`, commits, pushes, and opens the PR (add `--dry-run` to preview). It also turns `## [Unreleased]` in `CHANGELOG.md` into the `## [<version>] - <date>` section, with the entries from the `### Changelog` sections of the PRs merged since the last tag. A PR with no section gets an entry from its title (`feat`, `fix`, `perf` or `!`). The release PR body lists those PRs and any `Release notes` to-dos. Review and edit the section in the release PR before you merge it. Once it merges, create the GitHub Release with `gh release create v<version> --target master --notes-file <(npx tsx scripts/changelog.ts --section <version>)` (add `--prerelease` for alpha/beta/rc), which triggers `.github/workflows/npm-publish.yml` to publish to npm. See `scripts/release.ts` and `scripts/changelog.ts` for details.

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
