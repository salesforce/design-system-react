# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). v11 is in alpha and published under the `alpha` npm tag; breaking changes can land in any `11.0.0-alpha.*` release. The section an entry is under gives its level: `Added` and `Deprecated` are minor, `Fixed` is patch, `Removed` is major, and `Changed` is minor unless the entry starts with **BREAKING**. See the [Versioning & Support Policy](docs/codebase-overview.md#versioning--support-policy). The stable 0.10.x line is maintained on the [`0.10.x` branch](https://github.com/salesforce/design-system-react/tree/0.10.x).

## [Unreleased]

### Added

- [Migration guide](docs/migration-v11.md) from 0.10.x to v11: platform changes, the cross-cutting prop patterns with before and after snippets, and a per-component table. Its snippets are type-checked, so the guide fails `npm run typecheck` if it drifts from the types
- Docs for LLM agents, generated from the `.d.ts` files and examples: `dist/llms/llms.txt` (an [llmstxt.org](https://llmstxt.org/) index), `dist/llms/llms-full.txt`, and `dist/llms/components/<name>.md` with each component's import lines, props table (required, allowed values, deprecated props and their replacements) and examples. They ship in the package, so an agent in a consumer repo can read `node_modules/@salesforce/design-system-react/dist/llms/llms.txt`, and are published with Storybook to GitHub Pages
- JSDoc on every public prop in the published `.d.ts`, including `labels` and `assistiveText` members (with their English defaults) and the `(event, data)` shape of callbacks. Types and behavior are unchanged. `npm run check:prop-docs`, part of `test:ci`, keeps it complete
- [Versioning & Support Policy](docs/codebase-overview.md#versioning--support-policy): what a major, minor and patch can change, how long a deprecation lasts, and fix-forward support for 11.x (no long-lived maintenance branches; use `~11.y.0` and the `rc` dist-tag to control upgrades)
- `npm run release-pr -- next --rc` (maintainers): moves `11.0.0-alpha.N` or `-beta.N` to `11.0.0-rc.0`, and `rc.N` to `rc.N+1`
- Docs: [Catch deprecated props with ESLint](docs/lint-deprecated-props.md), with the `@typescript-eslint/no-deprecated` config for consumer repos (also in the README). Deprecated props still compile; the rule turns a use into a lint error that names the replacement
- Types used in public prop signatures are exported by name, so they can be named without a deep import: `TriggerRender`, `ChildrenOf` and `IconCategory` from the root; `TriggerRender` from `components/tooltip` and `components/menu-dropdown`; `IconCategory` from `components/icon`; `ComboboxOptionIcon`, `ComboboxOptionLabelRenderer`, `ComboboxActionOptionFields` and `ComboboxMenuRenderMenuItemData` from `components/combobox`; `CarouselItemProps` from `components/carousel`; `SplitViewListItem` from `components/split-view/listbox`; and `PageHeaderInfoProps`, `PageHeaderTitleProps`, `PageHeaderDetailRowProps` and `PageHeaderDetailBlockProps` from `components/page-header`

- The package root exports every component's prop types and related types as type-only exports (`import { type ButtonProps, type ComboboxProps } from '@salesforce/design-system-react'`). No runtime values are added. `TooltipPosition` comes from `components/tooltip`
- Types for `Settings` (`GlobalSettings`, `SettingsAppElement`), so `Settings.setAppElement()` type-checks with an element or a selector string. `settings` is now TypeScript

### Changed

- Deprecation warnings and `@deprecated` JSDoc name 11.0.0 as the release that removes the prop, not "the next major version". Props deprecated during the 11.0.0 release candidates work only in those releases. The [Versioning & Support Policy](docs/codebase-overview.md#versioning--support-policy) says so, and its minor-release deprecation window starts at 11.0.0
- `components/radio-button-group/radio` re-exports `components/radio-group/radio`, instead of a copy of the same code. Both paths import the same group `Radio`, so nothing changes for consumers
- `MenuDropdown` with `tooltipMenuItem`, `Tooltip` with `hasAnchoredNubbin`, and `File` with `moreActionsDropdown` no longer render a `<style>` element, so they work under a Content-Security-Policy without `'unsafe-inline'` in `style-src`. They use SLDS markup instead, and need no extra stylesheet: a tooltip menu item's link is now the `li`'s direct child (the tooltip renders next to it and opens on hover and focus), the anchored tooltip doesn't add the dialog's `slds-nubbin_*` class, and the file more-actions dropdown adds `slds-button_last`. The anchored nubbin's color now follows the SLDS 2 tooltip background hook, falling back to the old `#16325c`
- The [Breaking-Change Taxonomy](docs/codebase-overview.md#breaking-change-taxonomy) also lists callback signatures, exported type narrowing, entry points and peer dependency minimums as breaking
- **BREAKING**: `RadioGroup` and `RadioButtonGroup` `onChange` type `event` as `RadioChangeEvent` (`ChangeEvent | MouseEvent | KeyboardEvent` on the input), and `Radio`'s adds `MouseEvent`. The events are unchanged: deselecting a checked `deselectable` radio passes the `click`, and Enter (or Space to deselect) passes the `keydown`, but `onChange` was typed as always getting a `ChangeEvent`. A handler annotated `(event: ChangeEvent) => …` no longer type-checks; read the selection from `data.value`
- **BREAKING**: `MenuDropdown` `onClick` types `event` as `MouseEvent | KeyboardEvent`. Enter, Space, Up or Down on the trigger opens the menu and calls `onClick` with that `keydown` event, which was typed as a `MouseEvent`. A handler annotated `(event: MouseEvent) => …` no longer type-checks
- **BREAKING**: `SimpleDataTableInteractiveElement` and `SimpleDataTableInteractiveLink` are typed. They were `any`, so any prop type-checked. `SimpleDataTableInteractiveElement(Component)` returns a component with `Component`'s props (without `ref`) and `onFocus`, `onRequestFocus` and `tabIndex`. `SimpleDataTableInteractiveLink` takes the attributes of an `a` element, typed as the new `SimpleDataTableInteractiveLinkProps`. Runtime behavior is unchanged. A prop that the wrapped component or `a` does not accept no longer type-checks
- `ColorPicker`: under SLDS 2, the HSV picker's border and shadow and the swatch borders and no-color pattern read SLDS 2 hooks (`--slds-g-color-border-2`, `--slds-g-color-neutral-base-50`, `--slds-g-color-on-surface-3`, `--slds-g-color-surface-1`, `--slds-g-color-error-1`), so they follow the theme. The previous values are the `var()` fallbacks, so SLDS 1 looks the same. Swatch colors are unchanged
- **BREAKING**: `VisualPickerLink` is a function component. A `ref` gets the `<a>` element, not a class instance
- **BREAKING**: `MenuDropdown` `multiple` and `value` are a union. With `multiple`, `value` is an array; without it, `value` is one option value. `onSelect` types `data.value` the same way, and `MenuDropdownSelectData` takes the value type as a parameter. A string `value` with `multiple`, or an array without it, is a compile error, and so is `multiple={someBoolean}` with a `value`: render the two cases separately. Runtime is unchanged
- **BREAKING**: `MenuDropdown` requires `options` or `children` (or both) in its types. A menu with neither already logged a development warning
- **BREAKING**: `Toast` `assistiveText.closeButton` is a `string`. It is the close button's `title` and assistive text, so a node rendered as `[object Object]`
- **BREAKING**: `Popover` `onRequestClose` types `event` as `PopoverRequestCloseEvent`, which includes the native `MouseEvent` and `TouchEvent` that a click outside passes. It was typed as a React event, so reading `event.nativeEvent` type-checked and got `undefined`. `PopoverRequestCloseEvent` is exported from `components/popover`. A handler that types `event` as a React event only no longer type-checks
- **BREAKING**: `SplitViewListbox` `className` takes `string | string[] | Record<string, boolean>`, like `SplitView`. It took `unknown[] | Record<string, unknown> | string`
- **BREAKING**: `Settings.setAppElement` takes `string | HTMLElement` (`null` and `undefined` are still ignored), and `Settings.getAppElement` returns `string | HTMLElement | undefined`. Both were typed `any`, so any argument type-checked and the return value needed no narrowing. Runtime is unchanged
- **BREAKING**: `Input` accepts `inlineEditTrigger` only with `isStatic`, the only pattern that renders it. `Search` and `CardFilter` no longer accept `isStatic` or `inlineEditTrigger`: a static field has no input to search or filter
- **BREAKING**: `Search` takes `label` for a visible label, or `assistiveText.label`, not both, as `Input` does. `SearchProps` left `label` out, though `Search` renders it. `SearchProps` is now a union: setting both no longer type-checks, and an `interface` can't extend it (use `type MyProps = SearchProps & { … }`)
- **BREAKING**: `@salesforce-ux/design-system-2` is a peer dependency (`^2.264.1`) instead of a regular dependency. DSR's code never imports it; your app imports its stylesheet, and that import only resolved through npm hoisting, so it failed under pnpm strict mode and Yarn PnP. npm 7+ and pnpm 8+ install it automatically. Yarn users run `yarn add @salesforce-ux/design-system-2`. Its minimum is raised only when DSR markup needs newer SLDS classes, and only in a major

### Deprecated

- Type names without their component's prefix. Each new name is the same type, and the old name is a deprecated alias. Removal: 11.0.0. `Button`: `IconPosition` → `ButtonIconPosition`. `ColorPicker`: `WorkingColor` → `ColorPickerWorkingColor`, `HSV` → `ColorPickerHSV`, `RGB` → `ColorPickerRGB`, `ColorErrors` → `ColorPickerErrors`. `DynamicIcon`: `ScorePolarity`, `StrengthLevel` and `TrendDirection` → `DynamicIconScorePolarity`, `DynamicIconStrengthLevel` and `DynamicIconTrendDirection`. `Icon`: `InlineIconData` → `IconInlineData`, `UtilityIconProps` → `IconSvgProps`. `PageHeaderControl`: `ControlProps` → `PageHeaderControlProps`. `ProgressIndicator`: `ProgressStep`, `ProgressStepStatus` and `StepEventData` → `ProgressIndicatorStep`, `ProgressIndicatorStepStatus` and `ProgressIndicatorStepEventData`. `SetupAssistant`: `StepToggleEventData` → `SetupAssistantStepToggleEventData`. `SetupAssistantStep`: `StepProps`, `StepAssistiveText`, `StepToggleData` and `StepInjectedProps` → `SetupAssistantStepProps`, `SetupAssistantStepAssistiveText`, `SetupAssistantStepToggleData` and `SetupAssistantStepInjectedProps`
- `@deprecated` tags in the types for props that already warned at runtime: `DatePicker` `required`, `onBlur`, `onFocus` and `onKeyDown` (set them on your own `Input` in `input`), `PanelFilterGroup` `assistiveTextCloseFilterPanel` (use `assistiveText.closeButton`) and `ScopedNotification` `iconName` (pass an `Icon` to `icon`). Editors and `@typescript-eslint/no-deprecated` now flag them; behavior is unchanged
- `File.injectMoreActionsStyles()`. It returns `null`, and `File` no longer calls it
- `Icon` `productTheme`, the `ProductTheme` type and `utilities/product-tokens/icon-backgrounds`. Removal: before 11.0.0. The eight product brand colors aren't SLDS 2 theme values, and several fail WCAG AA contrast. `productTheme` still sets the background color and logs a one-time development warning. Set the color yourself: `<Icon productTheme="sales-cloud" />` becomes `<Icon style={{ backgroundColor: '#00857d' }} />`, or a class you own
- The root `Navigation` and `PopoverTooltip` exports, and their `SLDSNavigation` and `SLDSPopoverTooltip` twins. Each one is the same component as its replacement. Removal from the package root: 11.0.0. `Navigation` → `VerticalNavigation`, `PopoverTooltip` → `Tooltip`, `SLDSNavigation` → `SLDSVerticalNavigation`, `SLDSPopoverTooltip` → `SLDSTooltip`. The subpath imports do not change
- The root `UtilityIcon` and `SLDSUtilityIcon` exports. Removal from the package root: 11.0.0. `UtilityIcon` stays the internal `svg` that `Icon`, `InputIcon` and `ButtonIcon` render, not an SLDS component. It still renders and logs a one-time development warning. Use `Icon`: `<UtilityIcon category="utility" name="close" />` becomes `<Icon category="utility" name="close" />`. `UtilityIconProps` and `InlineIconData` now come from `components/icon`

### Fixed

- `Tree` with `searchTerm`, `SimpleDataTableHighlightCell` and `Highlighter` render their highlights in an app: they threw "Objects are not valid as a React child". Their `react-highlighter-ts` dependency hard-depends on React 17, so npm installed a nested React 17 under it whose elements React 19 rejects; the repo's own `overrides` hid this, since they do not apply to a consumer's install. The dependency is removed; the highlighter renders the same `<mark>` markup itself
- `Highlighter` with a `search` and element children that hold two equal strings (such as `<span>a<b>-</b>a</span>`) no longer logs React's "Encountered two children with the same key" warning. Each string's highlight was keyed by its text; it is keyed by its position now
- Types resolve under `moduleResolution: node16` and `nodenext`. Every relative import in the published `.d.ts` files lacked a file extension, which those modes require of an ES module, so imports from the package silently typed as `any` (or failed without `skipLibCheck`); and a CommonJS consumer's `require` resolved ES module types, an error for every import. The declarations now import by explicit `.js` path, and the `require` condition resolves `.d.cts` twins that import `.cjs`
- The `log` export type-checks: its declaration typed the options object as `Function`, so the published `.d.ts` failed to compile without `skipLibCheck` and accepted no options. Its options are now typed and optional
- The file subpaths `components/menu-list/list`, `list-item` and `list-item-label`, `components/radio-group/radio`, `components/SLDSSettings`, `components/simple-data-table/simple-data-table`, `components/utilities/text-content`, `components/utilities/truncate/by-length` and `truncate/index`, and `components/utilities/deprecated-warning/index` load at runtime. They shipped types but no JS: nothing in the build imports these alias modules, so they were never emitted. Every public file under `components/` is now a build entry, and `npm run test:packed` imports each one from the packed tarball
- `Tree`: clicking an item before the tree has focus calls `onSelect` once. The focus from the mouse press also selected it, so a parent that applied each request selected and then deselected the item
- `Radio`: Space calls `onChange` once. It was called for the `keydown` and again for the input's `change`, and a stateful parent could undo a deselect between the two calls
- `MenuDropdown`: Enter or Space in a menu opened by mouse, before an arrow key focuses an item, no longer calls `onSelect` with `{ option: undefined, optionIndex: -1 }` and closes the menu
- `DatePicker`: the `required` deprecation warning is logged when `required` is set, and points to the `input` prop. It was logged for `onFocus` instead
- No `title="[object Object]"` or `alt="[object Object]"` when a label is JSX: `Alert` and `Toast` set the close button's `title` only when `assistiveText.closeButton` is a string, `PillContainer` sets the pill, icon and avatar titles only when `option.label` is a string, and `CarouselItem` uses an empty image `alt` when `heading` isn't a string
- `PillContainer` shows `option.title` as the pill's title again. The v11 rewrite passed it to a prop the pill never read
- `ColorPicker` no longer passes the deprecated `checked` to its swatch `Radio`s. The `RadioGroup` `value` already set it, so nothing changes at runtime. `File` styles its loading spinner without `Spinner`'s deprecated `containerStyle`
- Examples and stories use no deprecated props: accordion `base-open` passes the panel's event to its handler instead of `window.event`, builder-header labels its edit dialog by a heading id (the old value was not an element id), radio groups derive their error id, and setup-assistant marks steps with `status: 'completed'`
- `SimpleDataTable`: the fixed-header border and radius hooks have SLDS 1 fallbacks (`rgb(221, 219, 218)`, `0.25rem`), so the border shows without SLDS 2 loaded

### Removed

- **BREAKING**: `Tabs`: `styles/tabs/tab.css`, the opt-in disabled-tab stylesheet that 0.10.x told consumers to import (`import 'css-loader!/node_modules/design-system-react/styles/tabs/tab.css'`). v11 publishes only `dist`, so that import already fails; the source file is now gone too. It overrode SLDS classes (`slds-tabs_*__link`, `slds-has-focus`) with a hardcoded color. A disabled tab still gets `slds-disabled` and `aria-disabled="true"` and can't be selected, but SLDS 2 doesn't style it differently from an enabled tab. Remove the import, and style `.slds-disabled` tabs in your own CSS if you need a visual cue
- `Icon`: the stale bundled inline SLDS icon data (`icons/`), which was never active at runtime. Icons render from `IconSettings` sprites, or from inline data passed to `icon`
- Unused dependencies `lodash.isdate` and `react-contenteditable` (used only by `ExpressionFormula`, which the v11 rewrite removed). Nothing in DSR imported them, so this is not breaking; if your app imports either directly, declare it in your own `package.json`
- **BREAKING**: `utilities/*` and `components/*/private/*` are no longer importable; they were never public API. Imports outside `exports` fail with `ERR_PACKAGE_PATH_NOT_EXPORTED`, and TypeScript no longer resolves their types. The `check-props` modules are blocked too. The 0.10.x deep imports most likely in use are `utilities/key-code` (`KEYS`), `utilities/date`, `utilities/event` and `utilities/index`. To migrate, copy the helper into your app, or use the platform equivalent (`event.key` instead of `KEYS` key codes). This also covers the `useClickOutside`, `useControllableState` and `useLatestRef` hooks in `utilities/hooks`, which are internal. Public entry points are the root (`.` and `./components`) and `./components/<name>`, including documented subcomponent files such as `components/accordion/panel`
- **BREAKING**: `ProgressRing`: the `THEME_OPTIONS` constant, which nothing used. Pass the `theme` strings (`'active'`, `'warning'`, `'expired'`, `'complete'`), typed as `ProgressRingTheme`
- **BREAKING**: `components/utilities/utility-icon` and `components/utilities/dialog` are no longer importable. They are shared child components, not SLDS components. Imports fail with `ERR_PACKAGE_PATH_NOT_EXPORTED`. Use `Icon` instead of `UtilityIcon`, and `Popover` or `Tooltip` instead of `Dialog`
- **BREAKING**: `Icon` `productTheme`, the `ProductTheme` type and `utilities/product-tokens/icon-backgrounds`, deprecated in 11.0.0-alpha.11. Set the background color yourself with `style` or `className`: `<Icon style={{ backgroundColor: '#00857d' }} />`. `productTheme` is ignored and logs a one-time development warning
- **BREAKING**: The root `UtilityIcon` and `SLDSUtilityIcon` exports (use `Icon`), and the root `Navigation`, `SLDSNavigation`, `PopoverTooltip` and `SLDSPopoverTooltip` exports (use `VerticalNavigation`, `SLDSVerticalNavigation`, `Tooltip` and `SLDSTooltip`), deprecated in the 11.0.0 release candidates. The names no longer exist, so imports fail to compile. The subpath imports do not change
- **BREAKING**: The unprefixed type aliases, deprecated in the 11.0.0 release candidates. Each prefixed name is the same type. `Button`: `IconPosition` (use `ButtonIconPosition`). `ColorPicker`: `WorkingColor`, `HSV`, `RGB`, `ColorErrors` (use `ColorPickerWorkingColor`, `ColorPickerHSV`, `ColorPickerRGB`, `ColorPickerErrors`). `DynamicIcon`: `ScorePolarity`, `StrengthLevel`, `TrendDirection` (use `DynamicIconScorePolarity`, `DynamicIconStrengthLevel`, `DynamicIconTrendDirection`). `Icon`: `InlineIconData`, `UtilityIconProps` (use `IconInlineData`, `IconSvgProps`). `PageHeaderControl`: `ControlProps` (use `PageHeaderControlProps`). `ProgressIndicator`: `ProgressStep`, `ProgressStepStatus`, `StepEventData` (use `ProgressIndicatorStep`, `ProgressIndicatorStepStatus`, `ProgressIndicatorStepEventData`). `SetupAssistant`: `StepToggleEventData` (use `SetupAssistantStepToggleEventData`). `SetupAssistantStep`: `StepProps`, `StepAssistiveText`, `StepToggleData`, `StepInjectedProps` (use `SetupAssistantStepProps`, `SetupAssistantStepAssistiveText`, `SetupAssistantStepToggleData`, `SetupAssistantStepInjectedProps`). `Tabs`: `TabChildProps` (use `TabsPanelProps`). `Files`: `FileChildProps` (use `FileProps`). They are types, so the old names fail to compile and have no runtime effect
- **BREAKING**: `Button`, `ButtonStateful`, `Checkbox`, `Input` and `Textarea` `onKeyPress` (use `onKeyDown` and read `event.key`), deprecated in the 11.0.0 release candidates. `keypress` is a deprecated DOM event. It is ignored and logs a one-time development warning
- **BREAKING**: `Button`, `Checkbox` and `Radio` `requestFocus` and `onRequestFocus` (focus through `ref`, `buttonRef` or `refs.input`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `ButtonStateful` `active` (use `isActive`), deprecated in the 11.0.0 release candidates. It is ignored and logs a one-time development warning
- **BREAKING**: `Tree` `onClick` (use `onSelect`), `onExpandClick` (use `onRequestToggle`), `heading` (use `labels.heading`), `assistiveText.label` (use `assistiveText.heading`), `listClassName` (use `classNameList`), `listStyle` (use `styleList`), the `onScroll` data `percentage` (use `ratio`), the `node.selected` and `node.expanded` fields (use `selectedIds`, and `expandedIds` or `defaultExpandedIds`) and the `TreeSelectData`, `TreeExpandData`, `TreeSelectHandler` and `TreeExpandHandler` types (use `TreeNodeSelectData`, `TreeRequestToggleData`, `TreeNodeSelectHandler` and `TreeRequestToggleHandler`), deprecated in the 11.0.0 release candidates. `selectedIds` is now required. The removed props are ignored and log a one-time development warning
- **BREAKING**: `Modal` `containerClassName` (use `classNameContainer`), `contentClassName` (use `classNameContent`), `contentStyle` (use `styleContent`), `footerClassName` (use `classNameFooter`), `headerClassName` (use `classNameHeader`) and `portalClassName` (use `classNamePortal`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `Popover` `contentsClassName` (use `classNameDialog`), `footerClassName` (use `classNameFooter`), `footerStyle` (use `styleFooter`) and `triggerClassName` (use `className`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `Checkbox` and `Radio` `onRenderVisualPicker`, `onRenderVisualPickerSelected` and `onRenderVisualPickerNotSelected` (use `visualPickerFigure`, `visualPickerFigureSelected` and `visualPickerFigureNotSelected`), and `RadioGroup` and `RadioButtonGroup` `checked` on each child `Radio` and `checked` in the `onChange` data (pass `value` to the group and read `data.value`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning. The group `value` was already required in the types: a group with no `value` no longer selects a child
- **BREAKING**: `Spinner` `containerClassName` (use `className`), `containerStyle` (use `style`), `isInline` (use `placement="inline"`) and `isInput` (use `placement="input"`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `ColorPicker` top-level `onClose`, `onOpen`, `onRequestClose` and `onRequestOpen` (use the `events` keys), and `events.onValidateColor` and `events.onValidateWorkingColor` (use `validateColor` and `validateWorkingColor`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `ProgressIndicator` `completedSteps`, `disabledSteps` and `errorSteps` (use `steps[].status`), and `steps[].onRenderSetupAssistantAction` (use `steps[].setupAssistantAction`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning. A `selectedStep` object without an `id` is no longer matched by its content: pass the step's `id`
- **BREAKING**: `Slider` `classNameContainer` (use `className`), and `Slider` and `Textarea` `errorText` (use `labels.error` with `hasError`) and `label` (use `labels.label`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `SplitView` `events.onOpen` and `events.onClose` (use `events.onToggle(event, { isOpen })`), `SplitView` `assistiveText.toggleButtonOpen` and `toggleButtonClose` (use `closeToggle` and `openToggle`), `SplitViewListbox` `listItem` (use `renderListItem`), and item objects in `SplitViewListbox` `selection` and `unread` (use item ids; `selection` and `unread` are typed `(string | number)[]`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `BuilderHeaderToolbar` `onRenderActions` (use `actions`), `Carousel` `onRenderItem` (use `renderItem`), `PageHeader` `onRenderActions` and `onRenderControls` (use `actions` and `controls`), `SetupAssistantStep` `onRenderAction`, `onRenderContent` and `onRenderFigure` (use `action`, `content` and `figure`), `TrialBar` `onRenderActions` (use `actions`), `WelcomeMat` `onRenderInfoActions` (use `infoActions`) and `WelcomeMatInfoBadge` `onCompleteRenderActions` (use `completeActions`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `TrialBar` `labels.timeLeftUnit` and `labels.timeLeftUnitAfter` (use `labels.timeLeftAfter`), and the camelCase `PageHeader` `variant` values `objectHome`, `recordHome` and `relatedList` (use `object-home`, `record-home` and `related-list`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning
- **BREAKING**: `DatePicker` `required`, `onBlur`, `onFocus` and `onKeyDown` (set them on your own `Input` in `input`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning. The 0.10.x props `abbrWeekDayLabels`, `onDateChange`, `strValue` and `isInline`, already ignored, now log the End-of-Life warning with their replacement (`labels.abbreviatedWeekDays`, `onChange`, `value` and `menuPosition="relative"`) instead of one that said they would be removed in 11.0.0
- **BREAKING**: `Combobox` `singleInputDisabled` (use `disabled`), `onRenderMenuItem` and `menuItem` (use `renderMenuItem`), the `ComboboxLegacyMenuItem` type, and the action item `onClick` on `optionsSearchEntity`/`optionsAddItem` items and on `header`/`footer` options (use `events.onSelectActionItem`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning. The 0.10.x `isInline` (use `menuPosition="relative"`) and `readOnlyMenuItemVisibleLength` (use `menuItemVisibleLength`) now log the same End-of-Life warning
- **BREAKING**: `Tooltip` trigger passed as `children`, `MenuDropdown` `DropdownTrigger` child as the trigger (use `trigger`) and `MenuDropdown` `listItemRenderer` (use `renderMenuItem`), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning: a Tooltip `children` element is no longer rendered, and a `DropdownTrigger` child is skipped, so the default trigger renders. `MenuDropdown` still takes `children` for custom menu content. `DropdownTrigger` `assistiveText` is typed `ButtonAssistiveText` (`{ icon?: string }`) instead of `Record<string, unknown>`
- **BREAKING**: `SimpleDataTable` `onRenderSubHeadingRow` (use `renderSubHeadingRow`), `onFixedHeaderResize` and `onToggleFixedHeaderListeners` (no replacement: the table repositions its fixed headers and watches its own size), deprecated in the 11.0.0 release candidates. Each one is ignored and logs a one-time development warning. The 0.10.x `compact`, `collection` (use `items`), `onSelect` and `onDeselect` (use `onRowChange`) now log the same End-of-Life warning
- **BREAKING**: Props deprecated in the 11.0.0 release candidates. `Card`: `empty={true}` (use `isEmpty`; `empty` takes custom content only and its type no longer accepts `true`). `File`: the static `File.injectMoreActionsStyles()` (remove the call; `File` no longer needs it). `PillContainer`: `onClickPill` and `onRequestRemovePill` (use `events.onClickPill` and `events.onRequestRemovePill`). `Tabs`: `selectedIndex` (use `value`, and set `value` on each `TabsPanel`). `VerticalNavigation`: `variant` (remove it; there is no shade variant). `ScopedNotification`: `iconName` (pass an `Icon` element to `icon`). `PanelFilterGroup`: `assistiveTextCloseFilterPanel` (use `assistiveText.closeButton`). Each one is ignored and logs a one-time development warning, except `empty={true}` and `File.injectMoreActionsStyles()`: the first is ignored with a warning, and the second no longer exists. The types no longer accept the props, so they fail to compile

## [11.0.0-alpha.11] - 2026-11-13

### Added

- `DockedComposer` `defaultIsOpen`, for an uncontrolled composer. The body stays unmounted while it is closed
- `Tooltip` `isDisabled`, which turns the tooltip off whatever `isOpen` is
- `WelcomeMatInfoBadge` `assistiveText.image`, alt text for the badge image (default `''`, decorative)
- `ColorPicker` `events.onOpen`, `events.onClose`, `events.onRequestOpen` and `events.onRequestClose`, which were typed but never called. `onRequestClose` data `trigger` is typed `ColorPickerRequestCloseTrigger`, exported with `ColorPickerRequestCloseData`
- `ColorPicker` `validateColor` and `validateWorkingColor` props (see Deprecated)
- `useLatestRef` hook in `utilities/hooks/use-latest-ref`, for reading the latest consumer callbacks from stable handlers

### Changed

- `Input`, `Textarea` and `Slider` type `onInput`, `onSubmit`, `onInvalid` and `onSelect` with React 19's `InputEvent`, `SubmitEvent` and `SyntheticEvent` instead of the deprecated `FormEvent`
- `ProgressIndicator` `selectedStep` takes a step `id`; a step object is still accepted and matched by its `id`. Each step can have one `status` (`'completed' | 'disabled' | 'error'`), which wins over the deprecated step arrays
- `Accordion`, `Breadcrumb`, `DatePicker`, `Tabs`, `VisualPicker` and `WelcomeMat`: reviewed for data models, no change
- `Card`, `Input`, `Textarea`: the `header` merge, `iconLeft`/`iconRight` `iconPosition` and `children` placement are documented in the prop types
- **BREAKING**: `SimpleDataTable` `onSort` is called as `onSort(event, { property, sortDirection })` instead of `onSort({ property, sortDirection }, event)`, and `SimpleDataTableRowActions` `onAction` as `onAction(event, { item, option })` instead of `onAction(item, option)`. Change `(data) => …` to `(event, data) => …` and `(item, option) => …` to `(event, { item, option }) => …`. `onLoadMore`, which took no arguments, now receives `(event, { trigger })` (`'scroll'`, `'resize'` or `'update'`; `event` is `undefined` for `'update'` and for a `ResizeObserver` resize). The deprecated `onFixedHeaderResize` gets `undefined` instead of `null` when there is no event, to match. Adds the `SimpleDataTableLoadMoreData` and `SimpleDataTableRowActionData` types
- **BREAKING**: `DatePicker` `onCalendarFocus` gets `undefined` instead of `null` as `event` when focus moves because a new month rendered, so `event === null` checks no longer match. Use `!event`, or `event === undefined`. Keyboard moves still pass the keydown event
- **BREAKING**: `Combobox` follows the ARIA 1.2 combobox pattern and the SLDS blueprint. `role="combobox"`, `aria-expanded`, `aria-haspopup` and `aria-controls` moved from the `.slds-combobox` wrapper to the input (`.slds-combobox__input`), which was `role="textbox"`; the wrapper has no role and no `aria-owns`. Queries such as `getByRole('combobox')` now return the input. `aria-autocomplete` is only set on the autocomplete variants (`base`, `inline-listbox`), and `aria-expanded` is `false` while `disabled`
- **BREAKING**: `Checkbox`: Enter no longer toggles the box and `onChange` is never called with a `KeyboardEvent` (Space still toggles through the native click). `readOnly` is applied: it sets `aria-readonly`, keeps the box focusable and blocks `onChange`. Handlers that relied on Enter should listen to `onKeyDown`
- **BREAKING**: `VerticalNavigation` items without `url` render `<button type="button" class="slds-button_reset slds-nav-vertical__action">` instead of `<a href="#">`, and `NavigationItem.url` is optional. `onSelect`'s event is typed `MouseEvent<HTMLAnchorElement | HTMLButtonElement>`; widen handlers annotated with an anchor event, and update selectors that target `a.slds-nav-vertical__action`
- **BREAKING**: `VisualPickerLink` `href` is required (and warns once when missing); without it the `<a>` was not a link. Use a `Checkbox` or `Radio` visual picker for options that do not navigate
- `SimpleDataTable`: `role="grid"` and `role="gridcell"` are set only with both `fixedLayout` and `keyboardNavigation`, when arrow-key cell navigation runs. Fixed headers follow the scroller and table size through a `ResizeObserver` instead of a `window` resize listener
- `ProgressIndicator`: a step `id` of `0` is used in DOM ids instead of falling back to the step index, so the ids of such steps change
- `ColorPicker` `onRequestClose` fires before the picker changes its own state. Uncontrolled, it still closes itself; with `isOpen` passed, the parent decides
- `Combobox` reads `events` through a ref, so its internal handlers no longer change identity when a new `events` object is passed on each render
- `Toast` `onClickHeadingLink` is typed `(event: React.MouseEvent<HTMLAnchorElement>) => void`. It takes only the click event, like a native `onClick`
- Typing the contract: props are discriminated unions, so a prop a variant ignores is a compile error. Breaking entries list the migration:
  - **BREAKING**: `Button`, `ButtonStateful`, `ButtonGroup`, `Card`, `Input`, `Checkbox`, `Radio`, `RadioGroup`, `DynamicIcon`, `InputIcon`, `PageHeader`, `PanelFilterGroup`, `ProgressIndicator`, `ProgressRing`, `SetupAssistant`, `Popover`, `Pill`, `Tree` and `VisualPicker` props are unions on `variant`, `type`, `isCard`, `hasIcon`, `links` or the heading props. Remove the props the type now rejects; they were ignored at runtime
  - **BREAKING**: `Card` `isEmpty` replaces the default empty state; `ExpandableSection` rejects `isOpen={false}` and `defaultIsOpen={false}` with `nonCollapsible`
  - **BREAKING**: `File` requires `labels.title`; `PillContainer` options require `id` and have no index signature; `SimpleDataTable` types have no index signatures
  - **BREAKING**: `Toast` renders the close button only when `dismissible` is set. Add `dismissible` to toasts that should be closable
  - **BREAKING**: `Textarea` aria props use `TextareaHTMLAttributes`; `Tree` no longer exports `FlattenedNode`; `Radio` `description` is removed and `tabIndex` is a number
  - **BREAKING**: `TrialBar` dropdown omits `inverse`
  - **BREAKING**: `ButtonIcon` has no index signature and adds the `xx-small` size. Remove extra props such as `disabled`; it was never applied to the icon
  - **BREAKING**: `Truncate` props and `Dialog` `containerProps` are `HTMLAttributes<HTMLDivElement>` instead of an open `[key: string]` index. Remove props that are not valid `div` attributes
  - `Alert` and `Toast` `variant` is optional (`info`); `Spinner` `placement` (`isInline` and `isInput` are deprecated and warn once)
  - `Carousel` `itemsPerPanel` must be a positive integer (other values fall back to 1 and warn); `DatePicker` `onCalendarFocus` direction is `'next' | 'previous'`

### Deprecated

- `onKeyPress` on `Button`, `ButtonStateful`, `Checkbox`, `Input` and `Textarea` (use `onKeyDown` and read `event.key`). `keypress` is a deprecated DOM event. It still works and logs a warning
- `ProgressIndicator` `completedSteps`, `disabledSteps` and `errorSteps` (use `steps[].status`), and a `selectedStep` object without an `id`, which is still matched by its whole content (pass the step's `id`). Each logs a warning
- `Combobox` `singleInputDisabled` (use `disabled`, which now disables the input in every variant)
- `Combobox` `variant="inline-listbox"` with `multiple` (use `variant="base"` with `multiple`). SLDS deprecated the inline listbox, and it renders the selected pills before the input, so screen reader users hear the selections before reaching the field; its pill listbox also has no accessible name (axe `aria-input-field-name`). `base` lists the selections after the input in a labelled listbox. It keeps working and logs a one-time warning. `inline-listbox` without `multiple` is unaffected
- `SimpleDataTable` `onFixedHeaderResize` and `onToggleFixedHeaderListeners`, which only existed to replace the `window` resize listener. They are still called and warn once
- Callback props renamed to follow the v11 callback rules (`on*` for events, `get*`/`validate*` for functions that return a value). The old names keep working, log a one-time warning, and are ignored when the new name is passed:
  - `ColorPicker` `events.onValidateColor` and `events.onValidateWorkingColor` (use `validateColor` and `validateWorkingColor`)
  - `ColorPicker` top-level `onOpen`, `onClose`, `onRequestOpen` and `onRequestClose` (use the `events` keys). If both are set, both are called
- `requestFocus` and `onRequestFocus` on `Button`, `Checkbox` and `Radio`. They keep working and log a one-time development warning. Focus through a ref instead: `ref` (or `buttonRef`) on `Button`, `ref` on `Checkbox` (forwarded to the `<input>`), and `refs.input` on `Radio`, then call `.focus()`. `SimpleDataTableInteractiveElement` focuses `forwardRef` components through `ref`, and still passes `requestFocus`/`onRequestFocus` to other wrapped components

### Fixed

- `Radio`: listened to the deprecated `keypress` event, and any key on an unchecked radio selected it. It now selects on Space or Enter keydown
- `Filter`: a custom `popover`'s `isOpen` was read only on the first render. It now controls the open state when set, and `defaultIsOpen` starts the popover open otherwise. A popover that sets `isOpen` must update it to open or close; leave it unset for click-to-open
- `Combobox`: while open, the input sets `aria-controls` to the listbox (or, for `variant="popover"`, the dialog), fixing the axe `aria-required-attr` violation (W-24839159). It is omitted, and `aria-expanded` is `false`, while the listbox isn't rendered, including with the deprecated `singleInputDisabled`
- `ButtonStateful`: no longer blurs itself on mouse leave or blur, so focus stays on the button and the next Tab continues from it; `onBlur` is never called with a `MouseEvent`, and `onMouseDown` is called in the text variants too
- `Combobox`: `disabled` disables the input, not just the menu
- `DatePicker`: an `input` prop with its own `onChange` or `inputRef` no longer replaces the picker's, which broke typing a date and focus on close; both run, the consumer's first
- `DockedComposer`: an open composer focuses its `role="dialog"` section when it mounts or the parent opens it, and returns focus when it unmounts; a minimized one leaves focus alone. Minimizing or expanding moves focus to the button that replaced the clicked one instead of dropping it to `<body>`, and `aria-describedby` is only set while the body is rendered
- `Filter`: `isError` sets `aria-describedby` only when the `${id}-error` element is rendered (inside a `PanelFilterList` with `errorLabel`)
- `PageHeader`: a `title` of `0` is rendered
- `Pill`: the link variant no longer wraps its `<a>` in a `role="button"` span
- `Popover`: the trigger's own `onFocus`, `onMouseDown`, `onMouseEnter` and `onMouseLeave` run alongside the popover's instead of being replaced
- `PopoverEditDialog`: a consumer `onOpen`, `onClose` or `onRequestClose` no longer replaces the dialog's own handlers, so it still opens and closes
- `Tree`: leaf items are keyed by `node.id`, so they no longer remount on every render
- `WelcomeMatInfoBadge`: the check icon (and its "Completed" text) renders only when `isComplete`

### Removed

- **BREAKING**: Props and components deprecated in 0.10.x, settled for v11. Each prop is removed from the types; at runtime it is ignored, kept off the DOM, and logs a one-time development warning that names the replacement:
  - `Button` `tooltip`. Wrap the button instead: `<Tooltip content={…} trigger={<Button … />} />`
  - `DatePicker` `children` (use `input`), `label` (use `labels.label`), `placeholder` (use `labels.placeholder`) and `assistiveTextOpenCalendar` (use `assistiveText.openCalendar`)
  - `Icon` string `assistiveText`. Pass an object: `assistiveText={{ label: '…' }}`
  - `Illustration` and its `SLDSIllustration` alias (`components/illustration`), and the `ILLUSTRATION` constant. Copy the markup from the [SLDS Illustration blueprint](https://www.lightningdesignsystem.com/components/illustration/) instead
  - `Input` `assistiveText.fieldLevelHelpButton` (set `assistiveText.triggerLearnMoreIcon` on the `Tooltip` passed to `fieldLevelHelpTooltip`)
  - `MenuDropdown` `tooltip` (wrap the trigger in a `Tooltip`), `offset` (no replacement; positioning is automatic) and `isInline` (use `menuPosition="relative"`)
  - `PanelFilterGroup` `assistiveTextCloseFilterPanel` (use `assistiveText.closeButton`)
  - `Popover` `closeButtonAssistiveText` (use `assistiveText.closeButton`) and `offset` (no replacement)
  - `Radio` `label` (use `labels.label`)
  - `ScopedNotification` `iconName` (pass an `Icon` to `icon`)
  - `SimpleDataTable` `onChange(selection, event)` (use `onRowChange(event, { selection })`; `onChange` no longer satisfies the `onRowChange` requirement), and `assistiveTextForActionsHeader`, `assistiveTextForColumnSort`, `assistiveTextForColumnSortedAscending`, `assistiveTextForColumnSortedDescending`, `assistiveTextForSelectAllRows` and `assistiveTextForSelectRow` on the table, plus the three column-sort ones on `SimpleDataTableColumn` (use the matching `assistiveText` key on the table)

## [11.0.0-alpha.10] - 2026-11-05

### Added

- `trigger` prop on `Tooltip` and `MenuDropdown`. Pass an element, which the component merges its trigger props into, or a function that receives them (`TooltipTriggerProps`, `MenuDropdownTriggerProps`) for full control. With an element, your props win, event handlers are composed (yours runs first), and `className`, `aria-describedby` and `aria-labelledby` are joined. For `MenuDropdown`, a `Button` element takes the dropdown's button props as defaults
- `Filter` `errorLabel` is declared in the types. `PanelFilterList` already read it
- `Popover` `openOn="none"`: the first child is only an anchor the popover points at, such as a walkthrough step's target, and the parent opens and closes it through `isOpen`. Popover adds no `id`, `aria-haspopup`, `tabIndex` or handlers to it

### Changed

- **BREAKING**: Children and slots that take library components are typed with those components' props, for example `Tabs` children as `TabsPanel` elements, `Combobox` `input` as `ReactElement<Partial<InputProps>>`, and `Alert`/`Toast` `icon` as `ReactElement<IconProps>`. The props a parent injects into its children (`index`, `onToggleIsOpen`, `isError`, …) are no longer in the public child types
- **BREAKING**: `BuilderHeader`, `MenuDropdown`, `PageHeader` controls, `SetupAssistant` and `SimpleDataTable` match their children by component, not by `displayName`. A wrapper component that copies a library component's `displayName` is no longer treated as that component; render the library component inside it instead
- **BREAKING**: `Tooltip` and `MenuDropdown` merge their trigger props into the trigger instead of overwriting them, including for the deprecated `children` trigger. The trigger's own `onBlur`, `onFocus`, `onKeyDown` and `onMouseEnter`/`onMouseLeave` now run, before the component's; its `aria-describedby` is joined with `Tooltip`'s; and its `className` is joined with `MenuDropdown`'s (which keeps the dropdown's `ignore-click-*` class on a `Button` trigger). `Popover` still takes the element it attaches to as `children`, which need not be a button
- **BREAKING**: `Combobox` `popover`, `input` and `tooltipMenuItemDisabled` props win over the combobox's defaults. `input`'s `onChange` is called with `(event, { value })` alongside the combobox's handler, and `popover`'s `children` are replaced with the combobox input
- `TrialBarDropdown` passes its `children` to the menu as custom content instead of dropping them

### Deprecated

- Passing a trigger as `children` to `Tooltip`, or a `DropdownTrigger` child to `MenuDropdown` (use `trigger`). Both keep working and log a one-time warning
- `TabChildProps` (use `TabsPanelProps`) and `FileChildProps` (use `FileProps`)

### Fixed

- `PanelFilterList`: a filter with `errorLabel` and no `id` gets the id its error message uses, so its `aria-describedby` points at the message
- `ButtonGroup`: the last-child class goes on the last rendered child when some children are conditional (`null` or `false`)
- `ScopedNotification`: a string `assistiveText` on the `icon` element is used as the icon label instead of being lost
- `SimpleDataTable`: custom cells without a `displayName` render, conditional columns don't break keyboard navigation, and a `RowActions` `menuPosition` passed by the consumer is kept in a `fixedHeader` table
- `RadioGroup`: a `Radio`'s own `name` is kept, and its `aria-describedby` is joined with the group's error id instead of replaced; `VisualPicker` keeps a child's `name`
- `MenuDropdown`: custom (non-`List`) content no longer remounts on every render
- `Tooltip`: the trigger keeps its own event handlers and `aria-describedby`, and passing several children no longer throws

## [11.0.0-alpha.9] - 2026-11-05

### Added

- Uncontrolled starting state for ephemeral UI state. A component is controlled when the value prop (`isOpen`, `currentPanel`, `isAutoplayOn`, `expandedIds`) is not `undefined`, and manages its own state otherwise:
  - `defaultIsOpen` on `Popover`, `Tooltip`, `DatePicker`, `ColorPicker`, `Combobox`, `MenuDropdown` and `SetupAssistantStep`
  - `defaultIsOpen` on `ExpandableSection` and `SplitView`, which defaults to `true` so they still start open
  - `Carousel` `defaultCurrentPanel` and `defaultIsAutoplayOn`
  - `Tree` `defaultExpandedIds`
- Request callbacks that fire for every open or close request, controlled or not:
  - `Popover` `onRequestOpen(event, { trigger })`, with `'triggerClick' | 'mouseEnter' | 'focus'`
  - `Tooltip` `onRequestOpen(event, { trigger })` (`'mouseEnter' | 'focus'`) and `onRequestClose(event, { trigger })` (`'mouseLeave' | 'blur' | 'cancel' | 'clickOutside'`)
  - `MenuDropdown` `onRequestOpen` and `onRequestClose`
  - New triggers: `DatePicker` `onRequestClose` `'input-change'` when the user types, and `ColorPicker` `onRequestClose` `'submit'` from Done
- `Tree` `selectedIds` and `expandedIds`, reported as `data.selectedIds` in `onSelect` and `data.expandedIds` in `onRequestToggle`
- `TabsPanel` `value`, and `value` and `previousValue` in `Tabs` `onSelect` data
- `MenuDropdown` `onSelect` data `value`: the requested value, which is the option's value or, with `multiple`, the current array with that value toggled. New types `MenuDropdownValue`, `MenuDropdownRequestOpenData` and `MenuDropdownRequestCloseData`
- `SplitViewListbox` `events.onSelect` data `selection`, the requested list of selected item ids
- `Textarea` `onChange(event, { value })`, with the `TextareaChangeData` type
- `RadioGroupItemProps`, the props type for a `Radio` inside `RadioGroup` or `RadioButtonGroup`, which doesn't need `checked` or `onChange`

### Changed

- **BREAKING**: Data and selection are controlled only. Each component renders its value prop as passed, keeps no internal copy, and reports the requested value through its callback, so update the prop from the callback. A parent that doesn't update it keeps the old value. The removed `default*` props are listed under Removed:
  - `Checkbox`: `checked` is required, and `indeterminate` stays set by the prop after a click
  - `Radio`: `checked` and `onChange` are required
  - `RadioGroup` and `RadioButtonGroup`: `value: string | null` is required and sets each child's `checked`, and `onChange(event, { value, checked })` reports the selected value (`null` on deselect). Pass `value` to the group instead of `checked` to each `Radio`
  - `ButtonStateful`: renders from the required `isActive` (renamed from `active`) and calls `onClick(event, { isActive })` with the requested state instead of toggling itself
  - `Input`: the counter variant no longer changes the input when its buttons are pressed; set `value` from `data.value` in `onChange`
  - `Textarea`: `value` and `onChange` are required, and `onChange` is called as `onChange(event, { value })`
  - `Slider`: `value` is required, and a slider without it no longer displays `0`
  - `Tabs`: `value` and `onSelect` are required. `value` is matched against each `TabsPanel` `value`, or the panel's index as a string (`'0'`, `'1'`, …) when it has none. Without `value` (or the deprecated `selectedIndex`) no tab is selected. `onSelect` no longer fires for the selected tab or for keys other than the arrows
  - `MenuDropdown`: the checkmark and `multiple` selection come only from `value`; update it from `data.value` in `onSelect`. Without `value` nothing is selected (before, the first option without a value matched)
  - `VerticalNavigation`: `selectedId: string | null` and `onSelect` are required, and omitting `selectedId` no longer selects the first item
  - `SimpleDataTable`: `selection` is required when `selectRows` is set, so `SimpleDataTableProps` is a union type alias and can no longer be extended with `interface … extends`. `selection` and `disabledSelection` are matched to `items` by `id` (by identity for items without one) instead of a deep partial match, so fresh item objects from a store match. Columns render `sortDirection` only: a column with `isSorted` and no `sortDirection` no longer flips its own direction, so update `sortDirection` from `onSort`
  - `Tree`: `selectedIds` is required, and `nodes` are never mutated. Apply `data.selectedIds` and `data.expandedIds` instead of relying on `selected` and `expanded` being written to nodes; for example, arrow keys in a multi-select tree no longer clear other nodes' `selected`. The tree has a single tab stop
  - `SplitViewListbox`: `selection` and `events.onSelect` are required, `selection` and `unread` are lists of item ids, and items need an `id`
  - `DatePicker`: `value: Date | null` is required (`undefined` is treated as `null` and warns), and `onChange` `data.date` can be `null`. The typed text re-syncs whenever `value` changes
  - `ColorPicker`: `value` is required, and typing and Done report through `events.onChange` without changing the color. The working color re-syncs from `value`, a controlled `valueWorking` wins over edits, and `errorText` falls back to validating the current `value`
- **BREAKING**: Controlled data components require the callback that reports changes, since without it the control can't change. TypeScript requires it unless the control is `disabled` (or `readOnly` for `Checkbox`), and a missing callback warns once in development. Pass the callback, or set `disabled` if the control should never change:
  - `Checkbox`, `RadioGroup`, `RadioButtonGroup`, `Slider` and `DatePicker`: `onChange`
  - `ButtonStateful`: `onClick`
  - `ColorPicker`: `events.onChange`
  - `SimpleDataTable`: `onRowChange` when `selectRows` is set. The deprecated `onChange` still satisfies it at runtime
  - `Tree`: `onSelect`. The deprecated `onClick` still satisfies it at runtime
  - The props types of these components are now type aliases, so they can no longer be extended with `interface … extends`
- **BREAKING**: Ephemeral UI state is controlled when its prop is not `undefined`, whether or not a callback is passed. A controlled value is always honored, and callbacks always report the requested state:
  - `ExpandableSection`: `onToggleOpen` `data.isOpen` is the requested state, so replace `setIsOpen(!data.isOpen)` with `setIsOpen(data.isOpen)`. A section without `isOpen` now toggles itself when `onToggleOpen` is passed; before, the callback froze it. This change can't be detected at runtime, so there is no warning
  - `SetupAssistantStep`: a step without `isOpen` toggles itself when `onToggleIsOpen` or `SetupAssistant` `onStepToggleIsOpen` is passed, and its state is no longer seeded from `isOpen`
  - `Carousel`: `onRequestPanelChange` and `onRequestAutoplayToggle` no longer make the carousel controlled. `isAutoplayOn` has no effect without `hasAutoplay`, which also renders the pause button. With `hasAutoplay` and neither `isAutoplayOn` nor `defaultIsAutoplayOn`, autoplay still starts
  - `Tree`: a tree without `expandedIds` expands and collapses on its own
  - `MenuDropdown`: `isOpen` is controlled whenever it is not `undefined` (before, only when it was a boolean). With a controlled `isOpen`, clicks, keys, hover and outside clicks call `onRequestOpen`/`onRequestClose`, so code that set `isOpen` from `onOpen`/`onClose` must use the request callbacks. `onOpen` and `onClose` fire only when the menu actually opens or closes
  - `Combobox`: `events.onRequestOpen` and `events.onRequestClose` fire for every open and close path (Escape, blur, select and Done included), and `events.onOpen` and `events.onClose` only on real transitions. `events.onRequestOpen` is called as `(event, {})`, and only while closed
  - `DatePicker`: passing `onRequestOpen` without `isOpen` no longer stops the calendar from opening itself, and typing requests a close with the `'input-change'` trigger
  - `ColorPicker`: `isOpen` is honored (it only set the initial state before). The swatch button no longer calls `onRequestOpen` when it closes the popover, and Done calls `onRequestClose` with `'submit'`

### Deprecated

- Old ways of passing controlled data. They keep working, log a one-time warning, and are ignored when the replacement is passed:
  - `ButtonStateful` `active` (use `isActive`)
  - `Tabs` `selectedIndex` (use `value`)
  - `checked` on each `Radio` inside `RadioGroup` or `RadioButtonGroup` (use the group's `value`)
  - `Tree` node `selected` and `expanded` fields (use `selectedIds` and `expandedIds`), which are read but never written
  - Item objects in `SplitViewListbox` `selection` and `unread` (use item ids), which are still matched by `id`

### Fixed

- `SimpleDataTable`: ascending sorted columns have the `slds-is-sorted_asc` class
- `SimpleDataTable`: in development, re-rendering the table with unchanged column children no longer overflows the stack, so a stateful parent can update `selection`
- `SimpleDataTable`: the select-all checkbox counts only selected items that are in `items`
- `Combobox`: passing only `events.onRequestOpen` no longer leaves the menu unable to open
- `Popover`: a controlled popover no longer writes internal state, which took over if `isOpen` went back to `undefined`
- `SplitViewListbox`: a Shift-click range orders rows numerically and starts at the first selected item when nothing was clicked yet, and Ctrl+A deselects whenever every option is selected
- `Input`: holding a counter button steps from the latest `value`
- Visual regressions under SLDS 2, where the markup relied on SLDS 1-only CSS or the rewrite changed it:
  - `Tree`: leaf items no longer show a chevron, and branch chevrons rotate when expanded under SLDS 1 again (`aria-controls` and `aria-hidden` are restored on the toggle)
  - `Avatar`: the fallback icon is sized to the avatar instead of a fixed default size
  - `Modal`: `prompt` modals no longer render a close button
  - `ToastContainer` and `AlertContainer` use `slds-notify_container`, so they are fixed to the top of the viewport again
  - `InputIcon`: clicks on a decorative (non-button) icon reach the input
  - `Checkbox`: the `visual-picker` variant no longer draws a border and background around the whole picker
  - `WelcomeMatInfoBadge`: the complete check is a small circle on the badge's edge instead of a large one below it
  - `TrialBarDropdown`, and any `MenuDropdown` whose trigger `Button` child has a `label`: the label shows even when the dropdown has `assistiveText.icon`
- `Accordion`: no longer moves focus to the first panel on mount
- `DatePicker`: `dateDisabled` is typed as `({ date }) => boolean`, which is how it is called

### Removed

- **BREAKING**: Uncontrolled props for data. They are removed from the types; at runtime they are ignored, kept off the DOM, and log a development warning that names the replacement:
  - `Checkbox` and `Radio` `defaultChecked` (pass `checked`)
  - `Input`, `Combobox`, `Textarea` and `Slider` `defaultValue` (pass `value`)
  - `Tabs` `defaultSelectedIndex` (pass `value`)
  - `DatePicker` `formattedValue` (pass `value`; the input text is formatted from it with `formatter`)

## [11.0.0-alpha.8] - 2026-11-03

### Added

- `Slider`, `Spinner`, `Tree`, `Modal`, `Popover`, `WelcomeMat` and `VerticalNavigation` forward `ref` to their root element: the outermost element each one renders, which is also where `className` goes. For `Modal` that is `section.slds-modal`, for `Popover` the trigger wrapper `div`, and for `Spinner` the `.slds-spinner_container` (or `.slds-spinner` with `hasContainer={false}`)
- Suffixed class and style props for inner nodes, following the `className*` convention:
  - `Slider` `className` on the root `.slds-form-element`
  - `Spinner` `className` and `style` on the root, and `classNameSpinner` on `.slds-spinner`
  - `Tree` `classNameList` and `styleList` on the top-level `ul.slds-tree`
  - `Modal` `classNameContainer`, `classNameContent`, `classNameFooter`, `classNameHeader`, `classNamePortal` and `styleContent`
  - `Popover` `classNameDialog` and `styleDialog` on the `.slds-popover` dialog, and `styleFooter` (applied to walkthrough footers too, like `classNameFooter`)

### Changed

- **BREAKING**: `Popover` `className` and `style` apply to the root trigger wrapper `div` instead of the `.slds-popover` dialog. Move dialog classes and styles to `classNameDialog` and `styleDialog`
- **BREAKING**: `WelcomeMat` `className` applies to the root `.slds-welcome-mat` element instead of the inner `.slds-welcome-mat__info-content`

### Deprecated

- Class and style props named for the old convention. Each one still works (merged with its replacement), logs a one-time warning in development, and will be removed in the next major version:
  - `Slider` `classNameContainer` (use `className`)
  - `Spinner` `containerClassName` and `containerStyle` (use `className` and `style`)
  - `Tree` `listClassName` and `listStyle` (use `classNameList` and `styleList`)
  - `Modal` `containerClassName`, `contentClassName`, `contentStyle`, `footerClassName`, `headerClassName` and `portalClassName` (use `classNameContainer`, `classNameContent`, `styleContent`, `classNameFooter`, `classNameHeader` and `classNamePortal`)
  - `Popover` `contentsClassName` (use `classNameDialog`), `triggerClassName` (use `className`), `footerClassName` (use `classNameFooter`) and `footerStyle` (use `styleFooter`)

## [11.0.0-alpha.7] - 2026-11-02

### Changed

- Content props that are only rendered are typed `ReactNode` instead of `ReactElement`, so strings, fragments, arrays and `null` type-check: `SplitView` `master`/`detail`, `PageHeader` `trail`, `TabsPanel` `label`, `SetupAssistantStep` `figure` (an `Icon` is still resized to `small`), and the return type of the deprecated `Carousel` `onRenderItem`, `SetupAssistantStep` `onRenderFigure` and `MenuDropdown` `listItemRenderer`
- **BREAKING**: `Badge` `style` applies to the badge (`.slds-badge`) instead of the icon container; it was ignored without `icon`. Move icon container styles to the new `styleIcon` ([#3256](https://github.com/salesforce/design-system-react/pull/3256))

### Deprecated

- Props renamed to follow the v11 naming rules. The old names keep working, log a one-time warning, and are ignored when the new name is passed:
  - `SplitView` `assistiveText.toggleButtonOpen` and `toggleButtonClose`, which were inverted (use `closeToggle` and `openToggle`)
  - `Tree` `heading` and `assistiveText.label` (use `labels.heading` and `assistiveText.heading`)
  - `TrialBar` `labels.timeLeftUnit` and `labels.timeLeftUnitAfter` (use `labels.timeLeftAfter`)
  - `Slider` and `Textarea` `label` and `errorText` (use `labels.label`, and `labels.error` with `hasError`)
- Zero-argument `onRender*` functions, replaced by `ReactNode` slots: `PageHeader` `onRenderActions`/`onRenderControls` (use `actions`/`controls`), `BuilderHeaderToolbar` and `TrialBar` `onRenderActions` (use `actions`), `WelcomeMat` `onRenderInfoActions` (use `infoActions`), `WelcomeMatInfoBadge` `onCompleteRenderActions` (use `completeActions`), `SetupAssistantStep` `onRenderAction`/`onRenderContent`/`onRenderFigure` (use `action`/`content`/`figure`), `ProgressIndicator` `steps[].onRenderSetupAssistantAction` (use `steps[].setupAssistantAction`), and `Checkbox`/`Radio` `onRenderVisualPicker*` (use `visualPickerFigure*`)
- Render props that take data, replaced by `render<Part>(data) => ReactNode` functions. They are called with one data object rather than mounted as components, so pass a component as `(data) => <MyItem {...data} />`:
  - `Carousel` `onRenderItem` (use `renderItem({ item })`)
  - `Combobox` `onRenderMenuItem` and `menuItem`, which took a component (use `renderMenuItem({ assistiveText, isSelected, option })`; `selected` is now `isSelected`)
  - `SimpleDataTable` `onRenderSubHeadingRow` (use `renderSubHeadingRow`, which gets the same data without `key`; the table sets the row's key)
  - `MenuDropdown` `listItemRenderer`, which took a component (use `renderMenuItem({ icon, isSelected, option, optionIndex })`)
  - `SplitViewListbox` `listItem`, which took a component (use `renderListItem({ isFocused, isSelected, isUnread, item })`)

### Fixed

- `Popover`: apply `classNameFooter` (and deprecated `footerClassName`) when rendering walkthrough footers via `footerWalkthroughActions` / `stepText` ([#2744](https://github.com/salesforce/design-system-react/issues/2744))
- `Carousel`: autoplay advances through every panel instead of stalling after the first tick, and the slides follow the panel on previous/next, indicator and arrow key navigation instead of lagging a click behind (or staying put) while the indicators move
- `Icon`, `ButtonIcon` and `InputIcon`: inline SVG icons (the `icon` prop) keep `aria-hidden`, so screen readers no longer expose them as unnamed images ([#3262](https://github.com/salesforce/design-system-react/pull/3262))
- `DynamicIcon`: the waffle variant's `<button>` has `type="button"`, so clicking it no longer submits a surrounding form ([#3261](https://github.com/salesforce/design-system-react/pull/3261))
- `Accordion`: a JSX `summary` without `title` no longer renders `title="[object Object]"` ([#3253](https://github.com/salesforce/design-system-react/pull/3253))
- `MenuDropdown`: opening a dropdown closes the one already open ([#3265](https://github.com/salesforce/design-system-react/pull/3265))
- `Input`: holding a counter button reports a new value on every repeat, and the counter buttons disable at `minValue`/`maxValue` ([#3266](https://github.com/salesforce/design-system-react/pull/3266))
- `SimpleDataTable`: the deprecated `assistiveTextForSelectAllRows` and `assistiveTextForColumnSort` set their own text instead of each other's ([#3263](https://github.com/salesforce/design-system-react/pull/3263))
- `SplitViewListbox`: the bottom-right item text is titled with `bottomRightText` ([#3263](https://github.com/salesforce/design-system-react/pull/3263))
- `VerticalNavigation`: the selected item has `aria-current="page"` instead of `"true"` ([#3263](https://github.com/salesforce/design-system-react/pull/3263))
- `TabsPanel`: `disabled` is declared in the types ([#3263](https://github.com/salesforce/design-system-react/pull/3263))

## [11.0.0-alpha.6] - 2026-10-29

### Added

- `Tree`: `onSelect(event, { node, isSelected })` and `onRequestToggle(event, { node, isExpanded })`, both reporting the requested state. `onRequestToggle` fires only for real expand/collapse requests; Left arrow on an item or collapsed branch selects the parent through `onSelect` and leaves it expanded
- `SplitView`: `events.onToggle(event, { isOpen })`, where `isOpen` is the requested state
- `PillContainer`: `events` prop (`{ onClickPill, onRequestRemovePill }`), with the same `(event, { index, option })` signatures as the flat props
- `Tree`: `onScroll` data includes `ratio` (0–1, `0` when the list cannot scroll)
- Callbacks that took no arguments now receive `(event, data)`, so existing handlers keep working:
  - `Toast` `onRequestClose(event, { trigger })`: `trigger` is `'close-button'`, or `'timeout'` with `event` `undefined`
  - `Modal` and `WelcomeMat` `onRequestClose(event, { trigger })`: `'close-button' | 'escape' | 'click-outside'`
  - `DatePicker` `onRequestOpen(event, { trigger })` (`'input-click' | 'icon-click' | 'keyboard'`), `onRequestClose(event, { trigger })` (`'date-select' | 'escape' | 'enter' | 'click-outside'`; the outside-click event is the native `mousedown`/`touchstart`), and `onClose(undefined, { componentWillUnmount })`
  - `MenuDropdown` `onOpen(event, {})` and `onClose(event, {})`
- Exported data types for these callbacks, such as `TabsSelectData`, `MenuDropdownSelectData`, `ToastRequestCloseData`, `ModalRequestCloseData`, `PopoverRequestCloseTrigger`, `TreeNodeSelectData` and `SplitViewToggleData`
- `MenuDropdown`: `iconVariant` `bare-inverse` and `border-inverse`, and `iconSize="xx-small"`, matching `lightning-button-menu` ([#3235](https://github.com/salesforce/design-system-react/pull/3235))
- `Combobox` `events.onSelectActionItem(event, { option, value })` for `optionsSearchEntity` and `optionsAddItem` rows, and the `ComboboxActionItem` type ([#3243](https://github.com/salesforce/design-system-react/pull/3243))
- `Combobox` item option `category`, the grouping key for `comboboxAddSubheadings` ([#3252](https://github.com/salesforce/design-system-react/pull/3252))
- `TreeBranchNode` and `TreeItemNode` types ([#3252](https://github.com/salesforce/design-system-react/pull/3252))

### Changed

- **BREAKING**: `Tabs` `onSelect` is called as `onSelect(event, { selectedIndex, previousIndex })` instead of `onSelect(selectedIndex, lastIndex)`. Returning `false` no longer cancels the selection; to stop a tab change, pass `selectedIndex` and update it from `onSelect` only when the change should happen
- **BREAKING**: `MenuDropdown` `onSelect` is called as `onSelect(event, { option, optionIndex })`; the first argument was the option. Change `(option) => …` to `(event, { option }) => …`; handlers that read the second argument need no change. Clicking custom (non-`List`) content no longer calls `onSelect` with an empty option; use `onClose` instead. `SimpleDataTableRowActions` `onAction` is unchanged
- **BREAKING**: `Carousel` `onRequestAutoplayToggle` data `isAutoplayOn` is the requested state, not the current one. Replace `setIsAutoplayOn(!data.isAutoplayOn)` with `setIsAutoplayOn(data.isAutoplayOn)`. Timer-driven `onRequestAutoplayToggle` and `onRequestPanelChange` calls pass `undefined` as the event instead of `{}`, and `onRenderItem` is typed as `({ item }) => ReactElement`, the shape it is called with
- **BREAKING**: `SetupAssistant` `onStepToggleIsOpen` and `SetupAssistantStep` `onToggleIsOpen` data `isOpen` is the requested state. Replace `expanded[data.index] = !data.isOpen` with `expanded[data.index] = data.isOpen`. `data.step` is typed as the step's props, which is what it has always been at runtime
- **BREAKING**: `Popover` `onRequestClose` data always includes a `trigger` from `PopoverRequestCloseTrigger`. A trigger click while open reports `'triggerClick'` and a hover close reports `'mouseLeave'` (both passed `{}` before), and Escape passes the keydown event instead of `undefined`. `onOpen(undefined, { portal })` and `onClose(undefined, { componentWillUnmount })` have exported data types
- `DatePicker`: Down/Up in the closed input go through `onRequestOpen`, and Escape/Enter in the input go through `onRequestClose`, instead of setting internal state directly. Controlled pickers now open from the keyboard; uncontrolled pickers that pass `onRequestOpen` open from your handler, as they already did for clicks
- **BREAKING**: `Combobox` action rows (`optionsSearchEntity`, `optionsAddItem`) never call `onSelect` or enter `selection`. Click and Enter both call `events.onSelectActionItem` and close the menu; disabled action rows do nothing and render `aria-disabled="true"`. Move action-row handling out of `onSelect` ([#3243](https://github.com/salesforce/design-system-react/pull/3243))
- **BREAKING**: Prop types are discriminated unions without index signatures ([#3252](https://github.com/salesforce/design-system-react/pull/3252)):
  - `Combobox` item options use `category` instead of a non-structural `type` (still honored at runtime, with a development warning). `ComboboxProps` is a type alias: the listbox variants require `options`, and `variant="popover"` requires `popover` and `assistiveText.popoverLabel`. `onRenderMenuItem` and `menuItem` receive `ComboboxItemOption | ComboboxDeselectOption`
  - `MenuDropdownOption` is a union keyed on `type`; fields that do not apply to the option's `type` are a type error, and icon `category` is an `IconCategory`
  - `TreeNode` is `TreeBranchNode | TreeItemNode`; `type` must be `'branch'` or `'item'`, and `nodes`, `expanded` and `loading` are a type error on items
  - `ColorPickerProps` and `WelcomeMatProps` are type aliases keyed on `variant`, so props that a variant ignores are a type error
  - `NavigationItem`, `SplitViewHeaderProps` and `SplitViewListboxItem` no longer accept arbitrary keys. `SplitViewHeaderProps` extends `PageHeaderProps`, and `SplitViewListbox` is generic over its item type
  - `Textarea` `maxLength` is a `number` (a string still works at runtime and warns in development)

### Deprecated

- `Tree` `onClick` (use `onSelect`) and `onExpandClick` (use `onRequestToggle`). They keep their old payloads and behavior, log a one-time warning, and are ignored when the replacement is passed. Neither is required in the types any more
- `Tree` `onScroll` data `percentage` (use `ratio`)
- `SplitView` `events.onOpen` and `events.onClose` (use `events.onToggle`). They are called only when `onToggle` is absent
- `PillContainer` flat `onClickPill` and `onRequestRemovePill` props (use `events.onClickPill` and `events.onRequestRemovePill`)
- `Combobox` action item `onClick` (use `events.onSelectActionItem`) ([#3243](https://github.com/salesforce/design-system-react/pull/3243))

### Fixed

- `Toast`: an inline `onRequestClose` no longer restarts the `duration` timer on every parent render, so the toast auto-dismisses
- `Popover`: opening another popover closes the one already open (`onRequestClose` with `trigger: 'newPopover'` never fired)
- `MenuDropdown`: `onClose` fires once per close instead of twice, and `onSelect` receives the click event for mouse selection
- `DatePicker`: `onRequestClose` no longer fires when the calendar is already closed
- `Tree`: `onScroll` no longer reports `NaN` or `Infinity` when the list cannot scroll

### Removed

- **BREAKING**: Surface deprecated in 0.10.x, which already warned in development:
  - `InlineEdit` (`components/forms/input/inline`) and its `SLDSInlineEdit` alias. The `inlineEditTrigger` prop on `Input` stays.
  - `ModalTrigger` and its `SLDSModalTrigger` alias. Render `Modal` with `isOpen`; it already portals to `body`.
  - `Modal` props `title` (use `heading`) and `closeButtonAssistiveText` (use `assistiveText.closeButton`).
  - `Tooltip` prop `target` (use `onRequestTargetElement`) and the `variant` values `info` and `error` (use `theme`).
  - String `assistiveText` on `Avatar`, `Breadcrumb`, `Button`, `ButtonStateful`, `Checkbox`, `Search`, `Spinner`, `Textarea`, and `Tree`. Pass an object, such as `assistiveText={{ label: 'Loading' }}`; see each component's `assistiveText` type for its keys.
  - The `components/forms/checkbox` and `components/tabs/pane` aliases, which v11 never shipped as JavaScript, and the `Checkbox` prop `oldEventParameterOrder`, which v11 ignored. Import `components/checkbox` and `components/tabs/panel`.
  - The `FORMS_INLINE_EDIT` constant in `utilities/constants`.

## [11.0.0-alpha.5] - 2026-10-26

### Added

- `Button`: `xx-small` icon size ([#3228](https://github.com/salesforce/design-system-react/pull/3228))
- `ButtonStateful`: `success` and `text` variants ([#3234](https://github.com/salesforce/design-system-react/pull/3234))
- `Badge`: `color="info"` (`slds-theme_info`) ([#3229](https://github.com/salesforce/design-system-react/pull/3229))
- `Tooltip` `iconVariant` (`bare`, `error`, `inverse`, `warning`) for the default info-icon trigger, matching `icon-variant` on `lightning-helptext`. The default, `bare`, renders the same markup as before ([#3238](https://github.com/salesforce/design-system-react/pull/3238))
- `ProgressIndicator` `type="path"`, which renders the steps as SLDS Path stages (a listbox with a single tab stop and arrow-key navigation), with new `assistiveText.completedStage`, `assistiveText.currentStage`, `labels.stageNameBefore` and `labels.stageNameAfter` keys, and `variant="shade"` (`slds-progress_shade`) ([#3244](https://github.com/salesforce/design-system-react/pull/3244))

### Fixed

- The `@salesforce-ux/design-system` peer dependency accepts `^2.25.0-alpha.2` instead of exactly `2.25.0-alpha.2`, so installing into a project that already has a newer version no longer fails with `ERESOLVE`
- `SimpleDataTable`: with `fixedHeader`, the inline border and (with `joined`) border radius use the SLDS 2 hooks `--slds-g-color-border-1` and `--slds-g-radius-border-2` instead of hardcoded SLDS 1 values, so they follow the theme and dark mode
- Deep imports of `components/color-picker`, `components/filter`, `components/tree`, `components/grid` and `utilities/hooks` resolve at runtime, and the named exports of `components/menu-dropdown`, `page-header`, `popover` and `progress-ring` declared in their types are present. `npm run build` now imports every entry point through the `exports` map ([#3237](https://github.com/salesforce/design-system-react/pull/3237))
- `Accordion`: removing a panel no longer leaves a stale button ref, so arrow keys move focus to the remaining panels ([#3214](https://github.com/salesforce/design-system-react/pull/3214))
- `ButtonStateful`: moving the mouse off a button that has keyboard focus no longer blurs it ([#3224](https://github.com/salesforce/design-system-react/pull/3224))
- `Grid`: `Grid.Column` without `className` no longer renders `class="undefined slds-col"` ([#3239](https://github.com/salesforce/design-system-react/pull/3239))
- `Alert`: unmounting an `Alert` only restores focus that it stored itself, so it no longer moves focus to another component's stored element (for example an open `Popover` trigger) ([#3255](https://github.com/salesforce/design-system-react/pull/3255))

### Removed

- **BREAKING**: `utilities/design-tokens`, a stale 2018 copy of SLDS 1 token values. The deep imports `@salesforce/design-system-react/utilities/design-tokens/dist/palette-colors.common` and `.../salesforce-skin.common` no longer exist; use SLDS 2 styling hooks (`var(--slds-g-*)`) instead

## [11.0.0-alpha.4] - 2026-10-06

### Changed

- **BREAKING**: `DataTable` is renamed to `SimpleDataTable`, with no aliases for the old names. The import path moves from `components/data-table` to `components/simple-data-table`; every subcomponent (`DataTableColumn` → `SimpleDataTableColumn`, `DataTableCell`, `DataTableHighlightCell`, `DataTableRowActions`, `DataTableInteractiveElement`, `DataTableInteractiveLink`), its `SLDS`-prefixed alias, and every exported `DataTable*` type gets the same prefix. The display names change from `SLDSDataTable*` to `SLDSSimpleDataTable*` and the `DATA_TABLE*` constants in `utilities/constants` to `SIMPLE_DATA_TABLE*`, so update any custom cell that copies a display name by hand. ([#3226](https://github.com/salesforce/design-system-react/pull/3226))

### Removed

- **BREAKING**: DataTable column resizing. The `resizable` and `resizableOptions` props, the `DataTableResizableOptions` and `DataTableColumnWidth` types, `assets/styles/table.css`, and the `column-resizer` dependency are removed. `resizable` also implied `fixedHeader`, `fixedLayout`, and `keyboardNavigation`; set those props explicitly to keep the same layout and behavior. ([#3226](https://github.com/salesforce/design-system-react/pull/3226))

## [11.0.0-alpha.3] - 2026-09-28

### Changed

- `alpha` is now the package's default publish tag (`publishConfig.tag`), so a plain `npm install @salesforce/design-system-react` keeps resolving to 0.10.x. Earlier alphas set the tag only in the publish workflow. ([#3220](https://github.com/salesforce/design-system-react/pull/3220))

### Removed

- **BREAKING**: These components and their subcomponents ([#3195](https://github.com/salesforce/design-system-react/pull/3195)):
  - `AppLauncher` (`AppLauncherExpandableSection`, `AppLauncherLink`, `AppLauncherTile`)
  - `BrandBand`
  - `Expression` (`ExpressionCondition`, `ExpressionFormula`, `ExpressionGroup`)
  - `GlobalHeader` (`GlobalHeaderButton`, `GlobalHeaderDropdown`, `GlobalHeaderFavorites`, `GlobalHeaderHelp`, `GlobalHeaderNotifications`, `GlobalHeaderProfile`, `GlobalHeaderSearch`, `GlobalHeaderSetup`, `GlobalHeaderTask`)
  - `GlobalNavigationBar` (`GlobalNavigationBarButton`, `GlobalNavigationBarDropdown`, `GlobalNavigationBarLabel`, `GlobalNavigationBarLink`, `GlobalNavigationBarRegion`)
  - `LocationMap`
  - The `SLDS`-prefixed alias of each component above (`SLDSAppLauncher`, `SLDSBrandBand`, and so on)

### Fixed

- `DatePicker`: the calendar closes on an outside click when the component is uncontrolled ([#3199](https://github.com/salesforce/design-system-react/pull/3199))
- Dialog-based popups compute their floating position once per open instead of on every render ([#3210](https://github.com/salesforce/design-system-react/pull/3210))
- `Combobox`: restored focus on selected pills and multi-selection semantics ([#3213](https://github.com/salesforce/design-system-react/pull/3213))

## [11.0.0-alpha.2] - 2026-09-16

First v11 release on npm: a rewrite for React 19, TypeScript, and SLDS 2.

### Added

- Dependency on [`@salesforce-ux/design-system-2`](https://www.npmjs.com/package/@salesforce-ux/design-system-2), the SLDS 2 stylesheet package
- Light, dark, and system color schemes through the SLDS 2 `slds-color-scheme--*` body classes
- `useClickOutside` hook in `utilities/hooks/use-click-outside`, for internal use. `utilities/` is not public API and is no longer importable (see [Unreleased])

### Changed

- **BREAKING**: Requires React and React DOM ^19.2.0 (previously >= 16.8)
- **BREAKING**: Requires Node.js >= 24
- **BREAKING**: The package ships ES modules and CommonJS from `dist/`, with a package `exports` map, instead of the `lib/` and `module/` folders. Imports outside the `exports` map no longer resolve. The `@salesforce/babel-preset-design-system-react` preset is no longer needed.
- Components are migrated to TypeScript, many of them rewritten as function components, and the `.d.ts` files are generated from the source
- Popups are positioned with `@floating-ui/dom` instead of `popper.js`

### Removed

- **BREAKING**: These components and their subcomponents:
  - `Lookup` (`LookupDefaultFooter`, `LookupDefaultHeader`, `LookupDefaultSectionDivider`)
  - `Notification`
  - `Picklist` (and its `SLDSMenuPicklist` alias)
  - `TimePicker` (and its `Timepicker` alias)
  - The `SLDS`-prefixed alias of each component above (`SLDSLookup`, `SLDSNotification`, and so on)
- The `create-react-class`, `lodash.isequal`, `popper.js`, `react-onclickoutside`, `react-required-if`, and `react-text-truncate` dependencies
- IE11 support and polyfills

## [11.0.0-alpha.1] - 2026-09-16

Tagged on GitHub but never published to npm; the publish job failed. 11.0.0-alpha.2 has the same content.

## 0.10.65 and earlier

Release notes for the 0.10.x line are in [RELEASENOTES.md on the `0.10.x` branch](https://github.com/salesforce/design-system-react/blob/0.10.x/RELEASENOTES.md) and on [GitHub Releases](https://github.com/salesforce/design-system-react/releases).

[Unreleased]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.11...HEAD
[11.0.0-alpha.11]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.10...v11.0.0-alpha.11
[11.0.0-alpha.10]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.9...v11.0.0-alpha.10
[11.0.0-alpha.9]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.8...v11.0.0-alpha.9
[11.0.0-alpha.8]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.7...v11.0.0-alpha.8
[11.0.0-alpha.7]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.6...v11.0.0-alpha.7
[11.0.0-alpha.6]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.5...v11.0.0-alpha.6
[11.0.0-alpha.5]: https://github.com/salesforce/design-system-react/compare/11.0.0-alpha.4...v11.0.0-alpha.5
[11.0.0-alpha.4]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.3...11.0.0-alpha.4
[11.0.0-alpha.3]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.2...v11.0.0-alpha.3
[11.0.0-alpha.2]: https://github.com/salesforce/design-system-react/releases/tag/v11.0.0-alpha.2
[11.0.0-alpha.1]: https://github.com/salesforce/design-system-react/releases/tag/v11.0.0-alpha.1
