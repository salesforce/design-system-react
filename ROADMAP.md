# v11 Roadmap

> **Status: release candidate.** v11 (React 19, TypeScript, SLDS 2) is published under the
> `rc` npm tag; the latest release is `11.0.0-rc.6`. The stable 0.10.x line
> stays on the `latest` tag and the [`0.10.x` branch](https://github.com/salesforce/design-system-react/tree/0.10.x).
> See [CHANGELOG.md](CHANGELOG.md) for what each release changed.

## Status Snapshot (2026-12-31)

| Area       | State                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| Sources    | TypeScript, `strict: true`; `components/utilities/dialog/index.jsx` is the last `.jsx` source                 |
| Tests      | Vitest `unit` (jsdom), `browser` (Playwright) and `scripts` (Node) projects; story HTML snapshots; type tests |
| Coverage   | `npm run test:ci` fails below `coverage.thresholds` in `vitest.config.ts`; CI prints each metric              |
| Lint       | 0 errors and 0 warnings (`--max-warnings=0`)                                                                  |
| Toolchain  | Node.js 24, Vite 8, Vitest 4, ESLint 10, Storybook 10                                                         |
| SLDS 2 CSS | `@salesforce-ux/design-system-2` is a peer dependency; consumers import the CSS (see the README)              |
| Publishing | GitHub Release → npm (`.github/workflows/npm-publish.yml`); v11 on `rc`, 0.10.x on `latest`                   |

`npm run release-pr` updates the date above and the counts below.

<!-- release-pr:counts -->

**Counts at `11.0.0-rc.6`:** 54 component story files; 124 Vitest files (87 jsdom `unit`, 20 Playwright `browser`, 17 Node `scripts`); 41 type-test files.

<!-- /release-pr:counts -->

## Prioritized Plan

<!--
Rules for this file, so that PRs in different areas do not conflict:
- Tick an item in the PR that does the work, and add "Done in #<n>" to it.
- Add a new item inside its component or topic group, never at the end of a section.
- Keep one blank line between items.
- Only the release PR edits the banner, the Status Snapshot and the counts.
-->

### P1 — Path to a stable v11

- [x] Fix the `components/<name>` entry points for `ColorPicker`, `Filter`, and `Tree`.
      Their re-export-only `index` was not emitted, so `scripts/generate-entry-shims.mjs`
      wrote no shim and the subpath import failed to resolve. Fixed in 11.0.0-alpha.5
      (#3237); `scripts/check-package-exports.mjs` now checks every entry point on build.

- [x] Loosen the `@salesforce-ux/design-system` peer dependency. It was pinned to
      `2.25.0-alpha.2`, which conflicted with any newer version already in the
      consumer's tree. It is now `^2.25.0-alpha.2`.

- [x] Write a 0.10.x → v11 migration guide (`docs/migration-v11.md`): removed components,
      `DataTable` rename, module format, and every breaking prop change with before/after
      code; the React 19.2 / Node 24 / SLDS 2 CSS requirements; a "deprecated but still
      works" section. Ship it with 11.0.0, not after. Done: [docs/migration-v11.md](docs/migration-v11.md),
      with its snippets type-checked by `docs/__tests__/migration-v11.type-test.tsx`.
  - Include the `Icon` `productTheme` removal: `<Icon productTheme="sales-cloud" />`
    becomes `<Icon style={{ backgroundColor: '#00857d' }} />`. Deprecated for
    11.0.0-alpha.11; remove the prop, the `ProductTheme` type,
    `utilities/product-tokens/` and the `ProductThemes1` story in a later 11.0
    prerelease, before the first rc, as `feat(icon)!:`.
  - Include the `UtilityIcon` root export removal: use `Icon`. Deprecated with a
    one-time warning in the 11.0 prereleases; remove `UtilityIcon` and
    `SLDSUtilityIcon` from `components/index.ts` and delete
    `components/utilities/utility-icon/deprecated.tsx` in 11.0.0, as `feat!:`.
    Also list the blocked `components/utilities/utility-icon` and
    `components/utilities/dialog` deep paths.

- [x] Document every public prop. Each prop of the exported `*Props` types (unions,
      intersections and `labels`/`assistiveText` members included) has JSDoc, and every
      `deprecatedProperty()` prop is tagged `@deprecated`. `scripts/check-prop-docs.ts`
      checks the emitted `dist/types` in `test:ci`.

- [ ] Publish hosted docs for v11. `react.lightningdesignsystem.com` redirects to
      GitHub, and there is no public v11 documentation site (Chromatic builds Storybook
      on push, but only for review). Keep the 0.10 docs reachable at a stable URL.
  - [x] `.github/workflows/docs-site.yml` publishes Storybook and the generated LLM
        docs (`llms.txt` at the site root) to GitHub Pages on a push to `docs-latest`.
        After each release, `npm run docs-latest -- v<version>` moves that branch to
        the release tag. Docs-only fixes are cherry-picked onto it.
        The package ships the same docs in `dist/llms/`.
  - [x] Enable GitHub Pages (source: GitHub Actions). The site is served at
        https://opensource.salesforce.com/design-system-react/.

- [x] Use one tag format for releases. `scripts/release.ts` creates `v<version>` tags,
      and every release since 11.0.0-alpha.5 uses them. Only the old `11.0.0-alpha.4`
      tag lacks the `v` prefix.

- [ ] At GA: publish 11.0.0 as `latest`. `scripts/release.ts` already strips
      `publishConfig.tag` for a stable version on master; the README change is in the
      release checklist below.

- [ ] Consider a codemod for the mechanical renames (callback shapes, `className*`,
      `labels`/`assistiveText` moves). Teams have been on 0.10 for about five years.

- [x] popper.js → `@floating-ui/dom` for all positioning

- [x] Toolchain majors: Vite 8, Vitest 4, ESLint 10 (flat config), Babel 8, jsdom 30

- [x] Publish pipeline repaired and switched to the `alpha` npm tag (Node 24)

- [x] Storybook theme toolbar for Lightning Blue / Cosmos and light / dark / system color schemes

- [x] Removed in v11: `AppLauncher`, `BrandBand`, `Expression`, `GlobalHeader`,
      `GlobalNavigationBar`, `LocationMap`, `Lookup`, `Notification`, `Picklist`, `TimePicker`;
      `DataTable` renamed to `SimpleDataTable`

**Before GA (blockers).**

- [ ] Move 0.10.x off `latest`: on the `0.10.x` branch, set
      `"publishConfig": { "tag": "legacy" }` in `package.json` (npm rejects semver-range
      tags like `v0.10`). Must land before 11.0.0 ships, or the next 0.10.x patch takes
      `latest` back from v11. Small change.

- [ ] `scripts/release.ts --base`: keep an existing non-prerelease `publishConfig.tag`
      (e.g. `legacy`) instead of stripping it. Master stable releases still strip it so
      11.0.0 publishes as `latest`. Cover both in `scripts/__tests__/release.test.mjs`;
      `npm run release-pr -- next --base 0.10.x --dry-run` should show `legacy`.

- [x] Export `SimpleDataTableItem` (`components/simple-data-table/types.ts`) and
      `TreeNodeId` (`components/tree/types.ts`) from the public entry points
      (`components/simple-data-table/index.tsx`, `components/tree/index.tsx`).
      **Done in #3350.**

- [x] `.github/workflows/npm-publish.yml`: remove `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}`
      and publish with OIDC trusted publishing only (0.10.66 already did), so 11.0.0 gets
      provenance.
      **Done in #3408.** The `NPM_TOKEN` secret is deleted after GA (below).

- [ ] `CHANGELOG.md`: a dated `[11.0.0]` section with a breaking-changes summary at the
      top that links to the migration guide. Add the three missing breaking lines
      (Combobox `events.onSelectActionItem`, Badge `style`/`styleIcon`, Combobox option
      `category`) and use `v`-prefixed compare links.
      **Partly done in #3408:** dated rc.0 to rc.3 sections with `v`-prefixed compare links,
      and the header names the `rc` tag. The three breaking lines were already in the
      alpha.6 and alpha.7 sections. Left for GA: the `[11.0.0]` section and its summary.

- [ ] `README.md`: rewrite the install section and Versions table for GA (a plain
      install gets 11.x; 0.10.x via `@salesforce/design-system-react@legacy`), and drop
      the alpha `--legacy-peer-deps` note.
      **Partly done in #3408:** the install section, Versions table and support line use
      `@rc`. Left for GA: the plain install, the `legacy` tag, and dropping the note.

- [ ] Prune the `@typescript-eslint/consistent-type-assertions` suppressions in
      `eslint-suppressions.json` (404 casts across 110 files when the rule landed; the
      biggest are `combobox`, `pill-container`'s `selected-listbox`, `menu-dropdown`,
      `simple-data-table`, `popover`, `color-picker` and `utilities/merge-props`).
      Narrow, annotate or use `satisfies`; where a cast is the only option, leave an
      `eslint-disable-next-line` comment that says why. Then run
      `npx eslint . --prune-suppressions`.

**Release checklist (in order).**

- [x] Cut the release candidate: `npm run release-pr -- 11.0.0-rc.0`, then
      `gh release create v11.0.0-rc.0 --target master --generate-notes --prerelease`
      (publishes under `rc`). `next` refuses prerelease → stable, so pass versions
      explicitly throughout.
      **Done:** 11.0.0-rc.0 through rc.3 are published under `rc`.

- [ ] Announce the RC: dates, requirements (React 19.2, Node 24, SLDS 2), migration guide.

- [ ] Pilot: 2–3 internal consuming apps upgrade a real app against the RC within a set
      window. Bug fixes only; cut `rc.N` as needed. Check `npm pack` of the RC in a fresh
      React 19 app (`exports`, types, `dist/llms`, CSS instructions).

- [ ] Go/no-go: no open P0/P1 regressions; pilot apps run in staging or production;
      `npm run test:ci` and Chromatic green; pilots have validated the migration guide.

- [ ] GA: `npm run release-pr -- 11.0.0`, then
      `gh release create v11.0.0 --target master --generate-notes`. Verify with
      `npm view @salesforce/design-system-react dist-tags` (`latest: 11.0.0`,
      `legacy: 0.10.x`) and provenance on the npm page.
      Then `npm run docs-latest -- v11.0.0`. After that, the script refuses a
      prerelease (such as a 12.0 RC) without `--force`, so the site stays on 11.

- [ ] GA communication: GitHub Release notes with a short "why upgrade" and the
      breaking-changes summary, an internal post, a docs-site banner. Say that `^0.10`
      ranges won't move to 11; only unversioned installs and `@latest` pick it up.

**After GA (cleanup).**

- [ ] Delete the `NPM_TOKEN` repository secret.

- [ ] Remove the stale `beta` dist-tag (0.8.21-beta.0):
      `npm dist-tag rm @salesforce/design-system-react beta`.

### P2 — Additive hardening (safe after GA)

From the P1 prop freeze review (in the archive at the end of this file). None of these
change existing props: an item that adds a prop or a name keeps the old name working, and
the old name warns once.

A class → function conversion is not additive. A consumer `ref` gets the class instance today and
nothing after the conversion, so the `ref` type changes. Convert a class before 11.0.0 GA, or wrap
it first: `SplitViewListbox` and the menu-list `ListItem` are function components that render a
private class, so their classes can convert after GA with no type change.

**Done in #3474:** `AlertContainer`, `ToastContainer`, `Grid`/`Grid.Column`, `PanelFilterList`,
`MoreFiles`, `WelcomeMatInfoBadge`, `EditDialog`, `File` and the page-header `Title`,
`DetailRow` and `DetailBlock` are function components.

The items are grouped by component folder. An item that names more than one component is
under "Several components".

#### Several components

- [ ] `forwardRef` (typed to the real root element), `className`, and `...rest` on
      `accordion`, `alert`, `avatar`, `badge`, `breadcrumb`.

- [ ] Move inline prop types into `types.ts` for the reviewed components.

- [ ] `alert`, `avatar`, `breadcrumb` — `check-props.js` is not imported by these
      components, contrary to the note under _Runtime prop validation_. Wire it up or delete it
      (`alert`'s `onDismiss` check also tests `props.isOpen`).
      **Partly done:** avatar and breadcrumb have no `check-props.js` any more; only alert's is
      left unwired.

- [ ] `button`, `button-stateful`, `button-group` — `check-props.js` (button, button-stateful)
      is not imported anywhere; wire it up or delete it.
      **Partly done:** `button-stateful` imports and calls `checkProps`; `button`'s is still
      unwired.

- [ ] `forwardRef`, `...rest` and `className` on `button-group`, `button-stateful`, `card`,
      `builder-header` (and its sub-components).
      **Partly done:** `...rest` is spread on button-stateful and card, and `className` is
      accepted by button-stateful, card and builder-header.

- [ ] `aria-invalid` follow-ups to #3402 (Input sets `aria-invalid` with `errorText`, and the
      private `InnerInput` forwards it). Checkbox, Textarea and Slider are planned as separate
      PRs by the #3402 author.
  - [ ] `combobox` — renders `InnerInput` directly in each variant (`combobox.tsx:1406` and
        five more) and has its own `errorText`, but never passes `aria-invalid`. Pass
        `aria-invalid={errorText ? true : undefined}` in every variant.
  - [ ] `color-picker` — the summary input (`color-picker.tsx:556`) and the custom hex/RGB
        inputs (`private/custom-color-form.tsx`) put `slds-has-error` on `Input` through
        `className` and link their own error through `aria-describedby`. They never pass
        `errorText`, so they get no `aria-invalid`. Set it on each input that is in error.
  - [ ] `input` — no public `aria-invalid` prop, so a consumer that shows the error outside
        `Input` cannot mark the field invalid. Add an optional `aria-invalid` that overrides
        the `errorText` default (also unblocks the `color-picker` item).

- [ ] Right-to-left follow-ups to `DirectionSettings` (11.0.0-rc.7). These Left and Right
      arrow handlers ignore the direction. Each fix changes runtime behavior, so give each its
      own PR with a browser test, and pass the key through `logicalArrowKey`
      (`utilities/key-direction.ts`).
  - [ ] `tree` — expand and collapse (`private/item.tsx`, `private/render-branch.tsx`).
  - [ ] `tabs` — the previous and next tab (`index.tsx`).
  - [ ] `carousel` — the previous and next panel (`index.tsx`).
  - [ ] `progress-indicator` — the roving tab index (`private/use-roving-tab-index.ts`).
  - [ ] `color-picker` — the saturation and value grid (`private/hsv-color.tsx`).
  - [ ] `pill` — the previous and next pill (`components/utilities/pill/index.tsx`, used by
        `pill-container`).
  - [ ] `simple-data-table` — the arrow keys, and the `scrollLeft` math at `index.tsx:1065`.
        In RTL, `scrollLeft` is 0 or less.
  - [ ] `slider` — check that the native range input flips its keys in RTL, and add a test.

- [ ] Tests for `badge` and `breadcrumb` (already listed under the P2 test gaps below).
      **Partly done:** badge has tests; breadcrumb still has none.

- [ ] `get*` renames: icon-settings `getIconPath`, tooltip and popover `getTargetElement`,
      with the `onRequest*` names deprecated.

- [ ] Heading-level props: page-header, tree, visual-picker link.

#### `accordion`

- [x] `accordion` — `summaryButtonsRef` never removes stale refs.

#### `alert`

- [x] `alert/container` — convert the class component to a function component.
      **Done in #3474.** `AlertContainer` and `ToastContainer` are function components.

#### `avatar`

- [ ] `avatar` — reset `imgLoadError` when `imgSrc` changes (track the failed src).

- [ ] `avatar` — move the `title` default (`'user avatar'`) into `assistiveText`/`labels`.

#### `builder-header`

- [ ] `builder-header/nav-link` — React 19 ignores `defaultProps` on function components;
      move the defaults into the signature. Also renders `<a href="#">` for an action
      (should be a button), and `-toolbar` reads `aria-label` from `child.props.label`, but
      `ButtonGroup`'s label lives at `labels.label`, so it is always `undefined`.

- [ ] `builder-header/toolbar` — `role="toolbar"` has no roving focus.

#### `button`

- [ ] `button` — one ref API: deprecate `buttonRef` for `ref`.

#### `button-stateful`

- [x] `button-stateful` — drop `lodash.isfunction` for a `typeof` check.

- [ ] `button-stateful` — named `states` with the English defaults in `labels`;
      `stateOne`/`stateTwo`/`stateThree` deprecated.

#### `card`

- [ ] `card/private/header` — comment refers to `querySelectorAll(cssClasses.base)`, which
      the docs forbid; `card/empty` ignores its documented `id`.

- [ ] `card` — `classNameBody` with `bodyClassName` deprecated; English defaults into `labels`.

#### `carousel`

- [ ] `carousel` — arrow keys are swallowed inside custom item content; Next/Prev wrap even
      when `isInfinite` is false (guard lives in callers); autoplay's `setInterval` closes over
      a stale `currentPanel` in controlled mode (verify in a browser test); all panels are
      `aria-hidden="false"`; no `aria-roledescription`/label on the root; replace the
      `window` resize listener with `ResizeObserver`; add a `*.browser.test.jsx`.
      **Partly done:** the autoplay stale closure is fixed (`autoplayStepRef`) and a browser
      test covers it.

#### `checkbox`

- [ ] `checkbox` — `title="required"` on the `<abbr>` needs `assistiveText.required`; widen
      `labels`/`errorText` to `ReactNode`; error markup is missing on `button-group` and
      `visual-picker`; `check-props.js` is not imported (its toggle+indeterminate check should
      become a type error).

#### `color-picker`

- [ ] `color-picker` — `Toggle Transparency` and `Saturation ${hue}% Brightness: ${v}%` are
      hardcoded (add `assistiveText` keys); `ColorPickerProps` lives in `color-picker.tsx`,
      not `types.ts`; `check-props.js` is wired but only validates `labels.label` vs
      `assistiveText.label`.

- [ ] `color-picker` — `onRequestOpen(event, data)`.

#### `combobox`

- [ ] `combobox` — click-outside is dead: `comboboxRef` in `index.tsx` is never attached and
      `handleClickOutside` is not exposed, so closing relies on a 200ms blur timeout that is
      never cleared; page-global `currentOpenDropdown` limits the page to one open combobox
      (and `handleOpen` looks inverted); `check-props.js` reads `assistiveText.popoverLabel`
      unguarded and references `isInline`/`readOnlyMenuItemVisibleLength`; split the 1,576-line
      `combobox.tsx`; type `filter.js`/`add-subheadings.js`; `"${n} options selected"` is
      concatenated English.
      **Partly done:** `filter` and `add-subheadings` are TypeScript, generic over the option type.

- [x] `combobox` — typed callback `data` instead of `Record<string, unknown>`.

#### `date-picker`

- [ ] `date-picker` — `check-props.js` warns on props that no longer exist (`abbrWeekDayLabels`,
      `onDateChange`, `strValue`, `isInline`) and its `required` check tests `props.onFocus`;
      `defaultFormatter` is hardcoded `M/D/YYYY`; year picklist `Year` placeholder is
      hardcoded; add `firstDayOfWeek`/`locale`; `selectedDate: new Date()` in
      `calendar-wrapper` is evaluated once at module load; `Dialog`/`Input` are cast to `any`.

- [ ] `date-picker` — `isValid` and `source` in `onChange` data.

- [ ] `date-picker` — a separate `DateRangePicker` (backlog; `DatePicker` gets no range mode).

#### `docked-composer`

- [ ] `docked-composer` — `displayName` is a literal, not a `DOCKED_COMPOSER` constant;
      add `className` for the section and `forwardRef`/`...rest`; story gaps already listed
      under P2 (call states, popped-out, footer) can be added as new props.

#### `dynamic-icon`

- [ ] `dynamic-icon` — no tests; English fallbacks (`User is typing`, `Open App Launcher`);
      `forwardRef`/`...rest`.
      **Partly done:** tests exist.

#### `expandable-section`

- [ ] `expandable-section` — fixed `h3` (add a heading-level prop), `aria-hidden` on content
      that stays in the tree.

- [ ] `expandable-section` — a heading prop for `title`, with `title` deprecated.

#### `files`

- [ ] `files` — `File` and `MoreFiles` are still class components (`defaultProps`,
      `generateId` in the constructor); `File` injects a `<style>` tag per instance with
      non-SLDS `dsr-file__*` classes; `FileActions` hardcodes the `Download` title; no tests.
      **Partly done:** tests exist. `File` and `MoreFiles` are function components (#3474).

#### `filter`

- [ ] `filter` — props live in `filter.tsx` while `types.ts` holds only helper types;
      `@ts-expect-error` on the `Popover` spread; `forwardRef`/`...rest`.

- [ ] `filter` — a full-string `assistiveText.removeFilter` (no `[object Object]` for node
      `property`/`predicate`); `Done` and `New Filter` into `labels`.

#### `forms`

- [ ] `forms/private/label` — `title="required"` hardcoded (needs `assistiveText.required`).

#### `grid`

- [ ] `grid` — `GridColumn.getClassName` yields `"undefined slds-col"` without `className`
      (fixed in #3239); class components; add `forwardRef`/`...rest`, a story and tests.
      **Partly done:** `Grid` and `Grid.Column` are function components (#3474).
      **Partly done:** `getClassName` no longer yields `"undefined slds-col"` (#3239), and tests
      exist.

#### `icon`

- [ ] `icon`, `icon/button-icon`, `icon/input-icon` — `forwardRef`/`...rest`; `checkProps`
      runs every render in `button-icon`; inline `productTheme` background.
      **Partly done:** `icon/button-icon` and `icon/input-icon` spread `...rest`.

#### `icon-settings`

- [ ] `icon-settings` — memoize the context value (rebuilt every render); add tests.

#### `illustration`

- [ ] `illustration` — `sanitizePath` uses `console.log`; hardcoded 400px inline height;
      `...rest` is accepted but unused; `heading: string`.

#### `input`

- [ ] `input` — `Search` drops every `assistiveText` key but `label`, and a consumer
      `onKeyDown` overwrites its Enter handler (spread last); counter Enter handler checks
      only `keyCode === 13`; the stepping timeout is not cleared on unmount; nothing sets
      `aria-invalid` with `errorText`; no rest props (`data-*`, `autoFocus`, `pattern`,
      `inputMode`, `form`); widen `label` to `ReactNode` and `inputRef` to accept
      `RefObject`; dev warning for `value` without `onChange`.
      **Partly done:** `errorText` is a `ReactNode`, and a `value` without `onChange` warns.
      `errorText` sets `aria-invalid` (#3402), and the counter compares `event.key`
      (11.0.0-rc.0).

- [ ] `input/search` — `onClear`/`onSearch` as `(event, data)`; `forwardRef`.

#### `media-object`

- [ ] `media-object` — `forwardRef`/`...rest`; `figure &&` renders `0`; missing SLDS variants
      (small/large, reversed figure, responsive).

- [ ] `media-object` — decide whether `children` is an alias for `body` (keep `body`, as
      `badge` keeps `content`).

#### `menu-dropdown`

- [ ] `menu-dropdown` — the shared module-level `overlay` span and `currentOpenDropdown`
      global; `event.keyCode` (`:716`); hover timeouts can leak; `hover` silently becomes
      `click` in `ButtonTrigger`; the `querySelector('button')` fallback in
      `saveRefToTriggerContainer`; `checkProps` runs every render; type `List` (`any`) and the
      `@ts-ignore` imports; widen option `value`. (`listItemRenderer` → `renderMenuItem`: done.)
      **Partly done:** the hover-close timer is cleared on unmount, and `checkProps` runs in an
      effect. `event.keyCode` is gone (11.0.0-rc.0).

- [ ] `menu-dropdown` — `forwardRef` to the trigger; `ListItem`/`ListItemLabel` exports.

#### `menu-list`

- [ ] `menu-list` — convert `List` (breaking after GA) and the private `ListItemClass` (not
      breaking: `ListItem` wraps it) to function components; `ListItem` has
      `href: '#'` default and an inline `<style>` block in `List`.

#### `modal`

- [ ] `modal` — `returnFocusTo` is captured at mount, not when it opens, so a modal mounted
      closed returns focus to the wrong element and focus is not restored when the parent
      closes it; `toast` is dropped when there is no `heading`/`title`/`tagline` or a custom
      `header`; body `overflow` is reset to `inherit` (clobbers prior value, breaks stacked
      modals); `stopPropagation` on content clicks hides events from parent handlers; `role`
      flips to `alertdialog` with `disableClose` (add an explicit `role`); defaults of
      `dialogLabelledBy: ''`; no `forwardRef`/`...rest`.

- [ ] `modal` — `disableCloseOnClickOutside` with `dismissOnClickOutside` deprecated.

#### `page-header`

- [ ] `page-header` — `check-props.js` is never imported (wire it or delete); `related-list`
      passes `label` to both `Label` and `Title` (likely a duplicate render, confirm against the
      snapshot); `forwardRef`/`...rest`; `className*` for internals; extract the triplicated
      icon-resolution block; unused `fieldContentRef`; class components in `private/`.
      **Partly done:** `Title`, `DetailRow` and `DetailBlock` are function components, and
      `fieldContentRef` is gone (#3474).
      **Partly done:** `check-props.js` is imported and called.

#### `panel`

- [ ] `panel` — `forwardRef`/`...rest`/`className` on `Panel` and `PanelFilterGroup`; memoize the
      merged `assistiveText`; convert `PanelFilterList` to a function component with `className`.
      **Partly done:** `PanelFilterList` is a function component (#3474); it has no `className` yet.
      **Partly done:** `PanelFilterGroup` forwards `...rest`.

- [ ] `panel` — the flat labels (`heading`, `lockedHeading`, the locked text) into `labels`.

#### `pill`

- [ ] `pill` — the remove control is a `<span role="button">` without `tabIndex` or its own
      key handler (keyboard removal depends on the root being focusable); deprecated
      `keyCode`; `onClick` is attached conditionally; inline `cursor: pointer`; `id`/`data-*`/
      rest props.

#### `pill-container`

- [ ] `pill-container` — `forwardRef`; the effect at `:139` uses `resetActiveSelectedOption`
      before it is declared with missing deps; optional controlled active index; Home/End.

#### `popover`

- [ ] `popover` — clear the `hoverCloseDelay` timer on unmount; hover/hybrid
      modes ignore `disabled` and are mouse-first for keyboard users; `aria-describedby` is
      set with no body and `aria-haspopup` on a disabled popover; module-level
      `currentOpenPopover`/shared `overlay` leak across React roots.

- [ ] `popover` — `aria-labelledby` with `ariaLabelledby` deprecated; merge the trigger's own
      handlers instead of replacing them.

- [ ] `popover/edit-dialog` — `onRequestOpen` with `handleOpen` deprecated; drop the index
      signature cast, the stale `popover` doc and the unused `isOpen`.
      **Partly done:** EditDialog is a function component, and the unused `isOpen` state is gone (#3474).

#### `portal-settings`

- [ ] `portal-settings` — memoize the context value (`{ renderTo }` is new each render); accept an
      `HTMLElement` as well as a selector string. No breaking issues found.

#### `progress-bar`

- [ ] `progress-bar` — no accessible name without `labels.label` (add an `aria-label`
      fallback); `aria-valuetext` and the assistive-text span are both emitted; hardcoded
      `height: '100%'`; clamp `value` to 0–100; `forwardRef`/`...rest`.

#### `progress-indicator`

- [ ] `progress-indicator` — `forwardRef`; vertical mode ignores `onStepFocus`, tooltip props and
      `isDisabled` (still a clickable button), and the always-passed default `onStepClick`
      makes the non-interactive `span` branch dead; disabled horizontal steps are
      `<a role="button" tabIndex={0} aria-disabled>` with no handler; localise the `Step N:`
      string; add `assistiveText.percentage` to the defaults.
      **Partly done:** the "Step N:" text comes from `assistiveText.step`.

- [ ] `progress-indicator` — step `assistiveText` and grouped tooltip props.

#### `progress-ring`

- [ ] `progress-ring` — `role="progressbar"` has no accessible name; `aria-valuenow` can show
      float noise; clamp `value`; `forwardRef`/`...rest`.

- [ ] `progress-ring` — `assistiveText` keys for the "Warning", "Expired" and "Complete" icon
      titles.

#### `radio`

- [ ] `radio` — `check-props.js` is never imported (wire or delete); `onKeyPress` is deprecated
      (use `onKeyDown`, Space only); no `onBlur`; forward `name`/`required`/`readOnly`; swatch
      `<label style={{ border: '1px' }}>` is invalid CSS; `assistiveText` goes to `Icon` in the
      visual-picker variant (confirm intent); `forwardRef`; `radio-group/radio.ts` is a typed
      alias of `radio`, and `radio-button-group/radio.ts` re-exports it.
      **Partly done:** `check-props.js` is imported, and `name` is forwarded.

- [ ] `radio` — `forwardRef` to the `<input>`.

#### `radio-group`

- [ ] `radio-group` — `aria-describedby` only goes to children; `required` should add
      `aria-required`; `forwardRef` (root is a `fieldset`).

#### `scoped-notification`

- [ ] `scoped-notification` — allow overriding the hardcoded `role="status"`; `id`/rest props/
      `forwardRef`; the default `'Info'` label is English outside `assistiveText`.

#### `setup-assistant`

- [ ] `setup-assistant` — `aria-expanded` on the step toggles (only `aria-controls` is set; the
      heading and icon buttons both toggle the same state); step detail is collapsed by CSS
      only; label support for the `ol`; normalize the step `className` type; convert `Step`
      from a class (`defaultProps`, lodash `assign`, `generateId`) to a function component.
      **Partly done:** both step toggles set `aria-expanded` (#3379).

#### `simple-data-table`

- [ ] `simple-data-table` — **bug:** `getAssistiveText` takes `(…, actionsHeader, columnSort,
ascending, descending, selectAllRows, selectRow)` but the call passes `selectAllRows`
      third and `columnSort` sixth (`index.tsx:801`), so the deprecated `assistiveTextFor*`
      props land in the wrong slots (fixed). Also: `keyboardNavigation` and the initial
      `activeCell` are seeded from props in the constructor and go stale; `rowId` falls back to
      `generateId()` on every render without `item.id`; `UNSAFE_componentWillUpdate` resets
      `interactiveElements` (not concurrent-safe); direct `style`/`tabIndex`/`focus()` DOM
      writes; `role="grid"` only with `fixedLayout` while grid-style arrow navigation runs
      whenever `keyboardNavigation` is on; the loading spinner has no `aria-live`; hardcoded
      `Actions` title/`data-label`; convert to a function component with `forwardRef`.
      **Partly done:** the `getAssistiveText` call matches its signature, and
      `UNSAFE_componentWillUpdate` is gone (#3375).

- [ ] `simple-data-table` — `selectionMode` with `selectRows` deprecated; a table-level `sort`
      with column `isSorted`/`sortDirection` deprecated.

#### `slider`

- [ ] `slider` — type the full `aria-*` set (only `aria-describedby` today) and
      stop duplicating the consumer's describedby id on the error div; no `check-props`.
      **Partly done:** `check-props.js` exists and is wired.

#### `spinner`

- [ ] `spinner` — drop redundant `aria-hidden="false"`.

#### `split-view`

- [ ] `split-view` — `list-item-content.tsx:48` sets `title={item.bottomLeftText}` on the
      `bottomRightText` span (fixed); `aria-sort` is set to a localized string (must be
      `ascending|descending|other`; move the text to the assistive span); shift-range `.sort()`
      is lexicographic (`listbox.tsx:294`, wrong for indices >= 10 — numeric sort); `focusItem`
      assumes `listItemComponents[index]` exists; `selectAll` compares `options === selection` by
      identity; Ctrl+A only (no Cmd+A), no Home/End/typeahead, Space does not activate the
      `role="option"` anchors; focus is initialized only at mount; odd default list `aria-label`;
      confirm `Button` forwards `aria-expanded`/`aria-controls`; convert listbox/HOC to function
      components; inline `height: 100%` with no `style` override.
      **Partly done:** the shift-range selection sorts numerically (`Math.min`/`Math.max`).

- [ ] `split-view` — `isSortable`; document that `master` unmounts when closed; listbox
      `sortDirection` `'ascending' | 'descending'` with `'up' | 'down'` deprecated.

#### `tabs`

- [ ] `tabs` — `event.keyCode` is deprecated (`index.tsx:206-209`); no Home/End; vertical still
      binds Left/Right; arrows select and focus together (fires `onSelect` per press); click/key
      handlers sniff DOM classes and `aria-disabled` (`:65-84`) → per-tab handlers; `focus` state
      cleared in a ref callback; all panels mounted with `slds-hide` (optional lazy mount); no
      rest/`data-*` pass-through.
      **Partly done:** `event.keyCode` is gone (11.0.0-rc.0).

#### `textarea`

- [ ] `textarea` — simplify the describedby/error logic; wire or delete `check-props.js`.
      **Partly done:** `check-props.js` is wired.

#### `toast`

- [ ] `toast` — `check-props.js` is dead and copy-pasted from alert (message says "alert", tests
      `props.isOpen`); `role="status"` + `tabIndex={0}` + focus-on-mount is a questionable pairing;
      pause the timer on hover/focus; close button and heading link are `<a href="#">` → buttons;
      pass through `data-*`/`aria-*`.

- [ ] `toast` — the close button gets `title="[object Object]"` when `assistiveText.closeButton`
      is JSX (`index.tsx:258`, `title={assistiveText.closeButton}`). The type is `string`, so only
      JavaScript consumers see it. Use the `typeof … === 'string'` check that #3393 added to
      `alert` (`alert/index.tsx:187`), and copy its "Alert close button title" test into
      `toast.test.jsx`. The 11.0.0 CHANGELOG line from #3393 already says that `Toast` does this.

- [ ] `toast` — `labels.headingLink` next to `onClickHeadingLink`; a clearer `duration` name
      and its `0` meaning.

#### `tooltip`

- [ ] `tooltip` — Esc is handled only on the trigger with `stopPropagation` and an uncleared
      timeout; `aria-describedby` exists only while open (should be constant); fragile string class
      checks in mouse-leave; hard-coded `#16325c` plus a raw `<style>`; `generateId()` on each
      render → `useId`; `checkProps` runs only on mount; `displayName`.
      **Partly done:** `displayName` is set, and ids come from `useId`. Escape closes at once
      and no longer stops other keys (#3378). The raw `<style>` is gone and `#16325c` is
      only the SLDS 2 hook's fallback (11.0.0-rc.1).

- [ ] `tooltip` — `className*`/`style*` names for `triggerClassName`, `triggerStyle` and
      `dialogClassName`.

#### `tree`

- [ ] `tree` — items remount every render (`key={generateId()}`, `branch.tsx:123`) which loses focus
      → `childNode.id`; `Item.handleFocus` omits `fromFocus: true` (`item.tsx:159`, unlike
      `render-branch.tsx:188`), risking a double callback; hard-coded 'Expand Tree Branch'
      (`render-branch.tsx:283`) and `icon: ''` → `assistiveText`; `flattenedNodes` is state synced by
      an effect → `useMemo`; `checkProps` cast to `any`; loader uses hard-coded inline styles → SLDS
      skeleton; sibling lookup via `findIndex({id})` assumes unique ids (dev warning); no Home/End/
      typeahead and no Right-arrow on items; extract the duplicated key handling into a hook.
      **Partly done:** `flattenedNodes` is memoized, and the `checkProps` `any` cast is gone.

- [ ] `tree` — node field renames (`node.selected`/`node.expanded` are deprecated fallbacks),
      `getNodes`, and `id`.

#### `trial-bar`

- [ ] `trial-bar` — no landmark/`aria-label`; no `forwardRef`/attribute pass-through; inconsistent
      `classnames` import.

#### `vertical-navigation`

- [ ] `vertical-navigation` — `check-props.js` is dead and warns on a nonexistent `variant`;
      `isDisabled`/`isUnread` item flags.

- [ ] `vertical-navigation` — `assistiveText.label` for the `<nav>`.

#### `visual-picker`

- [ ] `visual-picker` — no `forwardRef`/attribute pass-through on either part; `useId` is fine
      but `Radio`/`Checkbox` receive `index` and `name` as props → verify the names stay unique
      with multiple pickers; add keyboard/roving-focus guidance for the radio case; legend is
      empty (not omitted) when no `label`.

#### `welcome-mat`

- [ ] `welcome-mat` — Tile uses `<a>` for non-navigating tiles (button when no `href`); completed
      state is announced only by the icon text, not on the link; progress `ProgressBar` has no
      label; `trailhead-connected` hides the progress text on completion without an announcement;
      `Tile` class → function component (`WelcomeMatInfoBadge` is done in rc.5); focus and return-focus rely on `Modal` (see `modal` P1 note on focus captured at mount).

- [ ] `welcome-mat` tile and info-badge — `ReactNode` labels, `imageSrc`, `onClick`/`target`
      on `Tile`, and function components.

### P2 — Close the story & test gaps

**Component folders with no Storybook story:**

- [ ] `grid`

- [ ] `menu-list`

**Component folders with no Vitest test** (template: `components/button/__tests__`):

- [ ] `badge`, `breadcrumb`, `checkbox`, `dynamic-icon`, `files`, `grid`, `icon-settings`,
      `menu-list`, `panel`, `portal-settings`, `progress-bar`, `progress-ring`, `radio`,
      `scoped-notification`, `trial-bar`
      **Partly done:** tests exist for badge, checkbox, dynamic-icon, files, grid, panel, radio,
      scoped-notification and trial-bar; still none for breadcrumb, icon-settings, menu-list,
      portal-settings, progress-bar and progress-ring.

**Stories missing from the HTML snapshot suite:** the snapshot test only globs

`__docs__/*.stories.*`, so these nested stories are rendered by Storybook but not snapshotted:

- [ ] `components/input/__docs__/search/SearchInput.stories.jsx`

**LLM-docs eval coverage:** the eval (`npm run eval:llm-docs`) has 5 tasks, which use 8 of
the 53 components in `dist/llms/components/` (Combobox, Modal, Button, Input, Checkbox,
MenuDropdown, IconSettings, SimpleDataTable). A docs gap in any other component is not
measured.

- [ ] Add one task per component: a `prompt.md` with the visible contract, a `reference.tsx`
      from the component's `__examples__`, and a `check.test.tsx` that queries by role and
      name. `--self-test` must pass for every task, so CI checks the new tasks too.
- [ ] Run the full set with a flag (for example `--suite all`) before GA and when a
      component's stories or types change. Keep the 5-task headline as is, so its score
      compares across releases. Estimate from the first run (2026-12-29): Sonnet costs about
      $0.06 a run with docs, so 53 tasks × 3 trials × 2 contexts is about $10.
- [ ] Report the turns and paged reads (`Read` with `offset`) per component. Many paged reads
      show that an agent had to search a large `.examples.md` file, which is a docs fix even
      when the task passes.

**Story/feature gaps vs. SLDS 2** — from the component-by-component comparison in

[`docs/superpowers/specs/2026-08-07-slds2-vs-react-comparison.md`](docs/superpowers/specs/2026-08-07-slds2-vs-react-comparison.md).

Ordered by leverage; skip anything filed "Legacy Components" upstream.

- [ ] **Token-theming ("Customization") story pattern.** SLDS 2 attaches a live
      styling-hook / design-token panel to ~20 components; React has none. Build a shared
      decorator + exemplar "Theming" stories for `button`, `card`, `input`, `avatar` first,
      then extend.

- [x] **Wire existing `__examples__` into stories:**
  - [x] `builder-header` — toolbar, utilities, successful/after-successful/failed-save stories.
  - [x] `combobox` — Storybook coverage lost in the TypeScript rewrite restored ([#3221](https://github.com/salesforce/design-system-react/pull/3221)).

- [ ] **Add missing high-value state stories:**
  - [ ] `docked-composer` — voice/telephony call-state suite (~10 states), popped-out, overflow menu, log-a-task.
  - [ ] `card` — Loading, Collapsed, NestedCards, DataTiles.
  - [ ] `checkbox` — fieldset group variants, read-only "view mode", help-text/tooltip.
  - [ ] `accordion` — ActionMenu, Nested, WrappedInCard, heading truncation.
  - [ ] `modal` — SizeFull; `tabs` — conditional tab, scoped-with-overflow.
  - [ ] `radio-group` — help-icon(+tooltip), disabled-checked, error-checked, label-placement.

**Component feature gaps (capability missing, not just a story)** — file as

enhancement issues, not story fill-ins:

- [ ] `vertical-navigation` — badge / compact / icon / shaded / overflow / validation variants.

- [ ] `visual-picker` — small size tier, disabled state.

- [ ] `date-picker` — date-**range** selection (SLDS 2 is a dual single/range picker; React is single-only).

- [ ] `input` — native `type` variants (checkbox / toggle / range / color / file).

**Coverage floor:** `npm run test:ci` fails when coverage of `components/` and `utilities/`

is below `coverage.thresholds` in `vitest.config.ts`.

- [ ] Raise the coverage floor after the release-candidate deprecations are removed. The floor
      (lines 89, statements 89, functions 86, branches 81) is the lower of master and the
      #3412 branch, because #3412 deletes tested code. When #3412 is on master, run
      `npm run test:coverage`, round each metric down to a whole number, and set
      `coverage.thresholds` to it.

- [ ] Test or delete the runtime files at 0% coverage, for example
      `components/utilities/truncate/index.tsx`, `utilities/tabbable.js`, `utilities/dom.js`
      and `utilities/warning/url-exists.js`. Raise the floor after each one.

- [ ] Add tests for the scripts that have none: `scripts/prune-internal-types.ts`,
      `scripts/vitest-console-reporter.ts`, `scripts/generate-entry-shims.mjs` and
      `scripts/command-line-utilities.js`.

### P3 — Cleanup

- [ ] Convert `components/utilities/dialog/index.jsx` to `.tsx`, and drop the
      popper-shaped adapter (`computeFloatingData`, consumed by `utilities/dialog-helpers.js`).

- [x] Delete the vendored `assets/styles/slds-plus.css`; nothing outside planning docs
      references it.

- [x] Lint warning backlog cleared: 32 `react-hooks/refs` and 3 `set-state-in-effect`
      warnings fixed (one justified inline disable in `dialog/portal`); `npm run lint` runs
      with `--max-warnings=0`.
      **Done in #3323** (11.0.0-rc.1).

- [x] Deprecated APIs are a lint error in `components/`, `utilities/` and `types/` source
      (tests exempt). Deprecated DOM and React APIs (`keyCode`, `substr`, `onKeyPress`,
      `FormEvent`, `MutableRefObject`) are gone from source. `local/no-deprecated`
      (`eslint-rules/no-deprecated.mjs`) lets a component read its own deprecated props during
      the RC; another component's deprecated prop, or a deprecated React or DOM API, still fails.
      The four components that forward their own deprecated `onKeyPress` to React's carry an
      inline disable.
      **Done in #3311** (11.0.0-rc.1).

- [ ] 11.0 GA: remove every deprecated prop and its warning, along with the `onKeyPress`
      inline disables.
  - Remove the root `UtilityIcon` and `SLDSUtilityIcon` exports and delete
    `components/utilities/utility-icon/deprecated.tsx` and
    `utilities/warning/export-is-deprecated.ts` (if nothing else uses it). Keep
    `components/utilities/utility-icon/index.tsx`: `Icon`, `InputIcon` and
    `ButtonIcon` render it.

- [ ] `combobox` — remove `variant="inline-listbox"` with `multiple` in 11.0.0, with the other
      release-candidate deprecations (#3412). It is deprecated in the 11.0.0 release candidates
      and warns once; use `variant="base"` with `multiple`. SLDS deprecated the inline listbox, it puts the selected pills before the input for
      screen readers, and its pill listbox has no accessible name (axe
      `aria-input-field-name`). Remove
      `renderInlineMultiple`, its `slds-has-inline-listbox` usage, the `InlineMultiple` stories
      and examples, and `SelectedListBox`'s `containerRole`/`containerAriaOrientation`.

## Known Limitations

1. **Node.js** — Requires Node.js >= 24.
2. **React 19 only** — no backward compatibility with React 16/17/18. Use 0.10.x for those.
3. **No bundled CSS** — the package does not ship a stylesheet; consumers add one from
   `@salesforce-ux/design-system-2`.

### Runtime prop validation (intentional tradeoff)

Converting components to TypeScript removed their `static propTypes`. TS types are
erased at build time, so a **plain-JS/Babel consumer no longer gets React's
dev-mode PropTypes console warnings** (wrong prop type / missing required prop) for
converted components. This is a deliberate, conventional tradeoff for a TS
migration (React itself deprecated PropTypes in v19; MUI, Chakra, etc. made the
same move). We accepted it rather than dual-maintaining hand-written PropTypes
alongside the types.

What still protects consumers:

- **Shipped `.d.ts` declarations.** The package emits per-file declarations
  mirroring the source tree (`dist/types/**`, wired through the `exports` map).
  Modern editors (VS Code et al.) pick these up — for TS users directly, and for
  **plain-JS users via Automatic Type Acquisition (ATA)** — giving rich
  autocomplete and inline type/required-prop warnings at author time, with zero
  runtime overhead. This covers most of what PropTypes did, earlier (in-editor)
  and for both audiences.
- **`checkProps` dev warnings survive.** The `check-props.js` dev-only system
  (deprecation notices and one-of-required-property business rules) is still
  invoked by converted components — a different, narrower check than PropTypes,
  and unaffected by the migration.

If runtime enforcement for JS consumers is later deemed necessary, generating
PropTypes from the TS types at build (e.g. `babel-plugin-typescript-to-proptypes`)
is the path — evaluated and deferred, not precluded.

## How to Help

**Good first issues (P2 template-driven work):**

- Add a Vitest + RTL test for a component that lacks one (template: `components/button/__tests__`)
- Add a CSF story for `grid` or `menu-list`

## Timeline

Community-driven, no fixed deadlines. Progress depends on contributor availability.

## Archive

Closed sections, kept for the record.

### P1 — Prop API freeze review (before GA)

Props are being reviewed against [docs/codebase-overview.md](docs/codebase-overview.md)
in groups of five components, in directory order, so that no breaking prop change is
needed after 11.0. Changes below are **breaking if they ship after GA**; land them
(with `utilities/warning/*` shims for the old names where practical) before the tag
moves to `latest`.

**Review complete (all components except `utilities`), and closed for GA on 2026-12-16:** no
item below is open. The `className`/`ref` root moves that #3301 listed do not ship: each root
stays where it is. Breaking changes by theme:

1. **Removals of deprecated surface.** `forms/input/inline` (InlineEdit), the `forms/checkbox`
   alias, `tabs/pane.ts`; `modal` deprecated `title`/`closeButtonAssistiveText` and
   `ModalTrigger`; `assistiveText: string | object` becomes object-only (avatar, breadcrumb,
   spinner, textarea, tree); `tooltip` dead/legacy props (`openByDefault`, `isInline`,
   `target`, `info`/`error` variants).
   **Done in #3248** (11.0.0-alpha.6): all of the above.
   **Done (removals):** `icon`'s string `assistiveText`, `Illustration`, and the props
   deprecated in 0.10.x on button, date-picker, input, menu-dropdown, panel, popover, radio,
   scoped-notification and simple-data-table. Props first deprecated during the v11 alphas
   (page-header `onRenderActions`/`onRenderControls`, popover `footerClassName`) or never
   deprecated (input `onSubmit`/`onKeyPress`, slider `onInput`, textarea `onSubmit`) stay.
2. **Uncontrolled data and selection.** Rule of thumb: if it would reasonably live in
   Redux/app state, it is controlled. Remove `default*` twins and internal copies from
   checkbox, radio, input, combobox, slider, textarea and tabs. Selection is controlled in
   menu-dropdown, radio-group, simple-data-table, split-view, tree, vertical-navigation,
   color-picker, date-picker and button-stateful (tree also stops mutating consumer nodes).
   Ephemeral and allowed to stay uncontrolled (mode by `value !== undefined`, plus
   `defaultIsOpen`): `isOpen` on popover, tooltip, expandable-section, date-picker,
   setup-assistant and split-view; carousel `currentPanel`/autoplay; tree expansion.
   **Done** (removed `default*` props are ignored and warn through `check-props.js`; renamed
   props still work and warn): checkbox, radio, input, combobox, slider and textarea are
   controlled only, and tabs select by `value` (with `value` on `TabsPanel`). Selection is
   controlled in menu-dropdown (`value`), radio-group and radio-button-group (group `value`),
   simple-data-table (matched by `id`), split-view listbox (ids), tree (`selectedIds`, nodes
   never mutated), vertical-navigation, color-picker, date-picker and button-stateful
   (`isActive`). Ephemeral state uses `useControllableState` (`utilities/hooks`):
   `defaultIsOpen` on popover, tooltip, expandable-section, date-picker, setup-assistant step,
   split-view, color-picker, combobox and menu-dropdown; carousel `defaultCurrentPanel`/
   `defaultIsAutoplayOn`; tree `expandedIds`/`defaultExpandedIds`. Exceptions:
   expandable-section and split-view `defaultIsOpen` default to `true` (maintainer decision),
   and carousel `hasAutoplay` still starts autoplay when no autoplay state is passed
   (back-compat). The other findings in the mixed checklist items below are still open.
3. **Child and slot contracts.** Allowed when every accepted child is an existing library
   component with typed props (accordion, setup-assistant, radio-group, simple-data-table,
   tabs, visual-picker, welcome-mat, panel, button-group, builder-header, files, icon/badge
   slots in alert, toast, scoped-notification, vertical-navigation, input); just type the
   children, keep injected props out of the public type, and match by reference rather than
   `displayName`. Still breaking: slots that take arbitrary consumer elements (menu-dropdown,
   popover and tooltip triggers). Where a parent merges a child's props with its own,
   consumer props win (combobox `popover`/`input`/`tooltipMenuItemDisabled`; `onChange` is
   wrapped so both handlers run).
   **Done:** children and slots are typed (`ChildrenOf<P>`, `ReactElement<P>`), and injected props
   live in internal `*InjectedProps` types in accordion, alert, builder-header, button-group,
   files, input, panel, radio-group, radio-button-group, scoped-notification, setup-assistant,
   simple-data-table, tabs, toast, visual-picker and welcome-mat (vertical-navigation already
   met the rule). Children that were found by `displayName` (builder-header, menu-dropdown,
   page-header controls, setup-assistant, simple-data-table) are matched by reference
   (`utilities/is-element-of-type`). Tooltip and MenuDropdown take a `trigger`: an element,
   merged by `utilities/merge-props` (consumer props win, handlers are composed with the
   consumer's first, `className`/`aria-*` lists are joined), or a function that receives the
   trigger props. The trigger as `children` (or a `DropdownTrigger` child) still works and
   warns once (`utilities/warning/children-as-trigger`). Combobox `popover`/`input`/
   `tooltipMenuItemDisabled` are typed, consumer props win, and `onChange` is wrapped.
   **Popover is excluded by maintainer decision:** its `children` is the element the popover
   attaches to, which need not be a button (for example a first-time walkthrough step pointing
   at a Card's toolbar), so it keeps the children contract instead of a `trigger` prop.
   `openOn="none"` makes the first child only an anchor: Popover adds nothing to it and the
   parent drives `isOpen`. Still open: builder-header's toolbar reads `label` from `ButtonGroup` children, which is not a
   `ButtonGroup` prop; popover `check-props.js` is never called; Popover's
   `isTriggerTabbable` still guesses from `displayName`; MenuDropdown keeps the
   `MENU_DROPDOWN_TRIGGER` lookup for custom trigger templates until the deprecated child
   trigger is removed.
4. **Callback shapes.** Move to `(event, data)` and report the _requested_ state: toast,
   tabs (also drop `return false` veto), tree, split-view, menu-dropdown, date-picker,
   popover, welcome-mat, carousel, setup-assistant; wrap pill-container's callbacks in an
   `events` object.
   **Done in #3251** (toast, tabs including the veto, tree, split-view, menu-dropdown,
   date-picker, popover, welcome-mat, modal, carousel, setup-assistant, pill-container
   `events`). Still open: the plain-click `onClick*` handlers (builder-header, files,
   alert/toast heading link) and the per-component leftovers noted below.
   **Done (callbacks):** `requestFocus`/`onRequestFocus` are deprecated on button, checkbox and
   radio (use a ref; not deprecated in 0.10.x, so not removed). Color-picker's `validateColor`/`validateWorkingColor` replace the
   `onValidate*` keys (old names deprecated). Color-picker's `events` entries are wired, and
   color-picker and combobox read `events` through `useLatestRef`. Plain clicks keep a single
   `(event)` (toast/alert heading link). **Deferred past GA (2026-11-08 scope cut, additive):**
   the `get*` renames (icon-settings `getIconPath`, tooltip and popover `getTargetElement`),
   date-picker `isValid`/`source`, modal `disableCloseOnClickOutside` and edit-dialog
   `handleOpen` → `onRequestOpen`, and the typed callback `data` from the closed #3280 (alert,
   color-picker `onRequestOpen`, docked-composer, input/search, pill, filter `onClick`,
   edit-dialog `onCancel`/`onSave`, split-view listbox `onSort`, accordion, panel, combobox).
   Simple-data-table `onSort(event, data)` and `onAction(event, { item, option })` are done, and
   `onLoadMore` now gets `(event, { trigger })`. Still open: builder-header and files `onClick*`.
   **Done (slots):** the library-component slots (`icon`, `header`, `moreActionsDropdown`,
   `infoBadge`, `crop`) keep their typed `cloneElement` contracts and document them.
   builder-header keeps its typed children (`ButtonGroup`, link or dropdown). Group radio
   loses its `displayName` typing.
5. **`className` and root.** Done for slider, tree, welcome-mat, popover, spinner, modal and
   vertical-navigation: `className`, `style` and the forwarded `ref` land on the outermost
   rendered element; other parts use `className*`/`style*`, and the old names warn once.
6. **Labels, `assistiveText` and naming.** Inverted split-view toggle keys, split labels
   (tree heading, trial-bar time), `errorText` becomes `labels.error` + `hasError` (slider,
   textarea), duplicate `label`/`assistiveText.label`, `onRender*` props renamed to slot or
   render names.
   **Done** (old names still work and warn through `check-props.js`): split-view
   `assistiveText.closeToggle`/`openToggle`; tree `labels.heading`/`assistiveText.heading`;
   trial-bar `labels.timeLeftAfter` and `actions`; slider and textarea `labels.label`,
   `labels.error` + `hasError`; slots for zero-argument `onRender*` props: page-header
   `actions`/`controls`, builder-header toolbar `actions`, welcome-mat `infoActions`, info-badge
   `completeActions`, setup-assistant step `action`/`content`/`figure`, progress-indicator
   `steps[].setupAssistantAction`, checkbox/radio `visualPickerFigure*`; render props that take
   data are `render<Part>(data)` functions instead of `onRender*` props or component types:
   carousel `renderItem`, combobox `renderMenuItem` (replaces `onRenderMenuItem` and `menuItem`),
   simple-data-table `renderSubHeadingRow`, menu-dropdown `renderMenuItem` (replaces
   `listItemRenderer`), split-view listbox `renderListItem` (replaces `listItem`). Still open:
   the tree heading XOR as a union type (done in #3303), and `errorText` on input, checkbox and
   combobox.
   **Deferred past GA (2026-11-12):** the rest of this theme is additive (new optional props, or
   new names with the old ones still working and warning once), so none of it needs to land
   before 11.0 and it can ship in a minor. Deferred: English defaults into `labels`/`assistiveText`
   (avatar, button-stateful `states`, card, expandable-section, filter, panel filtering,
   progress-ring, toast, welcome-mat `unitsCompleted` and Tile); renames (input `required` over
   `aria-required`, popover `aria-labelledby`, progress-indicator `tooltip` grouping,
   simple-data-table `selectionMode`, split-view `ascending`/`descending`, tabs `errorIcon`);
   heading-level props (page-header, tree, visual-picker link); and accessible names
   (vertical-navigation `nav` label, visual-picker legend, radio-group `hasError` and legend
   order). Tooltip keeps its default `content`: dropping it changes rendered output, so it is
   not additive. Removing any old name stays a major.
7. **Typing the contract.** Discriminated unions (tree nodes, welcome-mat variants, combobox,
   menu-dropdown and color-picker variants/options), no index signatures
   (vertical-navigation, split-view), textarea `maxLength` as a number.
   **Done in #3252:** all of the above except the tree heading XOR (done in #3303) and
   menu-dropdown `multiple` tied to an array `value` with `options`/`children` required (done
   in rc.3).
   **Status (2026-11-12): in 11.0, not deferred.** Open as #3303 (draft): 48 commits, 30 of
   them breaking for TypeScript consumers. A narrowed type can't ship in an 11.x minor, so these
   land before GA or wait for 12.0. The additive commits (alert/toast `variant` default,
   button-group, carousel `itemsPerPanel`, date-picker `direction`, spinner `placement`, and the
   data-models commits below) ride along rather than split out. Not in #3303: split-view
   `sortDirection` values, now additive (`ascending`/`descending` with `up`/`down` deprecated).
   **Done (typing):** unions on `variant`/`type`/mode with `never` on ignored props and a
   `*.type-test.tsx` for each: alert, toast, button, button-stateful,
   button-group, builder-header, card, carousel, combobox, date-picker, checkbox,
   expandable-section, dynamic-icon, files, icon/button-icon, icon/input-icon, grid, input,
   menu-dropdown, page-header, panel filtering, pill, pill-container, popover (and edit dialog),
   progress-indicator, progress-ring, radio, radio-group, setup-assistant,
   simple-data-table, spinner (`placement`), textarea, tree, trial-bar,
   visual-picker (`links` union), truncate and dialog `containerProps` (`HTMLAttributes` instead
   of a `[key: string]` catch-all).
   **Deferred past GA (2026-11-08 scope cut):** scoped-notification `base` theme name and
   welcome-mat `ReactNode` labels with InfoBadge `imageSrc` (naming, non-breaking).
   **Cut:** narrowing the tabs `className` type (cosmetic).
   **Partly done:** progress-bar needs no change (Decision); tooltip `position` is left, since the
   same portal-strategy union is `menuPosition` on combobox, date-picker, color-picker,
   menu-dropdown and progress-indicator and needs one cross-component rename (naming);
   icon already has `category: IconCategory` and no string `assistiveText`. Callback-shape
   items are done (callbacks) or deferred past GA (additive).
   **Done (data-models, folded into theme 7, all additive):** docked-composer (`defaultIsOpen`),
   filter (one open-state rule), progress-indicator (`status` per step, `selectedStep` by id,
   old forms deprecated), tooltip (`isDisabled`). **No change:** accordion, breadcrumb,
   date-picker, tabs, visual-picker, welcome-mat. **Kept:** carousel `hasAutoplay` still
   starts autoplay (back-compat). **Cut:** tooltip `learnMore` text without `onClickTrigger`.
   **Deferred past GA (2026-11-08 scope cut, additive):** setup-assistant `progressRingProps`,
   simple-data-table table-level `sort`, split-view `isSortable`.
   **Cut:** removing the menu-list deep-import aliases (no consumer-visible API).
   **Done in rc.3 (2026-12-16):** menu-dropdown `multiple`/`value` and `options`/`children`
   unions, toast `assistiveText.closeButton` as a `string`, split-view listbox `className`
   narrowed, input `inlineEditTrigger` only with `isStatic`, `VisualPickerLink` as a function
   component, and progress-ring `THEME_OPTIONS` removed. The review is closed: every item
   above is done, decided, or additive and listed in P2.
8. **Fix now (bugs, not breaking).** Done: simple-data-table `getAssistiveText` argument
   order, grid `"undefined slds-col"` (#3239), split-view `bottomRightText` title,
   vertical-navigation `aria-current`, tabs `disabled` type, toast timer re-arm (#3251).
   **Behavior-fixes theme:** runtime and a11y fixes inside the current API in
   button-stateful, combobox `disabled`, date-picker `input` merge,
   checkbox (Enter/`readOnly`), docked-composer focus, filter, page-header, pill, popover
   trigger handlers, edit-dialog, progress-indicator ids, simple-data-table grid markup and
   `ResizeObserver`, tree leaf keys, vertical-navigation buttons, visual-picker `href` and
   welcome-mat info badge; accordion's initial tab stop is decided (no change).

_Reviewed: accordion, alert, avatar, badge, breadcrumb, builder-header, button, button-group, button-stateful, card, carousel, checkbox, color-picker, combobox, date-picker, docked-composer, dynamic-icon, expandable-section, files, filter, forms, grid, icon, icon-settings, illustration, input, media-object, menu-dropdown, menu-list, modal, page-header, panel, pill, pill-container, popover, portal-settings, progress-bar, progress-indicator, progress-ring, radio, radio-button-group, radio-group, scoped-notification, setup-assistant, simple-data-table, slider, spinner, split-view, tabs, textarea, toast, tooltip, tree, trial-bar, vertical-navigation, visual-picker, welcome-mat._

- [x] `alert` — decide `variant`: required, or optional with a documented default (it is
      required in the type but defaults to `'info'`).
      **Done (typing, #3303):** `variant` is optional and defaults to `info`.
- [x] `alert` — stop `cloneElement`-injecting `containerClassName`/`inverse`/`size` into the
      `icon` prop, or document it as the contract.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** `icon` is typed and the consumer's own `inverse`/`size`/`className` win
      over the injected values.
      **Done (slots):** kept as the documented contract: the `icon` element gets `containerClassName`/`inverse`/`size` defaults and its own props win. `toast` does the same.
      **Closed for GA (2026-12-16):** the breaking parts are done; nothing is left.
- [x] `alert` — decide whether focusing the close button on mount (and restoring focus on
      unmount) stays the default or becomes opt-in.
      **Decided (behavior-fixes):** focusing the close button on mount, and restoring focus on unmount, stays the default. No `autoFocus` prop.
- [x] `accordion` — replace the `cloneElement` + `Children.count` child contract (implicit
      `refs`/`onClickSummary`/`onKeyDownSummary` injection) with context or an `items` prop.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** children are typed (`ChildrenOf<AccordionPanelProps>`).
      **Decided (data-models):** the `cloneElement` contract stays (library-component children). No code change.
- [x] `accordion` — decide whether the first summary button should be focused on mount
      (currently it is, from `currButtonIndex` starting at `0`).
      **Partly done:** focus no longer moves on mount, only when the focused index changes; the
      first button is still the initial tab stop.
      **Decided (behavior-fixes):** the first summary button stays the initial tab stop (roving tabindex, as in the APG accordion pattern). No code change.
- [x] `breadcrumb` — decide `trail: ReactNode[]` (positional, index keys) vs `items` with ids;
      replace `styleContainer` with `className` on the root `nav`.
      **Decided (data-models):** `trail` stays a `ReactNode[]`; no code change.
- [x] `avatar`, `breadcrumb` — drop the `assistiveText: string | object` union (object only).
      Done in #3248.
- [x] `badge` — decide `content` prop vs `children`; `style` currently lands on the icon
      span, not the root.
      **Partly done:** `style` now lands on the root (icon styles use `styleIcon`).
      **Closed for GA (2026-12-16):** keep `content` (not `children`); `style` lands on the badge and `styleIcon` on the icon container.
- [x] `avatar` — move the `title` default (`'user avatar'`) out of the prop default and into
      `assistiveText`/`labels`.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `button-stateful` — remove the uncontrolled path (it is data): `active` → `isActive` (required,
      controlled), and `onClick` carries the next value. Today it falls back to internal
      `useState` when `active` is not a boolean.
- [x] `button-stateful` — replace `stateOne`/`stateTwo`/`stateThree` (positional names) with
      named states; move the English defaults (`Follow`/`Following`/`Unfollow`) into
      `labels` and decide whether they stay as defaults.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `button-stateful` — stop calling `currentTarget.blur()` on mouse leave and blur (it
      drops keyboard focus); `onMouseDown` is accepted but ignored outside the icon variants.
      **Partly done:** blur only drops focus when it is not `:focus-visible`, so keyboard focus
      is kept.
      **Done (behavior-fixes):** the button never blurs itself, and `onMouseDown` is wired in the text variants.
- [x] `button` — `requestFocus`/`onRequestFocus` misuse the `onRequest*` prefix.
      **Done (callbacks):** both are deprecated and warn once; focus through `ref`/`buttonRef`. `SimpleDataTableInteractiveElement` focuses `forwardRef` children through `ref`.
- [x] `button` — pick one ref API (`ref` vs `buttonRef`); model `variant: 'icon'` +
      `iconVariant`/`iconSize` as a discriminated union; give the deprecated `tooltip` prop a
      sunset path (`utilities/warning/sunset-property`) or remove it.
      **Done (removals):** `tooltip` is removed and warns once; wrap the button in a `Tooltip`.
      **Done (typing, #3303):** icon variants are a union (`iconVariant`/`iconSize` only with an icon variant). Still open: `ref` vs `buttonRef`.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `button`, `button-stateful` — extend `ButtonHTMLAttributes` so `name`, `value`, `role`,
      `autoFocus`, etc. pass through (only `aria-*`/`data-*`/`form*` do today). Settle `tabIndex`
      type (`button` takes `number | string`, `button-stateful` only `string`).
      **Done (typing, #3303):** both extend `ButtonHTMLAttributes`, and `tabIndex` is a number.
- [x] `button-group` — replace the implicit `cloneElement` contract (`triggerClassName` on the
      last child, `variant: 'button-group'` on checkbox children); make `variant` an explicit
      union including the default; type `labels` as `ReactNode`.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** the child contract is documented and children are typed.
      **Done (typing, #3303):** `variant` is an explicit union and `labels` are `ReactNode`.
- [x] `builder-header` — keep the `events: { onClickBack, onClickHelp }` object (decided).
- [x] `builder-header` — replace children-by-`displayName` slot detection (and the same in
      `-nav`, `-toolbar`) with named slot props; `-toolbar` silently drops non-`ButtonGroup`
      children and `-nav` drops anything but link/dropdown.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** children are typed.
      **Done (slots):** kept the typed children (`ButtonGroup`, link or dropdown) matched by reference, as #3272 left them; no code change.
      **Closed for GA (2026-12-16):** the typed children are the contract.
- [x] `builder-header/nav-dropdown` — stop extending `MenuDropdownProps` wholesale so
      `menu-dropdown` changes don't leak into this API.
      **Partly done:** `assistiveText` is overridden with `Omit`.
      **Done (typing, #3303):** the props are typed against `MenuDropdownBaseProps`.
- [x] `card` — rename `bodyClassName` → `classNameBody`; make `empty: boolean | ReactNode`
      two props or one `ReactNode`; decide the English defaults (`heading = 'Related Items'`,
      `'No Related Items'`); `header` is `cloneElement`-merged with a media-object contract.
      **Done (slots):** the `header` merge is the documented contract (`figure`, `body`, `verticalCenter`, `canTruncate`; the element's own props win).
      **Done (typing, #3303):** the default empty state is `isEmpty`; `empty` is custom content only. Still open: `bodyClassName` and the English defaults (naming, deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").

**Control model (decided).** _Data and values are always controlled_ — they are app state
(`checked`, `value`, `selection`, `isActive`, a date): required prop plus `onChange`, no
`default*` twin and no internal copy. _Ephemeral UI state may be uncontrolled_ (`isOpen`,
current carousel panel, autoplay on/off, roving focus, image-load error): internal state,
optional controlled prop, and an optional `default*` prop. For ephemeral state the mode is
chosen by whether the **value prop** is `!== undefined`, never by whether a callback is
present, and a controlled prop is always honored (no internal flip, no seeding via effect).
Callbacks stay grouped in an `events` object where components already use one
(`color-picker`, `combobox`, `builder-header`); do not flatten them.

- [x] `carousel` — `currentPanel`/`isAutoplayOn` are ephemeral UI (re-audited with the "would it live in Redux?" test: a slide position and autoplay toggle would not): keep both uncontrolled-capable
      but key the mode off the value prop (today they only update internal state when
      `onRequestPanelChange`/`onRequestAutoplayToggle` is _absent_, so a callback without a
      value freezes the carousel). Add `defaultCurrentPanel`/`defaultIsAutoplayOn`, and stop
      `hasAutoplay` doubling as "start playing".
      **Control model done (theme 2).** Exception: with `hasAutoplay` and neither `isAutoplayOn` nor `defaultIsAutoplayOn`, autoplay still starts (back-compat); decide whether to require `defaultIsAutoplayOn`.
      **Decided (data-models):** keep the back-compat; requiring `defaultIsAutoplayOn` would silently stop autoplay for existing callers.
      **Closed for GA (2026-12-16):** the control model is done; nothing breaking is left.
- [x] `carousel` — `onRequestAutoplayToggle` reports the _current_ `isAutoplayOn`, not the
      requested one; `event` may be `{}` or a stale event; `onRenderItem` is typed
      `(item)` but called with `{ item, ... }`; `CarouselItemData.id` is `string` but
      examples pass numbers; `itemsPerPanel` is unvalidated.
      **Partly done:** `onRequestAutoplayToggle` reports the requested state (#3251);
      `onRenderItem` is deprecated for `renderItem(data: CarouselRenderItemData)`.
      **Done (callbacks):** the event is the triggering click, key or focus event, or `undefined` from the autoplay timer; never `{}` or stale (regression test for the key path). Still open: `CarouselItemData.id` and `itemsPerPanel`.
      **Done (typing, #3303):** `CarouselItemData.id` stays `string` (the examples now pass string ids) and `itemsPerPanel` is validated.
- [x] `color-picker` — `value` is data: make it fully controlled (required, no seeding into
      `useState`, no uncontrolled typing when `onChange` is missing; a parent that rejects a
      change must be able to revert). The in-popover working color is a draft: keep it
      internal and treat `valueWorking` as controlled-if-provided, not seeded.
      `isOpen` stays uncontrolled-capable but must be honored when provided (today a
      controlled `isOpen={false}` still opens); add `defaultIsOpen`. Derive `errorText`
      instead of seeding it once.
- [x] `color-picker` — keep the `events` object. Wire or remove the four entries that are
      typed but ignored (`events.onClose`/`onOpen`/`onRequestClose`/`onRequestOpen`; only the
      top-level props are wired) and make `events` referentially stable (`events = {}` is a
      new object every render). Rename the boolean-returning `onValidateColor`/
      `onValidateWorkingColor` (return values are not allowed; they are not events);
      `onRequestClose` closes before the parent can veto and `trigger` is an untyped `string`;
      `onRequestOpen()` takes no `(event, data)` and fires on close too.
      **Partly done:** `onRequestClose` goes through one `requestClose(event, data)` with a
      typed `trigger`.
      **Done (callbacks):** `events.onOpen`/`onClose`/`onRequestOpen`/`onRequestClose` are wired and the top-level props are deprecated; `events` is read through `useLatestRef`; `validateColor`/`validateWorkingColor` replace the `onValidate*` keys (deprecated); `trigger` is `ColorPickerRequestCloseTrigger` and `onRequestClose` fires before the state change. **Deferred past GA (additive):** `onRequestOpen`'s `(event, data)` shape.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `color-picker` — `variant` + `defaultSelectedTab` + `swatchColors` as a discriminated
      union; decide where `id` lands (no DOM node today).
      **Partly done:** `variant`/`defaultSelectedTab`/`swatchColors` are a discriminated union
      (#3252).
      **Done (typing, #3303):** the consumer `id` lands on the root element.
- [x] `combobox` — keep the `events` object, but make it referentially stable (rebuilt every
      render today) and type each callback's `data`. `selection` and `value` are data and
      stay controlled: drop `defaultValue`. `isOpen` is ephemeral: uncontrolled-capable, mode
      keyed off the `isOpen` value (supplying `onRequestOpen` without `isOpen` currently means
      it can never open), add `defaultIsOpen`. `onRequestClose` fires and the component closes
      anyway; `onClose` fires after an internal change even when `isOpen` is controlled;
      `onSelect` is really a request (`selection` is controlled).
      **Control model done (theme 2).** Still open: a referentially stable `events` object and typed callback `data`.
      **Done (callbacks):** `events` is read through `useLatestRef`, so the handlers are stable. **Deferred past GA (additive):** typed callback `data`.
      **Closed for GA (2026-12-16):** `events` is stable; typed callback `data` is additive (see P2, "Additive hardening").
- [x] `combobox` — enforce `variant` as a discriminated union (`popover`/`assistiveText.
popoverLabel` are runtime-warned only; `options` is "required unless popover" only at
      runtime); `value` + `defaultValue` feed one input and flip controlled/uncontrolled (resolved by dropping `defaultValue`).
      **Done:** `ComboboxVariantProps` is a discriminated union over `popover`, `options` and
      `assistiveText` (#3252).
- [x] `combobox` — `disabled` does not reach the input at all (only suppresses the dialog);
      decide whether to drop `singleInputDisabled`.
      **Done (behavior-fixes):** `disabled` disables the input in every variant; `singleInputDisabled` is a deprecated alias that warns once.
- [x] `combobox` — type `popover`, `input` and `tooltipMenuItemDisabled` as the library components
      (today all three are bare `ReactElement`): `ReactElement<Partial<PopoverProps>>`,
      `ReactElement<Partial<InputProps>>`, `ReactElement<Partial<TooltipProps>>`; the child-contract
      exception covers them. Typing `input` exposes a real mismatch: the element's props are spread
      _last_ onto the private `InnerInput` (`{...userDefinedInputProps}`), whose `onChange(event)` is
      native, while `Input`'s is `(event, data)`. Maintainer decisions: consumer props override
      library props when present, so the spread order stays (`id`, `value`, `onKeyDown`, `onFocus`,
      `onBlur`, `onClick` stay overridable); `onChange` is the one exception: combobox wraps the
      consumer's `onChange` so it is called with `(event, data)` and runs _alongside_ combobox's own
      `handleInputChange` (`InnerInput` is private, not exported, and outside semver, so the
      adapter is non-breaking). Document that `popover`'s `body` is supplied and `children` dropped.
      **Done (theme 3):** all three are typed, consumer props win, `onChange` is wrapped, and the
      `popover` doc says which props combobox supplies.
- [x] `combobox` — `ComboboxOption.label: string | fn` is cast to string in many places
      and `filter.js` throws on a function label; `type: ... | string` collapses the union;
      `icon: ReactNode` is cloned and must be an `<Icon>`.
      **Partly done:** `filter.js` no longer throws on a function label, and `type` is a
      discriminated union.
      **Done (typing, #3303):** option icons are typed as `Icon` elements and labels are read without casts.
- [x] `date-picker` — `value` is data: fully controlled, typed `Date | null` (null = empty;
      today `value={undefined}` flips to uncontrolled with stale text and a date cannot be
      cleared). Remove `formattedValue` and the seeded `internalValue`. The typed-text
      buffer stays internal (it must hold partial input) but re-syncs from `value`. `isOpen`
      is ephemeral: keep uncontrolled-capable, add `defaultIsOpen`, and route keyboard open/
      close through the same path as the mouse.
- [x] `date-picker` — `onChange` fires per keystroke with a possibly Invalid `Date`; make the
      contract `date: Date | null` plus `isValid`, add `source`. `parser` cannot signal
      "invalid" (decide `Date | null` return now).
      **Partly done:** `date` is `Date | null` (`null` on clear, and when `parser` does not
      return a `Date`).
      **Deferred past GA (additive):** `isValid` and `source` in `onChange` data.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `date-picker` — `onRequestOpen`/`onRequestClose`/`onClose` take no `(event, data)`;
      `onRequestClose` fires when already closed and sets internal state even when `isOpen` is
      controlled; keyboard handling bypasses `onRequest*` entirely.
      **Partly done:** all open/close callbacks take `(event, data)` with a typed `trigger`;
      `onRequestClose` only fires while open; a controlled `isOpen` is respected (#3251).
      **Done:** keyboard open and close already route through `requestOpen`/`requestClose(event, data)` (#3251).
- [x] `date-picker` — range selection: do not widen `date`/`value` to `Date | [Date, Date]`;
      plan a separate `DateRangePicker` (or `mode="range"` with distinct props).
      **Closed for GA (2026-12-16):** no range mode in `DatePicker`; a separate `DateRangePicker` is backlog work (see P2, "Additive hardening").
- [x] `checkbox` — `checked` is data: controlled only. Remove `defaultChecked` (the
      `onChange` data computes `!checked` from the prop, which is wrong without it). Keep
      `indeterminate` controlled and clear it from the DOM when it goes back to `undefined`.
- [x] `checkbox` — remove the Enter/Space `handleKeyDown` that fakes a `ChangeEvent`; wire or
      remove `readOnly` (destructured, never applied). (`oldEventParameterOrder`: removed in #3248.)
      **Done (behavior-fixes):** the handler is removed (Space toggles natively, Enter does not); `readOnly` sets `aria-readonly` and blocks `onChange`.
- [x] `checkbox` — `variant` (`base | toggle | button-group | visual-picker`) as a discriminated
      union (`indeterminate` with `toggle`, and `errorText`/`className`/`required`/`tabIndex`
      on `button-group`/`visual-picker`, compile but are dropped); `requestFocus`/`onRequestFocus` → delete (use `ref`);
      `tabIndex` `string` → `number`; decide
      where `className` lands and whether unknown props spread to the `<input>`.
      **Done (callbacks):** `requestFocus`/`onRequestFocus` are deprecated and warn once; focus through `ref`.
      **Done (typing, #3303):** `variant` is a discriminated union, `tabIndex` is a number and `className` lands on the root of every variant. Still open: whether unknown props spread to the `<input>`.
      **Closed for GA (2026-12-16):** only `aria-*` props reach the `<input>`; other unknown props do not.

- [x] `expandable-section` — `isOpen` is ephemeral, so uncontrolled is fine, but the mode is
      keyed off `onToggleOpen` being present: with a callback and no `isOpen` the section is
      stuck open. Key it off `isOpen !== undefined`, always call `onToggleOpen`, and add a
      `defaultIsOpen`. `onToggleOpen` reports the _current_ `isOpen`, not the
      requested one.
      **Done;** `defaultIsOpen` defaults to `true` as a documented exception (maintainer decision).
- [x] `expandable-section` — decide `title` now (it is the visible heading, so it will collide with the HTML `title` attribute if
      the component ever extends `HTMLAttributes`; consider `labels.title`/`heading`, typed
      `ReactNode`); `isOpen={false}` with `nonCollapsible` hides content forever (illegal
      combination: make it a union).
      **Done (typing, #3303):** `nonCollapsible` rejects `isOpen`/`defaultIsOpen={false}`. Still open: `title` (naming, deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `docked-composer` — decide whether the body stays mounted when closed (it is unmounted,
      which drops any uncontrolled state inside it); `isOpen` is controlled-only today, so
      plan `defaultIsOpen` if it should also work uncontrolled; keep the `events` object but
      add a `data` argument to `onRequestMinimize`/`onRequestExpand`/`onRequestClose`
      (currently `(event)` only); `role="dialog"` on a non-modal bar needs a focus decision,
      and `aria-describedby` points at a body id that does not exist when closed.
      **Done (behavior-fixes):** `role="dialog"` stays (SLDS) with no focus move on mount; minimize/expand moves focus to the button that replaced the clicked one; `aria-describedby` is set only while open.
      **Done (data-models):** the body stays unmounted when closed (documented); `defaultIsOpen` added.
- [x] `dynamic-icon` — `variant` + `scorePolarity`/`strengthLevel`/`trendDirection` as a
      discriminated union; the `waffle` variant renders a `<button>` with no `type`, no
      `onClick` and no rest props (it submits forms and cannot be wired up), so decide its
      API now (union member with `onClick`, or a separate component); `title` is required but
      doubles as the fallback assistive text; `StrengthLevel` accepts strings and numbers.
      **Partly done:** the waffle `<button>` has `type="button"`.
      **Done (typing, #3303):** `variant` is a discriminated union, waffle takes `onClick`, `title` is optional and `strengthLevel` is a number.
- [x] `files` — `Files.crop` is dead: `File` sets `crop: '16-by-9'` through `defaultProps`, so
      `Files` always reads a defined `childProps.crop` and never applies its own (from
      reading; React resolves class `defaultProps` at element creation, confirm in a test).
      Decide whether `crop` defaults live on `Files` or `File`.
      **Done:** `File` no longer sets `crop` through `defaultProps`; `Files` defaults it to
      `4-by-3` and a `File`'s own `crop` wins.
- [x] `files` — `moreActionsDropdown` is `cloneElement`-injected with `MenuDropdown` props
      (`overlay`, `buttonVariant`, `buttonInverse`, `className`, `triggerClassName`) and
      `Files` clones `crop` into children: both are implicit contracts. `File.labels.title`
      is documented as required but optional in the type; `href` defaults to `'#'`.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Done (slots):** the `moreActionsDropdown` and `crop` injections are documented contracts (your props win).
      **Done (typing, #3303):** `labels.title` is required. `href` keeps its `'#'` default so `onClickImage` works without a URL.
- [x] `filter` — `popoverIsOpen` is seeded from `popover.props.isOpen` and never re-synced, then
      overridden by the merged popover props; define one rule (ephemeral: uncontrolled with
      an `isOpen` override and `defaultIsOpen`). `onClick` takes no `(event, data)`.
      **Done (data-models):** one rule through `useControllableState`: `popover.props.isOpen` controls, `defaultIsOpen` starts it.
- [x] `filter` — the default `removeFilter` text is built by interpolating `property` and
      `predicate` (both `ReactNode`), which renders `[object Object]` for non-strings: take a
      full string via `assistiveText.removeFilter` or a callback. `isError` points
      `aria-describedby` at `${id}-error`, which nothing renders. `"Done"` and the
      `predicate = 'New Filter'` default are English outside `labels`.
      **Partly done:** the `${id}-error` element is rendered when the Filter sits in a
      `PanelFilterList` with `errorLabel`.
      **Done (behavior-fixes):** `aria-describedby` is set only when the error element is rendered (via `FilterErrorIdContext` from `PanelFilterList`).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").

- [x] Remove the deprecated `forms/input/inline` (`InlineEdit`, also exported as
      `SLDSInlineEdit`) in 11.0. It already warns and points to a read-only `Input` swapped
      with a base `Input`, or a `Popover` with an icon `Button` trigger. Delete the component,
      `inline-check-props.js`, its stories/examples/tests and snapshots, the `index.js` and
      `index.d.ts` exports, and the `lodash.isfunction` dependency if nothing else uses it.
      Breaking: `refactor(forms)!:` with a `BREAKING CHANGE:` footer and a migration note.
      No prop redesign is planned for it. Done in #3248.
- [x] Remove the deprecated `components/forms/checkbox` alias in 11.0 (it is only reachable by
      deep import and wraps `checkbox` with the old `onChange(value, event, { value })`
      parameter order). Delete `forms/checkbox` and the warning branch in
      `checkbox/check-props.js`, then drop `oldEventParameterOrder` from `checkbox` (see the
      `checkbox` item above). Breaking for deep importers: needs a migration note pointing at
      `components/checkbox` and the `onChange(event, { value })` signature. Done in #3248.
- [x] `icon` — `assistiveText: object | string` union (pick the object);
      `category: string` should be a union.
      **Partly done:** `category` is typed `IconCategory`.
      **Done (removals):** `assistiveText` is object-only; a string warns once and is ignored.
      **Closed for GA (2026-12-16):** the object `assistiveText` and `IconCategory` are done.
- [x] `icon/button-icon` — `size` union lacks `xx-small` while `button`'s `iconSize` accepts it; drop the index signature.
      **Done (typing, #3303):** the index signature is dropped and `xx-small` is added.
- [x] `icon/input-icon` — rendering switches between `Button` and a plain icon on whether
      `onClick` is passed (callback-presence mode switch): make it an explicit prop or split
      the component; `iconPosition` vs `ButtonIcon`'s `position`; drop the index signature.
      **Done (typing, #3303):** one component, typed as a clickable or decorative union keyed on `onClick`; a clickable icon needs `assistiveText.icon`; the index signature is dropped. `iconPosition` naming is deferred past GA.
- [x] `grid` — `flavor: string` should be a union of the supported flavors;
      `Grid.Column` static-property composition: decide the final API (named exports) now.
      **Done (typing, #3303):** `flavor` is a union and `Column` is a named export (`Grid.Column` stays).
- [x] `icon-settings` — `onRequestIconPath` is a return-value lookup, not a request: rename or
      document the exception before it is frozen.
      **Deferred past GA:** a non-breaking rename (`getIconPath` plus a deprecated alias) can land in a minor.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `illustration` — deprecated (XSS via `path`); `internalIllustration` looks unused; `illustration`/`path`/`name` precedence is
      implicit: either remove in 11.0 or freeze as-is.
      **Done (removals):** removed in 11.0, with its export, constant and story assets.

- [x] `input` — `defaultValue` is a data twin of `value` (`index.tsx:116`); the counter variant
      also mutates and reads the DOM value in uncontrolled mode. Remove `defaultValue` and the
      DOM-reading paths. `combobox` passes `defaultValue` through `InnerInput`, so fix both
      together (see the `combobox` control item).
- [x] `input` — `variant: 'base' | 'counter'` as a discriminated union: `minValue`/`maxValue`/
      `step` and the numeric `onChange` data are counter-only, `type` is silently forced to
      `'number'` for counter, and `inlineEditTrigger` only renders with `isStatic`. Same for
      `label` vs `assistiveText.label` and `fixedTextLeft` vs `fixedTextRight`, which are
      exclusive only in `check-props.js`.
      **Done (typing, #3303):** `variant` is a discriminated union, `label`/`assistiveText.label` and `fixedTextLeft`/`fixedTextRight` are exclusive, and length props are numbers. Still open: `inlineEditTrigger` only renders with `isStatic`.
      **Done in rc.3:** `inlineEditTrigger` is accepted only with `isStatic`.
- [x] `input` — remove the sunset API from the contract: `assistiveText.fieldLevelHelpButton`
      and the dead `check-props.js` checks for
      `iconCategory`/`iconName`/`iconPosition`/`iconAssistiveText`/`onIconClick`.
      **Done (removals):** `assistiveText.fieldLevelHelpButton` is removed and warns once; the dead checks are deleted.
- [x] `input/search` — `onClear`/`onSearch` take `(event)` only,
      move to `(event, data)`; make it a `forwardRef`.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `media-object` — decide `body` prop vs `children` (consistent with the `badge`
      `content` decision).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `menu-dropdown` — `isOpen` is half-controlled: the mode is `typeof isOpenProp ===
'boolean'` (`menu-dropdown.tsx:374`), the internal state and `onOpen`/`onClose` still
      run when controlled, and there is no `defaultIsOpen`. Use `isOpen !== undefined`, add
      `defaultIsOpen`, and add `onRequestOpen`/`onRequestClose` so a parent can veto; give
      `onOpen`/`onClose` `(event, data)`.
- [x] `menu-dropdown` — selection is data and must be controlled: `value` is copied into
      `selectedIndex`/`selectedIndices` state (`:347`, `:412`, `:591`) and multi mode toggles
      locally even when `value` is set. Make `value` the only source (array when multiple) and
      have `onSelect` report the next value.
- [x] `menu-dropdown` — `onSelect` is `(option, { option, optionIndex })`, not `(event, data)`
      (and the custom-content path fires a fake empty option). Option shape: `type`
      (`header | divider | item`) plus a separate `divider: 'top' | 'bottom'` field, optional
      `value` (`string | number` only), `label: string`, `leftIcon.category: string`. Make
      it a discriminated union before consumers lock in the data.
      **Partly done:** `onSelect(event, { option, optionIndex, value })` (#3251) and a
      discriminated option union on `type` (#3252); custom content no longer fires `onSelect`.
      **Closed for GA (2026-12-16):** `onSelect(event, data)` is done.
- [x] `menu-dropdown` — a union tying `multiple` to an array `value`; `options` vs `children` exclusive only at runtime; `tabIndex` is a
      `string`; `width` accepts `'bottom'` (looks like a typo); `length` accepts `null`;
      `assistiveText: Record<string, unknown>`; `iconVariant` includes `'small'` but
      `ButtonTrigger`'s does not; `buttonVariant: 'icon'` + `iconName` allows invalid combos.
      **Done (typing, #3303):** `trigger`, `width`, `length`, `tabIndex`, `iconVariant` and `assistiveText` are tightened, and `buttonVariant="icon"` needs `iconName` or `trigger`. Still open: `multiple` tied to an array `value`, and `options` vs `children`.
      **Done in rc.3:** `multiple` takes an array `value` (and `onSelect` reports one), and the menu needs `options` or `children`.
- [x] `menu-dropdown` — child contracts: a custom trigger is found by
      `displayName === MENU_DROPDOWN_TRIGGER` (`:1000`), the list by `displayName === LIST`
      (`:883`), and every other child is cloned with an injected `onClick` and
      `key: generateId()` (`:893`, new key each render, so it remounts). `ButtonTrigger` finds
      a `Button` child by `displayName` (`button-trigger.tsx:127`). Replace with a `trigger`
      prop and explicit list props. Also decide the ref story (`FC`, no `forwardRef`;
      `requestFocus` is a positional hack) and whether `ListItem`/`ListItemLabel` stay public
      (`index.tsx` exports them), and drop the deprecated `tooltip`, `offset`, `isInline`.
      **Trigger done (theme 3):** a `trigger` prop (element or function) replaces the trigger child, which still works and warns once; `List` and `Button` children are matched by reference and custom content keeps its key. The ref story, `ListItem`/`ListItemLabel` and the deprecated props are still open.
      **Done (removals):** `tooltip`, `offset` and `isInline` are removed and warn once. Still open: the ref story and `ListItem`/`ListItemLabel`.
      **Done (slots):** `ListItem`/`ListItemLabel` stay public. The ref story is left to root-and-refs.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `menu-list` — `components/menu-list/*` are 4-line aliases of `utilities/menu-list`, not
      exported from `index.js` (deep import only). Remove them, or promote the real
      component. It is class-based, `cloneElement`s a tooltip template into items
      (`item.tsx:221`), has index-based `onSelect(index)`, `checkmark?: boolean` (a
      tri-state with `null`), and `selectedIndex`/`selectedIndices` (indexes, not values):
      decide before exposing it.
      **Cut (2026-11-08 scope cut):** removing the aliases changes no exported API.
      **Closed for GA (2026-12-16):** keep the aliases. They are reachable only through `./components/*` and change no exported API.
- [x] `modal` — `onRequestClose: () => void` → `(event, data)`; `dismissOnClickOutside` has a derived default (`!disableClose`). (Deprecated `title`/`closeButtonAssistiveText`: removed in #3248.)
      **Partly done:** `onRequestClose` takes `(event, data)` (#3251).
      **Deferred past GA (additive):** `disableCloseOnClickOutside` with `dismissOnClickOutside` deprecated.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] Remove the deprecated `modal/trigger` (`ModalTrigger.open`, also `SLDSModalTrigger`) in
      11.0: it creates a root it can never unmount or close and only wraps `Modal`. Done in #3248.

- [x] `page-header` — props are one flat bag, not a union on `variant`: `details` is
      record-home only, `nameSwitcherDropdown`/`trail` object-home only, `label`/`info` only
      some variants; `base` ignores `onRenderActions`, `trail`, `label`, `details`. Make it a
      discriminated union before callers depend on the ignored props.
      **Done (typing, #3303):** a discriminated union on `variant`.
- [x] `page-header` — `onRenderActions`/`onRenderControls` must return `PageHeaderControl`
      elements, found by `displayName === PAGE_HEADER_CONTROL` (`private/controls.tsx:69`);
      anything else is silently dropped. Replace with `actions`/`controls` slots (or arrays)
      and drop the `on*` names, which are not callbacks. `icon` is `cloneElement`-injected
      with a class in `base`, `object-home` and `record-home`.
      **Partly done:** `actions`/`controls` slot props, with
      `onRenderActions`/`onRenderControls` deprecated.
      **Kept (removals):** `onRenderActions`/`onRenderControls` were the recommended API in 0.10.x, so they stay deprecated (and still work) through v11. Still open: `PageHeaderControl` matching by `displayName` and the `icon` class injection.
      **Done (slots):** the `icon` class merge is the documented contract.
      **Closed for GA (2026-12-16):** the slots and the `icon` class merge are the documented contract.
- [x] `page-header` — `details` items: `flavor` is a raw SLDS size string, no `id`/`key`
      (index keys); remove the
      unreachable legacy props (`iconCategory`, `iconName`, `contentRight`, `navRight`, …)
      and branches. Hardcoded `h1` title (add a heading-level prop) and `title` of `0` drops.
      **Done (behavior-fixes):** a `title` of `0` renders.
      **Done (removals):** the legacy `icon*`/`contentRight`/`navRight` branches, passthrough and checks are deleted.
      **Done (typing, #3303):** `details` `flavor` is an `n-of-m` width and items take an `id` key. Still open: the heading level (deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `panel` — `PanelFilterGroup` `variant?: 'panel'` is a one-value variant that changes
      structure (built-in header/footer vs `header`/`footer` slots): make it a union or
      two components; flat `addFilterLabel`/`cancelLabel`/
      `saveLabel`/`removeAllLabel`/`errorLabel`/`heading` → `labels`; remove
      `assistiveTextCloseFilterPanel` (deprecated twin of `assistiveText.closeButton`);
      `onClickAdd`/`onClickRemoveAll`/`onRequestCancel|Close|Save` → `(event, data)` with one
      naming scheme; drop the `[key: string]: unknown` signature (`...rest` is destructured
      and never spread); English strings live in `defaultProps`.
      **Done (removals):** `assistiveTextCloseFilterPanel` is removed and warns once.
      **Done (typing, #3303):** a union on `variant`, and the index signature is dropped. Still open: flat labels into `labels` (naming, deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `panel` — `PanelFilterList` uses `Children.map` and `cloneElement(child, { isError })`,
      wraps each child in `<li>`, and generates an error `<p>` not tied to the child by
      `aria-describedby`: replace with an item component taking `errorLabel`. `list-heading`:
      `heading`/`lockedHeading` → `labels`; hardcoded `locked` assistive text.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** the error comes from the child's `errorLabel` and is rendered as
      `${id}-error`, so `aria-describedby` points at it.
      **Done (slots):** `Filter` children and their `errorLabel` wiring stay; the `labels` rename is left to labels-naming.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `popover` — `isOpen` mode is correctly keyed off `!== undefined`, but `handleOpen`/
      `handleClose` still write the internal copy when controlled (`popover.tsx:320`, `:343`),
      there is no `defaultIsOpen`, and no `onRequestOpen` (`onOpen` fires from the Dialog
      mount, so a controlled consumer cannot request opening). Decide `onOpen`/`onClose`/
      `onRequestClose` as `(event, data)` together (the event is `undefined` for hover closes).
- [x] `popover` — trigger contract: the first child is `cloneElement`ed with `id`, `onClick`,
      `onFocus`, `onMouseDown`, `onMouseEnter`, `onMouseLeave`, `tabIndex`, `aria-haspopup`
      (`:740-764`; `tabIndex: child.tabIndex || 0` cannot express `-1`), other children become
      body siblings, and `check-props.js` validates it by `displayName` list. Add a `trigger`
      prop (or render-prop) now, since it changes the meaning of `children`.
      **Decision (theme 3):** no `trigger` prop. `children` is the element the popover attaches to,
      which need not be a button (a walkthrough step can point at a toolbar). `openOn="none"`
      leaves such an anchor untouched; the parent drives `isOpen`. Still open: merge rather
      than overwrite a trigger's own handlers, and `tabIndex: child.tabIndex || 0` cannot
      express `-1`.
      **Done (behavior-fixes):** the trigger's own `onFocus`/`onMouseDown`/`onMouseEnter`/`onMouseLeave` are merged with `merge-props` instead of overwritten, and `tabIndex: child.tabIndex ?? 0` keeps `-1`.
      **Closed for GA (2026-12-16):** the trigger contract is done; merging the trigger handlers is additive (see P2, "Additive hardening").
- [x] `popover` — naming: `ariaLabelledby` → `aria-labelledby`/`labels`;
      `overlay: boolean | function` (the function receives a shared DOM element); remove
      deprecated `footerClassName`, `closeButtonAssistiveText`, `offset`; `heading` vs
      `ariaLabelledby` as a union; `icon` only for the `feature` variant (union).
      **Done (removals):** `closeButtonAssistiveText` and `offset` are removed and warn once. `footerClassName` was not deprecated in 0.10.x, so it stays deprecated (and still works) through v11.
      **Done (typing, #3303):** `icon` is feature-only, `heading` and `ariaLabelledby` are exclusive, and the `overlay` callback is typed. Still open: the `ariaLabelledby` rename (naming, deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `popover` — `onRequestTargetElement` is a getter like Tooltip's: rename it `getTargetElement`
      (old name deprecated, still works) to match Tooltip (found in the callbacks theme). The
      internal `utilities/dialog` prop keeps its name. **Deferred past GA** (non-breaking rename).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `popover/edit-dialog` — class component with an index signature cast to `PopoverProps`;
      `handleOpen` → `onClick`/`onRequestOpen`; a consumer
      `onClose`/`onOpen` silently replaces EditDialog's own handlers (spread last); stale
      `popover` doc and an unused internal `isOpen`.
      **Done (behavior-fixes):** a consumer `onOpen`/`onClose`/`onRequestClose` runs after EditDialog's own handler instead of replacing it.
      **Deferred past GA (additive):** deprecating `handleOpen` for `onRequestOpen`. Still open: the index signature cast, the stale `popover` doc and the unused `isOpen`.
      **Done (typing, #3303):** the index signature is dropped; it takes the base Popover props.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").

- [x] `progress-indicator` — step status is three parallel `ProgressStep[]` arrays
      (`completedSteps`/`disabledSteps`/`errorSteps`) matched by `id` then by
      `JSON.stringify` of the whole step (`findStep`, `index.tsx:126`); a step can be both
      error and completed (error silently wins). Move to one `status` per step (or one status
      map) before `StepEventData` (`isCompleted`/`isDisabled`/`isError`/`isSelected`) freezes.
      `selectedStep` is a required step object with the same matching and a silent fall back
      to index 0: use an id or index. `steps: invalid` silently falls back to `defaultSteps`.
      **Done (data-models):** one `status` per step and `selectedStep` by id; the three arrays and an id-less `selectedStep` object are deprecated and warn.
- [x] `progress-indicator` — `orientation` and `variant` are independent, but
      `variant="setup-assistant"` forces vertical; make it a union. `onRenderSetupAssistantAction`
      (a `ReactNode`, not a render function) and `setupAssistantEstimatedTime` exist only on the
      private vertical step type, so TypeScript users cannot pass them. Step `assistiveText` is
      a plain string; `tooltipIsOpenSteps` ("for development") and `tooltipPosition` are flat.
      `step.id || index` treats an id of `0` as missing (bug: changes DOM ids when fixed).
      **Partly done:** `setupAssistantAction` and `setupAssistantEstimatedTime` are on the
      public `ProgressStep` type; `onRenderSetupAssistantAction` is deprecated.
      **Done (behavior-fixes):** `step.id ?? index`, so an id of `0` is used in DOM ids.
      **Done (typing, #3303):** a union on `type` and `variant`; `setup-assistant` is vertical only. Still open: step `assistiveText` and the flat tooltip props (naming, deferred past GA).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `progress-bar` — `color: 'success'` and `radius: 'circular'` are one-value unions: decide
      a wider `variant` before GA. `className` lands on the inner
      `role="progressbar"` div while `id`/`style` go on the root: move `className` to the root
      (rendered-output change) and add `className*` for the bar.
      **Decided (typing, #3303):** no type change; `color`, `radius` and the `className` placement stay as they are in 11.0.
- [x] `progress-ring` — `THEME_OPTIONS` is a second public surface next to the `theme`
      strings; `icon` is only honored with
      `hasIcon` (implicit coupling: drop `hasIcon` or make a union); hardcoded English icon
      titles ("Warning", "Expired", "Complete") need `assistiveText` keys.
      **Done (typing, #3303):** `icon` only with `hasIcon`.
      **Done in rc.3:** `THEME_OPTIONS` is removed. `assistiveText` for the icon titles is additive (see P2, "Additive hardening").
- [x] `radio` — `defaultChecked` is a data twin of `checked` (`radio/index.tsx:60`); make
      `checked` + `onChange` required and drop it. `onChange` data is `{ checked: !checked }`,
      which reports `true` every time when uncontrolled. Remove the deprecated `label`.
      **Control model done (theme 2).**
      **Done (removals):** `label` is removed and warns once.
- [x] `radio` — `variant` (`base | button-group | swatch | visual-picker`) as a discriminated
      union: `coverable`, `vertical`, `size`, `onRenderVisualPicker*` and swatch `style` are
      visual-picker/swatch only; `description` is declared and never rendered; `size` has no
      default so `slds-visual-picker_undefined` is emitted; `button-group`/`swatch` depend on
      a parent group. `tabIndex: string` is `parseInt`ed (→ `number`); `refs: { input }` and
      `requestFocus`/`onRequestFocus` are a non-native ref/focus API (decide `forwardRef` to the
      input). (`onRender*` props named like callbacks: done, now `visualPickerFigure*` slots.)
      **Partly done:** `onRenderVisualPicker*` are `visualPickerFigure*` slots, with the old
      names deprecated.
      **Done (callbacks):** `requestFocus`/`onRequestFocus` are deprecated and warn once; focus through `refs.input`. Still open: `forwardRef` to the input.
      **Done (typing, #3303):** a union on `variant`, `size` defaults to `medium`, `description` is removed and `tabIndex` is a number. Still open: `forwardRef` to the input.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `radio-group` (seen from `radio`) — `RadioGroup` injects `name`, `onChange`,
      `aria-describedby`, `disabled` with `Children.map` + `cloneElement`
      (`radio-group/index.tsx:98`): the `Radio` props are part of that contract; decide the
      group's data model (a `value` + `options`/context) before freezing `Radio`. Reviewed
      with the next batch.
      **Done:** required group `value: string | null` with
      `onChange(event, { value, checked })`; children are typed
      `ChildrenOf<RadioGroupItemProps>` and the injected props are allowed by the child-contract
      rule.

- [x] `radio-group` / `radio-button-group` — no group-level selection model: selection lives on
      each child `Radio` (`checked`/`defaultChecked`) and the group `onChange` payload is
      `{ checked }`, so consumers read `event.target.value`. Recommended: required `value` +
      `options: { value, label, disabled? }[]` (or a context that `Radio` reads) +
      `onChange(event, { value })`. `RadioGroup` `cloneElement`s `name`, `onChange`,
      `aria-describedby`, `disabled` into its children (`radio-group/index.tsx:98`),
      overwriting the child's own handlers and breaking for fragments/wrapped children.
      **Control model done (theme 2).** Required group `value: string | null` with `onChange(event, { value, checked })` and `RadioGroupItemProps` children; the children contract was kept instead of an `options` prop.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
- [x] `scoped-notification` — `icon` is a `ReactElement` that gets `cloneElement`ed to merge
      `assistiveText` (`:71`): render an icon node, or take `iconName`/`iconCategory` and
      build it; the deprecated `iconName` is still live (`:83`), remove or keep; `theme:
'dark' | 'light'` has an implicit third state (no default).
      **Done (slots):** the `assistiveText` merge onto the `icon` element is the documented contract.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** `iconName` is kept but deprecated with a warning; `icon` is typed
      `ReactElement<IconProps>`.
      **Done (removals):** `iconName` is removed and warns once.
      **Closed for GA (2026-12-16):** the `icon` merge is the documented contract.
- [x] `setup-assistant` — steps are found by `displayName === SETUP_ASSISTANT_STEP` (other
      children are silently dropped) and `cloneElement`ed with `index`, `onToggleIsOpen`,
      `stepNumber` (`index.tsx:61-73`); `onRenderFigure` is checked by `displayName === ICON`
      and cloned with `size: 'small'` (`step.tsx:210`). Replace with context or a `steps` array;
      remove the injected props from the public `Step` type; `onRenderAction`/`onRenderContent`/
      `onRenderFigure` are nodes, not callbacks (→ `action`/`content`/`figure`).
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Done:** steps and the figure icon are matched by reference (`isElementOfType`); injected
      props are internal (`StepInjectedProps`); `action`/`content`/`figure` slots replace the
      `onRender*` props.
- [x] `setup-assistant` — step `isOpen` mode is keyed off callback presence: `toggleIsOpen`
      calls `onToggleIsOpen` if provided, else sets state, while `getIsOpen` uses
      `isOpen !== undefined` (`step.tsx:133-148`), so `onToggleIsOpen` without `isOpen` never
      toggles. `isOpen` is ephemeral: choose by `isOpen !== undefined`, add `defaultIsOpen`.
      `data.isOpen` reports the current rather than the requested state, and `data.step`
      (the props object) differs from the parent's `step: ReactElement`.
- [x] `simple-data-table` — columns are children matched by `displayName ===
SimpleDataTableColumn.displayName` (cells and `RowActions` likewise), the row actions are
      `cloneElement`ed, and keyboard nav sizes itself with `React.Children.count`
      (`index.tsx:146-198`, `:600`). Replace with a `columns` array prop, a named `rowActions`
      prop and a cell renderer. This is the largest remaining break in the component.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Done:** columns, cells and `RowActions` are matched by reference (`isElementOfType`);
      keyboard navigation no longer uses `React.Children.count`.
- [x] `simple-data-table` — selection is data: `selection` and `disabledSelection` are optional
      with `[]` defaults and compared by reference (`item` identity); make `selection` +
      one `onChange(event, { selection })` required and key by `id`. Two callbacks fire
      today (deprecated `onChange(selection, event)` and `onRowChange`); settle the name before
      the deprecated one goes. `selectRows: boolean | 'checkbox' | 'radio'` →
      `selectionMode: 'none' | 'checkbox' | 'radio'`.
      **Control model done (theme 2).** `selection` is required when `selectRows` is set (a union type) and matched by `id`; `onRowChange(event, { selection })` is the name. Still open: `selectRows` → `selectionMode`.
      **Done (removals):** `onChange(selection, event)` is removed and warns once.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `simple-data-table` — sort state is split across columns (`isSorted`, `sortDirection`,
      `isDefaultSortDescending`) so two columns can both be sorted, and `header-cell` keeps an
      internal `sortDirection` copy that drifts from the prop. Use a table-level
      `sort={{ property, direction }}` + `onSort(event, data)` (today `onSort(data, event)`).
      **Partly done:** `header-cell` derives the sort direction from props instead of keeping
      its own copy.
      **Done (callbacks):** `onSort(event, { property, sortDirection })`.
      **Deferred past GA (additive):** table-level `sort` with column `isSorted`/`sortDirection` deprecated.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `simple-data-table` — callbacks and types: `onLoadMore()` has no event; the
      `onToggleFixedHeaderListeners` and `onFixedHeaderResize` escape hatches (a fake `{}`
      event) exist because of a `window` resize listener; `onAction(item, selection)` →
      `(event, data)`; `className` lands on `<table>` but `fixedHeader` wraps it in two divs;
      `[key: string]: unknown` on items, columns and `assistiveText`; `type: 'header-row'` is
      magic and collapses to `string`; `options: unknown[]`, `dropdown: ReactNode` on row
      actions; `SimpleDataTableRowActionsProps` and the column props are defined twice
      (`types.ts` vs `column.tsx`/`row-actions.tsx`); remove the deprecated
      `assistiveTextFor*` props; `fixedLayout` still adds the vestigial `slds-table_resizable-cols`
      class (kept: SLDS uses it for header padding) and `role="grid"` after resizing was removed.
      **Done (behavior-fixes):** `role="grid"`/`gridcell` need `fixedLayout` and `keyboardNavigation`; fixed headers use a `ResizeObserver` on the scroller and table, and `onToggleFixedHeaderListeners`/`onFixedHeaderResize` are deprecated (still called).
      **Done (callbacks):** `onAction(event, { item, option })` (`SimpleDataTableRowActionData`) and `onLoadMore(event, { trigger })` (`SimpleDataTableLoadMoreData`; `event` is `undefined` for `'update'` and `ResizeObserver` resizes).
      **Done (removals):** the table and column `assistiveTextFor*` props are removed and warn once.
      **Done (typing, #3303):** index signatures are dropped, item `type` is `'header-row'` or unset, row action options use the MenuDropdown option type, and the row and head share `types.ts`.
      **Closed for GA (2026-12-16):** `className` stays on the `<table>`; the callback shapes are done.

- [x] `slider` — `value` + `defaultValue` twin (`index.tsx:34-35,119,169-171`) and
      `displayValue = value ?? defaultValue ?? 0` goes stale when uncontrolled. Require `value` +
      `onChange(event, { value })`, drop `defaultValue`. Also:
      `errorText` → `labels.error` + `hasError`; `label` duplicates `assistiveText.label`; `onInput` duplicates `onChange`.
      **Control model done (theme 2).**
      **Kept (removals):** `onInput` was not deprecated in 0.10.x, so it stays until it has had a deprecation release.
      **Closed for GA (2026-12-16):** the control model is done; nothing breaking is left.
- [x] `spinner` — `assistiveText: object | string` (string form deprecated; `check-props` is
      **Done:** `assistiveText` is object-only (#3248).
- [x] `spinner` — `isInline`/`isInput`
      look mutually exclusive → a single `placement` union.
      **Done (typing, #3303):** `placement: 'container' | 'inline' | 'input'`; `isInline`/`isInput` are deprecated.
- [x] `textarea` — `value` + `defaultValue` passthrough → required `value` + `onChange`;
      `onChange(event)` has no `data` arg; `maxLength: string` parsed to a number → `number`;
      `assistiveText` object|string and `label` duplicate each other; `errorText` → `labels.error` + `hasError`; hand-typed aria props (`aria-autocomplete: string`, `aria-haspopup: boolean`)
      → extend `TextareaHTMLAttributes`; `onSubmit` on a textarea never fires; `children` render
      after the control.
      **Control model done (theme 2); `maxLength` is a number (#3252).** Still open: the aria prop types, `onSubmit` and `children`.
      **Kept (removals):** `onSubmit` was not deprecated in 0.10.x, so it stays until it has had a deprecation release. Still open: the aria prop types and `children`.
      **Done (slots):** `children` are documented as rendering after the control; removing them is left to typing.
      **Done (typing, #3303):** the aria props come from `TextareaHTMLAttributes`.
      **Closed for GA (2026-12-16):** the aria types and `children` are done; `onSubmit` is only the native attribute and stays.
- [x] `toast` — `onRequestClose: () => void` has no event/data (timer path has no event; `alert`
      declares `(event: MouseEvent) => void`) → `(event | null, { trigger: 'timeout' | 'close-button' })`.
      Auto-dismiss: the timer effect depends on `handleClose`, which depends on `onRequestClose`,
      so an inline callback re-arms the timer on every parent render and may never dismiss;
      cleanup also returns focus (re-arm fixed in #3251). Decide `duration` 0 semantics and rename (`autoCloseDelay`?).
      `icon` is `cloneElement`ed (`index.tsx:144`, same pattern in `alert`) → decide both
      together. `variant` is required in the type but defaulted to `'info'`. `assistiveText.closeButton`
      is `ReactNode` cast to string. `labels.headingLink` + top-level `onClickHeadingLink` split.
      Close button is always rendered: add `dismissible` to toast to match `alert`
      (before GA).
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:**
      `onRequestClose(event | undefined, { trigger: 'timeout' | 'close-button' })` and the timer
      no longer re-arms on an inline callback (#3251).
      **Done (callbacks):** `onClickHeadingLink` keeps a single `(event)` argument (a plain click, no `data`), typed `MouseEvent<HTMLAnchorElement>`; alert's follows the same rule. Still open: the `labels.headingLink` split.
      **Done (slots):** `icon` merge kept as the documented contract, decided with `alert`.
      **Done (typing, #3303):** `variant` is optional, and the close button renders only with `dismissible`. Still open: `labels.headingLink` and `duration`.
      **Done in rc.3:** `assistiveText.closeButton` is a `string`. `labels.headingLink` and `duration` are additive (see P2, "Additive hardening").
- [x] `tooltip` — `isOpen` mode is keyed correctly (`isOpenProp === undefined`) but there is no
      `defaultIsOpen`, `onRequestOpen`/`onRequestClose` or `events`. `isOpen={false}` is documented
      as "disables interaction", which conflicts with the controlled-false rule (combobox
      `private/menu.tsx:411` relies on it) → add `isDisabled`. (Dead/legacy `openByDefault`,
      `isInline`, `target` and the `info`/`error` variants: removed in #3248.) `learnMore` content only renders when `onClickTrigger` is set. The trigger is passed as
      `children` and `cloneElement`ed through `Children.map` (`index.tsx:441`), overwriting the
      child's handlers/`aria-describedby`, forcing `key`, with no ref → `trigger` render prop or
      `asChild`-style slot. `triggerClassName`/
      `triggerStyle`/`dialogClassName` → `className*`; `id` is the popover id; `onRequestTargetElement`
      is a getter; `position` mixes in the portal strategy. Consumers to migrate together:
      combobox menu (cloneElement of a user Tooltip), `FieldLevelHelpTooltip` (reads `.props` from a
      Tooltip element), progress-indicator step, button.
      **Trigger done (theme 3):** a `trigger` prop (element or function) replaces the trigger child, which still works and warns once.
      **Control model done (theme 2).** `defaultIsOpen`, `onRequestOpen` and `onRequestClose` are added. Still open: `isDisabled`, the dead props and the trigger contract.
      **Deferred past GA:** renaming `onRequestTargetElement` to `getTargetElement` (non-breaking with an alias).
      **Done (slots):** `FieldLevelHelpTooltip` and the combobox menu keep their typed Tooltip-element contracts; `isDisabled` is left to root-and-refs/typing.
      **Done (data-models):** `isDisabled` added. The `learnMore` text still needs `onClickTrigger`.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `tree` — selection and expansion live on mutated node objects: `TreeNode.expanded`/
      `selected`/`loading` (`types.ts:15-23`), `handleSelect` writes `node.selected = false` on the
      consumer's data (`tree.tsx:184-190`), and the tree keeps its own selection/focus copy seeded
      once from `node.selected`. Recommended: required `selectedId` + `onSelect`, `expandedIds`
      (+ optional `defaultExpandedIds`), and immutable nodes.
      **Control model done (theme 2).** `selectedIds` (an array, because the tree supports multi-select) and `expandedIds`/`defaultExpandedIds`; nodes are never mutated, and `node.selected`/`node.expanded` are read-only deprecated fallbacks. Still open: the node field renames.
      **Closed for GA (2026-12-16):** the control model is done; the node field renames are additive (see P2, "Additive hardening").
- [x] `tree` — leaf items are keyed with `key={generateId()}` (`private/branch.tsx:128`), a new key on
      every render, so every leaf remounts whenever the tree renders. Key by `node.id`.
      **Done (behavior-fixes).**
- [x] `tree` callbacks — `onClick` is really selection and also fires from Enter/arrows/focus
      with `{ node, select, treeIndex }` (`select` derives from the mutated field; `treeIndex` is a
      positional string) → `onSelect(event, { node, isSelected })`. `onExpandClick` also fires for
      keyboard and, with `select: true`, for "focus parent" on Left-arrow → split into
      `onRequestToggle(event, { node, isExpanded })` and focus handling. `onScroll` data
      `{ percentage }` is NaN/Infinity when unscrollable and reads `event.target` → 0-1 ratio from
      `currentTarget`.
      **Done:** `onSelect(event, { node, isSelected, selectedIds })`,
      `onRequestToggle(event, { node, isExpanded, expandedIds })`, and `onScroll` reports a
      `0`–`1` `ratio` from `currentTarget` (`0` when unscrollable).
- [x] `tree` shape — `getNodes` makes a second source of truth next to `nodes` (`tree.tsx:70-71`,
      used only below the first level) → drop or apply uniformly; `type: 'branch' | 'item' | string`
      collapses to `string` and `nodes` is allowed on any node → discriminated union
      `{ type: 'branch'; nodes } | { type: 'item' }`; `assistiveText` is typed `{ label }` but also
      accepts a string, `label` is really the heading, `heading`/`assistiveText` are an XOR enforced
      only at runtime → `labels.heading` + `assistiveText.heading` union; hard-coded `<h4>`; `id` is
      required (generate one; derived ids are markup contracts); internal `FlattenedNode` is exported.
      **Done (typing, #3303):** `labels.heading` and `assistiveText.heading` are a union, and `FlattenedNode` is not exported. Still open: `getNodes`, the heading level and `id`.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `trial-bar` — `onRenderActions: () => ReactNode` → `renderActions` or `actions` slot;
      `labels.timeLeft`/`timeLeftUnit`/`timeLeftUnitAfter` are concatenated with the English
      default "left in trial" → one formatter or a single `labels.timeLeft` node;
      `TrialBarDropdownProps extends MenuDropdownProps` yet forces `inverse` after the spread
      (consumer's ignored) → `Omit`; `TrialBarButton` overrides `style`/`className` after the spread
      (drops the consumer's); ~~inherits menu-dropdown's trigger-child pattern~~ (now passes `trigger`, and consumer children reach the menu).
      **Done (typing, #3303):** `TrialBarDropdown` omits `inverse`, and `TrialBarButton` merges the consumer `className`/`style`.
- [x] `vertical-navigation` — `selectedId` is optional and defaults to the first item
      (`index.tsx:55,73`) and `onSelect` is optional → require both (allow `null`);
      `NavigationItem` has an index signature (`:20`) with undeclared `icon`/`notificationBadge` →
      declare them; `item.tsx:73,92` `cloneElement`s className into `icon`/`notificationBadge` and
      reads `icon.props.size` → accept a name/props or render-prop; items without `url` render
      `href="#"` → button; `aria-current={true}` (`item.tsx:66`) should be `"page"` (fixed);
      `<nav>` has no `aria-label` → `assistiveText.label`; `displayName`; `lodash.isfunction`.
      **Control model done (theme 2); `NavigationItem` index signature dropped and `icon`/`notificationBadge` declared (#3252).** Still open: the `icon`/`notificationBadge` contract, `href="#"` items, the `<nav>` label, `displayName` and `lodash.isfunction`.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract already met: `icon`/`notificationBadge` are typed and only get `className` joined.
      **Done (behavior-fixes):** items without `url` render a `<button type="button">` with `slds-button_reset slds-nav-vertical__action`; `url` is optional.
      **Done (removals):** `lodash.isfunction` is replaced by optional chaining; `displayName` stays (the codebase overview requires it).
      **Done (slots):** the `icon`/`notificationBadge` className merge is the documented contract.
      **Closed for GA (2026-12-16):** the breaking parts are done; the `<nav>` label is additive (see P2, "Additive hardening").

- [x] `split-view` — `isOpen` is hybrid (mode by `typeof === 'boolean'`, uncontrolled start
      hard-coded `true`, no `defaultIsOpen`) → `value !== undefined` detection + `defaultIsOpen`.
      `events.onOpen`/`onClose` take only `(event)` → single `onToggle(event, { isOpen })`.
      `assistiveText.toggleButtonOpen` is the text shown while open ("Close split view") and
      `toggleButtonClose` the text shown while closed — inverted names; rename (`closeToggle`/
      `openToggle`) before GA. Closed state unmounts `master` (`index.tsx:124`), losing listbox
      focus/state — decide whether that is the contract. `master`/`detail` typed
      `ReactElement | ReactElement[]` → `ReactNode`.
      **Control model done (theme 2).** Still open: whether the closed state unmounting `master` is the contract.
      **Deferred past GA (additive):** an explicit `isSortable` and documenting that `master` unmounts when closed.
      **Closed for GA (2026-12-16):** the control model is done; `isSortable` and the `master` unmount note are additive (see P2, "Additive hardening").
- [x] `split-view` listbox — `selection` matches by object identity (`includes(item)`, also
      `unread`) and is optional with an internal `currentSelectedItem` copy feeding range/select-all
      logic → required `selection` of ids (`item.id`) + required `onSelect` (selection drives the detail pane, so it is controlled); `events.onSelect` is
      required in the type while `events` is optional. `sortDirection: 'up' | 'down'` →
      `'ascending' | 'descending'`, and the sort button appears only when `events.onSort` exists
      (mode by callback presence) → explicit `isSortable`. `SplitViewListboxItem` has an index
      signature; `listItem` is wrapped once by an HOC created in the constructor (later changes
      ignored) and receives internal props. `SplitViewHeaderProps` has an index signature and loses
      PageHeader types → `Omit<PageHeaderProps, …>`; narrow the wide `className` types.
      **Control model done (theme 2); index signatures dropped (#3252).** Still open: `sortDirection` values.
      **Done (typing, #3303):** nothing. The `sortDirection` values were on root-and-refs (#3301, closed), so they stay `'up' | 'down'` in 11.0.
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
- [x] `tabs` — selection is half-controlled: `selectedIndex` + `defaultSelectedIndex`, mode chosen
      by `Number.isInteger` (`index.tsx:115`), internal state written even when controlled, and the
      `index !== internalSelectedIndex` guard compares the stale copy, so controlled `onSelect` can
      fire or be skipped wrongly. Index is identity (ids derive from it; reorder/removal changes
      selection) → `value`/`id` on `TabsPanel`, required `value` + `onSelect`, no `defaultSelectedIndex`
      (selection drives other UI, so it is controlled — maintainer decision).
- [x] `tabs` callbacks — `onSelect(selectedIndex, lastIndex) => boolean | void` is positional and
      can veto by `return false` → `onSelect(event, { selectedValue, previousValue })`; drop the
      veto or replace with a `onRequestSelect` pre-state callback. Tabs has no `events` object:
      choose top-level `onSelect`.
      **Done:** `onSelect(event, { value, previousValue, selectedIndex, previousIndex })`; the
      `return false` veto is gone (#3251).
- [x] `tabs` children — `Tabs` reads `label`/`disabled`/`hasError`/`assistiveText` off
      `Children.toArray` results (`index.tsx:111,243-246`) so wrapped panels and fragments lose
      props; `private/tab-panel.tsx:76` reaches into `children.props.children`. `TabsPanelProps`
      lacks `disabled` (typed only on the internal `TabChildProps`) — added; `label` is
      `string | ReactElement` on the panel but `ReactNode` internally; decide a `tabs` data array or
      context registration. `assistiveText.withErrorIcon` → final key name (`errorIcon`). (`tabs/pane.ts`
      alias: removed in #3248.)
      `className` is `string | string[] | Record` cast `as string`; no `forwardRef` (target root
      `div`).
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** `disabled` is on `TabsPanelProps`; `tabs/pane.ts` is removed (#3248).
      **Decided (data-models):** library-component children keep the contract; no code change.
      **Closed for GA (2026-12-16):** decided: library-component children keep the contract.

- [x] `visual-picker` — children contract: `VisualPicker` `cloneElement`s `index`, `coverable`,
      `variant: 'visual-picker'`, `name`, `size`, `vertical` into each `Checkbox`/`Radio` (recursing
      through fragments), so wrapped options silently lose them and a consumer's own `name`/
      `variant` is overwritten. It owns no selection: each option keeps its own `checked`/
      `onChange` (data stays controlled there; the picker must not add any). Recommended: context
      read by `Checkbox`/`Radio` (or an `options` array with `value` + `onChange(event, { value })`).
      Also: `links` boolean switches to a different component (a bare `div` with no
      fieldset/legend/className/id) → drop it and use `VisualPickerLink` inside a distinct
      container or a `type` union; `label` →
      `labels.label` (legend is rendered empty when absent → `assistiveText.label`); `vertical` is
      coerced `!!vertical`; `className` goes on the `fieldset` but cast `as string`; no `forwardRef`.
      The `VisualPickerChildProps` interface is exported but is an injection contract, not an API.
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** children are typed; a consumer's `name`/`variant` win over the injected
      values; fragments are recursed into; `VisualPickerOptionProps` is no longer exported.
      **Decided (data-models):** library-component children keep the contract; no code change.
      **Done (typing, #3303):** a union on `links`, `vertical` is not coerced and `className` needs no cast.
      **Closed for GA (2026-12-16):** decided: library-component children keep the contract.
- [x] `visual-picker` link — `VisualPickerLink` is a class with `displayName`; `title`/`description`
      are strings only (→ `ReactNode`); `href` optional renders an anchor with no href; `className`
      type is `unknown[] | Record<string, unknown> | string`; unused `id`/rest pass-through
      (`onClick`, `target`, `rel` are not accepted, so SPA routing is impossible) → extend
      `AnchorHTMLAttributes`; `<h2>` hard-coded (heading level should be configurable).
      **Done (behavior-fixes):** `href` is required in the type and warns once at runtime when missing.
      **Done in rc.3:** `VisualPickerLink` is a function component and its `ref` gets the `<a>`. A heading-level prop is additive (see P2, "Additive hardening").
- [x] `welcome-mat` — the component is always a modal; `onRequestClose: () => void` has no `(event, data)` (modal passes none) → align with
      the modal decision; `onRenderInfoActions` → `renderInfoActions`/slot; `doNotShowAgainCheckbox`
      and `infoBadge` are ReactNode slots with `infoBadge` `cloneElement`ed to inject `isComplete`
      → pass `isComplete` explicitly from the parent; progress is derived by `cloneElement`/
      counting `children` for `isComplete` (wrapped tiles and fragments miscount, and
      `Children.count` counts non-elements) and `variant` is cloned into each tile → context or a
      `steps` data array; `variant: 'splash'` vs `'info-only'` render the same actions branch while
      `slds-welcome-mat_splash` is keyed off "no children" instead of `variant` → define the
      variant matrix as a discriminated union (`steps`/`trailhead-connected` take tiles and
      progress; `info-only`/`splash` take actions); `labels.unitsCompletedAfter` splits a sentence (render `x/y` + label as one
      formatter); `labels.title`/`description` are strings (→ `ReactNode`).
      **Re-scoped by the child-contract rule:** children here are library components, so the `cloneElement`/child-props contract is allowed. Keep the other findings. Child contract done (theme 3): children are typed, injected props are internal, and no child is matched by `displayName`.
      **Partly done:** `onRequestClose(event, data)` is forwarded from Modal (#3251);
      `infoActions` replaces `onRenderInfoActions`; the variants are a discriminated union
      (#3252).
      **Done (slots):** the `infoBadge` `isComplete` merge and tile `variant` injection are the documented, typed contract.
      **Decided (data-models):** no data-model change.
      **Closed for GA (2026-12-16):** the breaking parts are done; nothing is left.
- [x] `welcome-mat` tile/info-badge — both are classes with `displayName` and `generateId()`;
      `Tile` `title`/`description` strings, `href` only (no `onClick`/`target`; the info-only
      variant renders a non-link) and `variant` is a duplicate prop injected by the parent
      (consumers can set it, then it is overwritten) → remove from the public type; `Tile` default
      `assistiveText` replaces the merged object shape; `InfoBadge` `image: string` renders an
      `<img alt="">` with fixed 50×50 (→ `imageSrc`/`ReactNode`, alt text), shows the check icon
      even when `isComplete` is false, and `onCompleteRenderActions` → `renderCompleteActions`;
      `className` on `InfoBadge` replaces the root class entirely.
      **Partly done:** the tile's `variant` is an internal injected prop
      (`WelcomeMatTileInjectedProps`); `completeActions` replaces `onCompleteRenderActions`.
      **Done (behavior-fixes):** the check icon renders only when `isComplete`; `assistiveText.image` sets the badge `alt` (default `''`).
      **Closed for GA (2026-12-16):** what is left is additive (see P2, "Additive hardening").
