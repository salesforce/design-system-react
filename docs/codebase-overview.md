# Codebase Overview

This document provides an overview of the library's organization, conventions, and implementation patterns.

## Table of Contents

- [Creating a New Component](#creating-a-new-component) — **start here if you're implementing one**
- [Project Structure](#project-structure)
- [Component Architecture](#component-architecture)
- [Props Conventions](#props-conventions)
- [TypeScript Patterns](#typescript-patterns)
- [Compatibility & Support](#compatibility--support)
- [Performance & Bundle Size](#performance--bundle-size)
- [SLDS Alignment](#slds-alignment)
- [Testing](#testing)
- [Accessibility](#accessibility)
- [Best Practices](#best-practices)
- [Maintainability & Versioning](#maintainability--versioning)
- [Contributing](#contributing)

Everything after [Creating a New Component](#creating-a-new-component) is reference material: the _why_ and the edge cases behind each step. The walkthrough links to the relevant part of it as you go — you don't need to read it all up front.

---

## Creating a New Component

Follow these steps in order. Each links to the reference section with the full rule and rationale — check it when a decision here is ambiguous, otherwise keep moving.

### Before you start

1. Confirm the component maps to an approved SLDS pattern — see [Only Propose SLDS-Approved Components](#only-propose-slds-approved-components). If it doesn't exist in SLDS, stop and raise that before writing code.
2. Search `components/` for something with an overlapping shape (form element, overlay, composite list, etc.) and follow its conventions rather than inventing new ones — see [Do](#do).

### 1. Scaffold the folder

```
components/[component-name]/          # kebab-case
├── index.tsx                         # public export
├── [component-name].tsx              # implementation
├── types.ts                          # prop types
├── private/                          # internal-only sub-components (if any)
├── __docs__/
│   └── [Component].stories.tsx
└── __tests__/
    └── [component-name].test.tsx
```

Full rationale: [Project Structure](#project-structure), [Component Folder Structure](#component-folder-structure).

### 2. Write `types.ts` first

Commit to the prop contract before implementing:

- Extend the matching HTML attributes interface — [Extending HTML Attributes](#extending-html-attributes).
- Every prop with no safe default is required, not optional — [Required Props](#required-props).
- Mutually exclusive forms (e.g. `base`/`inline`/`popover`) are a discriminated union, never independent booleans — [Illegal States Unrepresentable](#illegal-states-unrepresentable).
- Name props by convention — `is*`/`has*`/`can*` booleans, `on*`/`onRequest*` callbacks, `className*` class targets — [Naming Conventions](#naming-conventions).
- Group all visible and assistive text into `labels`/`assistiveText` objects typed `ReactNode` — [Assistive Text and Labels](#assistive-text-and-labels).
- Never default a boolean to `true`; adding a default to an existing prop later is a breaking change — [Boolean Props & Defaults](#boolean-props--defaults).

### 3. Implement `[component-name].tsx`

- Functional component, `forwardRef` typed to the **actual rendered root element** (`HTMLButtonElement`, not generic `HTMLElement`) — [Functional Components with Hooks](#functional-components-with-hooks).
- `className`, `style`, and the forwarded `ref` land on the outermost element the component renders; every other node's class prop is suffixed (`classNameMenu`, `styleMenu`) — [DOM Node & Ref Conventions](#dom-node--ref-conventions).
- No local state for anything the parent could hold as a prop, and never mirror a prop into `useState` — [State & Coupling Principles](#state--coupling-principles).
- Use SLDS markup/classes, not bespoke CSS; follow the `variant`/`theme` split and don't render CSS-hidden elements — [Converting SLDS Markup to React](#converting-slds-markup-to-react).
- Callbacks are `(event, data) => void`, existence-checked before calling, never used for return-value contracts — [Callback Details](#callback-details).
- If this component composes others, it owns the single tab stop and roving/active-descendant focus — the consumer shouldn't have to — [Composed-Component Focus Behavior](#composed-component-focus-behavior).
- If rendered content must escape an ancestor's `overflow: hidden` (menu, dialog, tooltip, popover), portal it — [Portal-Based Overflow Escape](#portal-based-overflow-escape).

### 4. Add dev-time guardrails

Wire any deprecated prop, unrepresentable-by-types constraint, or `"prototype"`-status warning through `utilities/warning/*`, dev-only — [Deprecation Warnings](#deprecation-warnings), [Development Diagnostics Scope](#development-diagnostics-scope).

### 5. Write tests in `__tests__/`

- Cover every prop, every callback (assert the data payload, not just that it fired), and all keyboard/mouse interactions — [What to Test](#what-to-test).
- Target 90%+ coverage — [Coverage Expectations](#coverage-expectations).
- Add rendered-DOM accessibility assertions alongside RTL tests if `axe`/`jest-axe`/`vitest-axe` is available in the repo — [Automated Accessibility Assertions](#automated-accessibility-assertions).

### 6. Write the Storybook story

`__docs__/[Component].stories.tsx` doubles as the documentation source. Prop descriptions belong as JSDoc comments in `types.ts` — [Write clear prop descriptions](#props-interface) — don't hand-duplicate them in the story.

Set the story `title` to `Components/<classKey>`, using the `classKey` from the component's `component.json` (for example `Components/ButtonGroup`). Prop warnings link to the component's Storybook docs page by that name (see [Deprecation Warnings](#deprecation-warnings)), and `scripts/__tests__/storybook-doc-links.test.mjs` fails if a title does not match.

#### Writing stories

The stories are three things at once: the Storybook demo, the story HTML snapshots, and the examples in the LLM docs (`npm run build:llm-docs`, `dist/llms/components/<name>.md`). Write them so that each one works for all three. Button, ColorPicker and Modal follow this convention; use them as the reference.

A story file has two kinds of story:

- **Control stories** set only `args`. They drive the Controls panel, and the LLM docs write each one as one line of JSX under `### Variants`.
- **Recipe stories** render a typed `__examples__/<recipe>.tsx` file: a function component with its own state and handlers. Storybook shows that file as the story's code, with no Controls tab (args do not reach it), and the LLM docs show the file as it is.

```tsx
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseNeutralExample from '../__examples__/base-neutral';
import baseNeutralSource from '../__examples__/base-neutral?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<IconSettings iconPath="/assets/icons">
		<Story />
	</IconSettings>
);

const meta = {
	title: 'Components/Button',
	tags: ['controls'],
	component: Button,
	decorators: [iconSettingsDecorator],
	args: { onClick: fn() },
	argTypes: { onClick: { control: false } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

// A control story
export const Brand: Story = { args: { label: 'Brand', variant: 'brand' } };

// A recipe story
export const BaseNeutral: Story = {
	render: () => <BaseNeutralExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseNeutralSource),
};
```

- **Tag the kind of story.** The meta has `tags: ['controls']`, and each recipe story has `tags: ['!controls', 'recipe']`. The sidebar shows an icon for each kind (`.storybook/manager.js`), in line with the icon of the component's Overview (docs) page, and its tag filter can show one kind only. Write the tags in the story object: the Storybook indexer reads them statically, so a helper that returns them does not work.
- **Type the meta with `satisfies Meta<typeof X>`**, and the stories with `StoryObj<typeof meta>`. Then `tsc` checks each `args` value against the props.
- **Make each decorator a typed `Decorator` constant.** An inline decorator in a `satisfies Meta` object makes the args of a component with a union props type infer as `never`.
- **Use `fn()` for callbacks, and set `{ control: false }` on them** in `argTypes`. The LLM docs leave out `fn()` args.
- **Keep a controlled prop in sync with `useArgs`** (from `storybook/preview-api`) in a meta `render` that returns `<X {...args} />`, as ColorPicker does. If the meta `render` wraps the component (Modal renders a trigger button), the LLM docs show only the recipes.
- **A recipe imports from the package root** (`import { Button, type ButtonProps } from '@salesforce/design-system-react'`), not from `~/components` or a relative path, so an app can copy it without changes. Use a subpath (`@salesforce/design-system-react/components/<name>`) only for a module that the root does not export. Storybook, Vitest and `tsconfig.examples.json` resolve those paths to the source.
- **A recipe has no Storybook code and no app setup.** It does not use `IconSettings` (a decorator gives it) or call `Settings.setAppElement` (the app does that once; see the quick start in `docs/llms-rules.md`).
- **List each recipe the docs site shows** in the `site-stories` of `component.json`. `components/__tests__/site-stories.test.js` fails if a path does not exist.
- **Props that are not in the props type** (for example `data-*`) go in the JSX of a story `render`, not in `args`.
- `npm run typecheck` checks the `.tsx` stories and recipes with `tsconfig.examples.json`. The `.jsx` story files are not checked; convert one to this convention when you substantially change it.

### 7. Export and verify

- Add the export to `index.tsx`.
- Add the component to the package root, `components/index.ts`: the value and its `SLDS` twin, and its public types in an `export type { … }` list. The root names each type, so a new type does not reach the root until you add it to the list; `scripts/__tests__/root-type-exports.test.mjs` fails until you do. Leave deprecated types out of the root. Do not use `export type *`: it also adds each runtime value of the module as a type-only name.
- Confirm you haven't introduced a module-level side effect (`package.json`'s `"sideEffects": false` must stay accurate) — [Bundle Footprint](#bundle-footprint).
- No new runtime dependency without a bundle-size/risk writeup — [Runtime Dependency Budget](#runtime-dependency-budget).

### Reference implementation

A single component showing the conventions above applied together:

```tsx
// components/rating/types.ts
import type { HTMLAttributes, ReactNode } from 'react';

export interface RatingProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	'onChange'
> {
	/** Current rating value. */
	value: number;
	/** Maximum number of stars. */
	max: number;
	/** Whether the rating can be changed by the user. */
	isReadOnly?: boolean;
	/** Visible and assistive text, grouped for i18n. */
	labels?: {
		heading?: ReactNode;
	};
	assistiveText?: {
		star?: (data: { position: number }) => string;
	};
	/** Fires after the user commits a new value. */
	onChange?: (
		event: React.MouseEvent<HTMLButtonElement>,
		data: { value: number }
	) => void;
	/** Additional class name for the star row (root carries `.slds-rating`). */
	classNameStars?: string;
}
```

```tsx
// components/rating/rating.tsx
import React, { forwardRef, useCallback } from 'react';
import classNames from 'classnames';
import type { RatingProps } from './types';

const Rating = forwardRef<HTMLDivElement, RatingProps>(
	(
		{
			value,
			max,
			isReadOnly = false,
			labels,
			assistiveText,
			onChange,
			className,
			classNameStars,
			...rest
		},
		ref
	) => {
		const handleStarClick = useCallback(
			(event: React.MouseEvent<HTMLButtonElement>, position: number) => {
				if (!isReadOnly) {
					onChange?.(event, { value: position });
				}
			},
			[isReadOnly, onChange]
		);

		return (
			<div ref={ref} className={classNames('slds-rating', className)} {...rest}>
				{labels?.heading && (
					<span className="slds-rating__heading">{labels.heading}</span>
				)}
				<div className={classNames('slds-rating__stars', classNameStars)}>
					{Array.from({ length: max }, (_, index) => {
						const position = index + 1;
						return (
							<button
								key={position}
								type="button"
								disabled={isReadOnly}
								className={classNames('slds-rating__star', {
									'slds-is-selected': position <= value,
								})}
								aria-label={assistiveText?.star?.({ position })}
								onClick={(event) => handleStarClick(event, position)}
							/>
						);
					})}
				</div>
			</div>
		);
	}
);

Rating.displayName = 'Rating';

export default Rating;
```

Notice what this example does and why, tying back to the steps above: `value`/`max` are required (step 2), `isReadOnly` defaults to `false` not `true` (step 2), the ref is typed to `HTMLDivElement` because that's the actual root node (step 3), `className` lands on `.slds-rating` while the star row uses a suffixed `classNameStars` (step 3), text is passed via `labels`/`assistiveText` rather than hardcoded (step 2), and `onChange` is existence-checked and carries a data payload rather than relying on a return value (step 3).

### Before opening a PR — checklist

- [ ] Component maps to an approved SLDS pattern
- [ ] `types.ts`: no unnecessary optional props; mutually exclusive forms are a discriminated union
- [ ] `forwardRef` typed to the real root element, not a generic one
- [ ] `className`, `style`, and `ref` on the outermost rendered element; other targets use suffixed `className*`/`style*` props
- [ ] No prop mirrored into state; no `useState(props.x)`
- [ ] All visible/assistive text is a prop, grouped under `labels`/`assistiveText`
- [ ] Callbacks are `(event, data) => void`, existence-checked, no return-value contract
- [ ] Keyboard interaction and focus management implemented (and owned by the composing component if applicable)
- [ ] Overlay content, if any, portals rather than relying on consumer `overflow` overrides
- [ ] Tests cover every prop, callback, and interaction; ≥90% coverage
- [ ] Story HTML snapshots regenerated (`npm test -- --run -u`) and the diff reviewed
- [ ] No new dependency added without a bundle-size/risk writeup
- [ ] File(s) under 500 lines; split into `private/` sub-components if not
- [ ] Docs status (`component.json`, Storybook) reflects reality (`prod` vs. `prototype`)

---

## Project Structure

```
design-system-react/
├── components/           # React components
│   ├── utilities/      # Shared child components; internal ones in utilities/private/
│   └── [component]/
│       ├── index.tsx           # Public export
│       ├── [component].tsx     # Main implementation
│       ├── types.ts            # TypeScript interfaces
│       ├── private/            # Internal sub-components
│       └── __docs__/
│           └── Component.stories.tsx
├── utilities/            # Shared utilities (not public API, not importable)
│   ├── hooks/            # Custom React hooks
│   └── constants.ts      # Component display names
├── types/                # Shared TypeScript types
├── .storybook/           # Storybook configuration
└── docs/                 # Documentation
```

### Component Folder Structure

Each component follows this structure:

| File                     | Purpose                                            |
| ------------------------ | -------------------------------------------------- |
| `index.tsx`              | Public export, typically re-exports main component |
| `[component].tsx`        | Main component implementation                      |
| `types.ts`               | TypeScript interfaces for props                    |
| `private/`               | Sub-components not part of public API              |
| `__docs__/*.stories.tsx` | Storybook stories                                  |

Components not in a `private` folder are considered public API and fall within the scope of semantic versioning for breaking changes.

**Public surface.** The package `exports` map is the contract. The public entry points are the root (`.` and `./components`), `./components/<name>`, and documented subcomponent files such as `components/accordion/panel`. `utilities/**`, every `private/` folder, and the `check-props` modules are blocked (`ERR_PACKAGE_PATH_NOT_EXPORTED`), and no internal `.d.ts` is an entry point. `components/utilities` follows the same rule: its internal shared child components and helpers are in `components/utilities/private/`, and a module stays at the top level (such as `components/utilities/UNSAFE_direction`) only when an example of another component uses it. A type used in a public prop signature must be declared in a public file, never under `utilities/` or `private/`, and exported by name from a public entry point: put shared ones in `types/common.ts` and re-export them from the root and the component; put a component's own in its `types.ts` (private files import them from there) and export them from its `index`. `npm run build` checks all of this (`scripts/check-package-exports.mjs`).

### Other Top-Level Directories

- `scripts/` - Build and release tooling. New scripts are TypeScript (`.ts`, run with `tsx`, type-checked by `tsconfig.scripts.json`); older `.mjs`/`.js` ones are converted when substantially changed. Each script has a test in `scripts/__tests__/` (see [Coverage Expectations](#coverage-expectations))
- `styles/` - Supplemental styles; use sparingly, prefer SLDS classes (see [SLDS Alignment](#slds-alignment))
- `utilities/` - Shared, non-component helpers (DOM/event helpers, ID generation, dev-only prop warnings — see [Deprecation Warnings](#deprecation-warnings))

---

## Component Architecture

### Presentational Components

Components in this library are **presentational** - they receive data via props and emit events via callbacks. Think of them as templates with event handling.

**Core principles:**

1. **Stateless by default**: Prefer controlled components where parent manages state
2. **Props in, events out**: Data flows down, events bubble up
3. **No side effects**: Components should be pure functions of their props

### Functional Components with Hooks

All new components should be functional components using React hooks:

```tsx
import React, { useState, useCallback, forwardRef } from 'react';
import type { MyComponentProps } from './types';

const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
	({ label, onClick, className, ...rest }, ref) => {
		const [isActive, setIsActive] = useState(false);

		const handleClick = useCallback(
			(event: React.MouseEvent<HTMLButtonElement>) => {
				setIsActive(true);
				onClick?.(event, { isActive: true });
			},
			[onClick]
		);

		return (
			<div ref={ref} className={className} {...rest}>
				<button onClick={handleClick}>{label}</button>
			</div>
		);
	}
);

MyComponent.displayName = 'MyComponent';

export default MyComponent;
```

### Key Patterns

- Use `forwardRef` for ref forwarding
- Always set `displayName` for debugging
- Use `useCallback` for event handlers passed to children
- Spread remaining props onto the root element

### State & Coupling Principles

- **Data is controlled; ephemeral UI state may be uncontrolled.** Anything that is app state (values, `checked`, dates, and any selection that drives other parts of the UI, such as the selected tab, row, or list item) is a required controlled prop with an `onChange` — no `default*` twin, no internal copy. The change callback is required too, since without it the control can't change, unless the control is `disabled` (or `readOnly`, where that prop exists): type it as a union such as `{ onChange: H } | { disabled: true; onChange?: H }` (see `CheckboxChangeProps`), and warn when it is missing through `utilities/warning/required-property` in `check-props.js`. Ephemeral UI state (`isOpen`, current carousel panel, hover/focus) may live inside the component (selection that is only a visual state of a menu, such as `aria-selected` on a highlighted option, also qualifies), with an optional controlled prop and optional `default*` prop. Rule of thumb: if the value would reasonably be stored in app (Redux) state, it is controlled. Decide controlled-vs-uncontrolled by whether the value prop is `!== undefined`, never by whether a callback was passed. In function components, use `useControllableState(props.isOpen, props.defaultIsOpen ?? false)` from `utilities/hooks`, and always call the callback with the requested state. A removed `default*` data prop is destructured so it never reaches the DOM, and warns through `check-props.js` with `utilities/warning/sunset-property`.
- **Limit component state.** If the parent application's state can handle it via a prop, don't introduce local state. New components should start out controlled and only add internal (uncontrolled) state if a real use case requires it.
- **One stateful component, many stateless sub-components.** Prefer a single top-level component that owns state, with child components driven purely by props (e.g. a `Tree` holds state, a `TreeNode` does not; frequently reused primitives like badges, pills, and icons generally shouldn't have state).
- **Group related form elements together.** Variants of the same underlying element (e.g. checkbox styles) belong in one component rather than duplicated across components, so fixes in one visual variant carry over to the others.
- **Favor loose coupling and weak connascence.** A contributor should be able to understand and change one piece of code without having to understand another. Prefer named-key objects over positional parameters (Connascence of Position) to keep coupling weak and refactor-safe.
- **Use a single return per function** rather than short-circuiting with multiple return statements.
- **Prefer functions over imperative loops** (e.g. `cats.filter(isKitten).map(getName)`) to avoid mutating variables outside functional scope.
- **Avoid variable mutation.** Don't use bare `push`, `pop`, `shift`, `splice`, `sort`, `reverse`, or `delete` on arrays/objects that are passed by reference — use the spread operator or `Array.concat()` instead. Unexpected mutation is a common cause of components not re-rendering with new props.
- **No DOM node queries.** Don't reach into the library's rendered output with `querySelectorAll()` from application tests. If a DOM node needs to be testable, surface it via a `ref` — once surfaced, that ref becomes part of the public API.
- **Limit production dependencies.** Adding a new external dependency to `dependencies` requires discussion — always weigh the total cost of ownership.
- **Don't seed state from props.** Initializing `useState(props.x)` couples the initial render to a prop value that may change later without the component reacting to it; treat this as an anti-pattern the same way `getInitialState` from props was in the class-component era.

---

## Props Conventions

### Naming Conventions

| Pattern               | Use Case                   | Example                           |
| --------------------- | -------------------------- | --------------------------------- |
| `is*`, `has*`, `can*` | Boolean props              | `isOpen`, `hasError`, `canEdit`   |
| `on*`                 | Event callbacks            | `onClick`, `onChange`, `onClose`  |
| `onRequest*`          | Pre-state-change callbacks | `onRequestClose`, `onRequestOpen` |
| `*Ref`                | Ref callbacks              | `inputRef`, `buttonRef`           |
| `className*`          | Additional class names     | `className`, `classNameContainer` |

**Exception:** props that pass straight through to a DOM element keep their HTML attribute name and take no `is*`/`has*` prefix (`disabled`, `checked`, `required`, `readOnly`, `hidden`). The prefix applies to library-defined booleans such as `isDismissible` or `isInverse`.

### Callback Conventions

Event callbacks should follow this signature:

```tsx
// Pattern: (event, data) => void
onChange?: (
  event: React.ChangeEvent<HTMLInputElement>,
  data: { value: string }
) => void;
```

**Guidelines:**

- First parameter: the event (or `undefined` if no event)
- Second parameter: object with named data properties
- Never use return values to communicate back to the component

### Pre-state vs Post-event Callbacks

| Prefix       | Timing              | Example                                           |
| ------------ | ------------------- | ------------------------------------------------- |
| `onRequest*` | Before state change | `onRequestClose` - requests close, parent decides |
| `on*`        | After event         | `onClose` - fires after component closed          |

### Assistive Text and Labels

Group text props in objects for internationalization:

```tsx
interface Props {
	assistiveText?: {
		closeButton?: string;
		icon?: string;
	};
	labels?: {
		heading?: string;
		cancel?: string;
		save?: string;
	};
}
```

Don't concatenate strings within a component to build visible text — that assumes you know every language's word order. Pass full strings in via props; only non-visible, programmatic keys may be concatenated. If text mixes data and words, use a before/after key or a callback that returns the composed value. Visible text props should generally accept `ReactNode` (not just `string`) so consumers can pass italics, bold, or tooltips.

### Required Props

Use non-optional (required) properties in your `types.ts` interface whenever a prop has no sensible default. This is the TypeScript equivalent of the old `PropTypes.isRequired` convention: it keeps a component's API explicit, minimizes internal conditionals, and pushes complexity to the caller rather than hiding it in fallback logic.

Make the decision when you add the prop. After 11.0.0, a change from optional to required is a breaking change, so the decision is permanent:

- A prop that the component always needs is required (VerticalNavigation `selectedId: string | null`, VisualPickerLink `href`, the Tabs `value`/`selectedIndex` union).
- A prop that the component needs only in some states stays optional, and `check-props` warns at runtime when it is missing. Examples: `onChange` unless `disabled` (Checkbox, Slider, DatePicker, RadioGroup, ColorPicker, ButtonStateful) and Tree `onSelect`. Do not add a discriminated union only to make such a prop required. The extra type complexity costs more than the check adds.

### Boolean Props & Defaults

- Never default a boolean prop to `true`. HTML attributes like `checked` default to a truthy presence, but JSX should not force consumers to write `propName={false}`; prefer the inverse wording instead (`isInline` rather than `isModal`, defaulting to `false`).
- Adding a _default_ value to an existing prop is a breaking change if it visibly changes existing output. Defaults are safe for brand-new props or props that don't affect current markup.

### DOM Node & Ref Conventions

- `className`, `style`, and the forwarded `ref` all land on the same node: the outermost element the component renders. For most components that's the node carrying `.slds-[COMPONENT]`. Where the component adds a wrapper around it (Popover's trigger wrapper, Spinner's `.slds-spinner_container`), the wrapper is the root and the SLDS node gets a suffixed prop (`classNameDialog`, `classNameSpinner`). For portal-rendered components, the root is the outermost element the component renders inside the portal (Modal's `section.slds-modal`), and the portal node gets `classNamePortal`.
- Every other node's classes and inline styles use a suffixed prop named for the part: `classNameMenu`, `classNameContainer`, `styleFooter`. Never prefix (`menuClassName`, `footerStyle`).
- Type a class prop as `ClassNameValue` (`types/common.ts`), the argument that `classnames` accepts (as `clsx` `ClassValue` does): a string, an object of class names, or a nested array of them, with `false`, `null` and `undefined` adding no class. Pass the prop to `classnames`; do not type it as `string` only, or as `string | string[] | Record<string, boolean>`, which rejects `['a', isActive && 'b']`.
- Limit `ref` usage to tasks like measuring or focusing a DOM node — not as a general escape hatch.
- No global `window`/`document` access without checking for existence first; their presence isn't guaranteed (e.g. SSR).
- Don't attach listeners directly to `window` inside a component. If a component needs to respond to viewport changes, let the consuming application listen and drive it via props.
- When a component needs to expose multiple internal DOM nodes to a parent, use a `refs` object with semantic keys (`refs={{ triggerButton: (el) => {...} }}`) rather than overloading the reserved `ref` prop. This pattern is still used in components like `Accordion`.

### Callback Details

- Event callbacks should never communicate back to the component via a return value — use `event.preventDefault()` or explicit data-object keys instead.
- Public callback props should be checked for existence before being invoked (`props.onClick?.(...)`). Use required props internally for callbacks a private child component can't function without.
- `on*` names are for events only. Consumer-supplied content is a slot or a render prop, following shadcn/Radix (slots), React Aria and Base UI (render props):
  - **Slot**: content that doesn't depend on the component's state. Accept a `ReactNode` with a noun name (`actions`, `content`, `figure`), not a zero-argument function.
  - **Render prop**: content that depends on the component's data or state. Name it `render<Part>` and type it `(data) => ReactNode`, e.g. `renderItem({ item })` or `renderMenuItem({ isSelected, option })`. Pass one data object, with `is*` names for state, so fields can be added later. The component calls the function; it doesn't mount it as a component, so don't accept `ComponentType` props for content. Consumers with a component write `renderMenuItem={(data) => <MyItem {...data} />}`.
  - **Element prop**: an element the component configures, not just renders, by cloning it or reading its props (e.g. Combobox `input` and `popover`, Input `fieldLevelHelpTooltip`, File `icon`). Type it `ReactElement<XProps>`. Everything else that is only rendered, including slots and render prop return values, is `ReactNode`, even when an example passes a single element.
  - The component keeps the element that carries roles, ARIA, focus, and `key`; the render prop returns what goes inside it. Table rows are the exception: `renderSubHeadingRow` returns the `<tr>`, because the table body has no wrapper to keep.
- All DOM `id` attributes should be unique to the page. A top-level component's `id` prop should be generated by default (this codebase uses `nanoid` via `utilities/generate-id`) but remain overridable by the consumer, which keeps DOM snapshots deterministic. Sub-component IDs should be derived from the parent's `id`, e.g. `` `tab-panel-${componentId}-${panelId}` ``.
- Type IDs as `string`, never `string | number`: the `id` prop, item and option `id`s (`CarouselItemData.id`, `PillOption.id`), and any ID passed to a callback. IDs end up in DOM `id`s, `key`s and `aria-*` references, which are strings, and a union makes every consumer handler accept both. Examples and tests pass string IDs (`id: '1'`, not `id: 1`).

### Component Composition Over Prop Drilling

Prefer accepting a pre-configured child component instance over adding new props that just alias an existing component's API — e.g. `<SimpleDataTableRowActions dropdown={<MenuDropdown options={...} />} />` rather than inventing `dropdownOptions` on the parent. The parent shallow-merges its own props into the passed component, with the caller's props taking precedence. This keeps each piece separately documented and avoids duplicate PropType/interface surface area, at the cost of being easier to misuse — use with caution, since overriding internal logic this way can break a component.

### Illegal States Unrepresentable

When a component has mutually exclusive forms (e.g. an input that's either `base`, `readonly`, or rendered inside a `popover`), model that as a discriminated union in `types.ts` rather than a set of independently optional booleans:

```tsx
type ComboboxVariantProps =
	| { variant: 'base' }
	| { variant: 'inline-listbox' }
	| { variant: 'popover'; popoverProps: PopoverProps }
	| { variant: 'readonly' };
```

Independently optional booleans (`isPopover?: boolean; isReadonly?: boolean; ...`) let invalid combinations compile even though they can't be rendered correctly. A discriminated union makes the illegal combination a type error instead of a runtime bug. This is the same problem the `variant`/`theme` conventions in [SLDS Alignment](#slds-alignment) exist to prevent — the union is how you enforce it in the type system rather than just in prose.

### Named Props Over Positional Contracts

Expose behavior-determining structure through named props, not through the order of `children` (e.g. `<Tabs><Tab /><Tab /></Tabs>` where position implies meaning). Positional contracts are strongly connascent — reordering children silently changes behavior, and you can't deprecate one "slot" independently of the others. Prefer named props (`primaryTab`, `items={[...]}`) or named slot props (`renderHeader`) so each piece of the contract can evolve on its own.

**Exception — library-component children.** A parent may read or `cloneElement` props on its children when every accepted child is an existing library component with typed props (e.g. `Tabs` → `TabsPanel`, `RadioGroup` → `Radio`, `Accordion` → `AccordionPanel`). Type the accepted children (`ChildrenOf<XProps>` from `types/common`, `ReactElement<XProps>`, or exported subcomponents), keep injected props out of the child's public type (an internal `XInjectedProps` interface that the implementation takes alongside `XProps`), and match by component reference with `isElementOfType` (`utilities/is-element-of-type`) rather than `displayName`. When the parent merges a child element's props with its own, the consumer's props win when present; `mergeProps` (`utilities/merge-props`) does this and also composes handlers and refs and joins `className`. Slots that accept arbitrary consumer elements (a popover or tooltip trigger, a custom menu trigger) are not covered; use a named prop, render prop, or slot instead. Triggers use a `trigger` prop typed `TriggerRender<TriggerProps>`: an element, merged with `mergeProps`, or a function that receives the trigger props (`renderTrigger` handles both). `Popover` is the exception: its `children` is the element it attaches to, which may be a non-interactive anchor such as a walkthrough target (`openOn="none"`, which leaves the anchor untouched), so it stays a child.

### Decoupled Interactive Behavior

Complex interactive logic — focus management, roving `tabindex`, keyboard navigation, ARIA state transitions — should be authored once as a shared hook in `utilities/hooks/` and consumed by every component that needs it, not reimplemented per component. This keeps behavior consistent across components that share a UX pattern (e.g. menu-like keyboard navigation in `Combobox`, `MenuDropdown`, and `RadioButtonGroup`) and means a fix or an a11y improvement only has to happen in one place.

### Deprecation Warnings

When sunsetting or renaming a prop, keep the old prop working and emit a development-only console warning rather than removing it outright. This codebase's `utilities/warning/*` helpers (`deprecated-property`, `sunset-property`, `only-one-of-properties`, `if-one-then-both-required-property`, `has-children-without-display-name-of`) exist for exactly this — wire new deprecations through them (guarded by `process.env.NODE_ENV !== 'production'`) instead of inventing ad hoc warnings per component.

End the warning text with the component's docs link: in `check-props.js`, `getComponentDocFn(componentDoc)` from `utilities/get-component-doc` returns a function whose result is `See the documentation: <url>`. The URL is the component's Storybook docs page on https://opensource.salesforce.com/design-system-react/ (`?path=/docs/components-<classkey>--docs`), made from `component.json` `classKey`. Storybook has no anchor for each prop, so the prop name you pass does not change the link.

Breaking changes to props, or a new SLDS version that changes markup in a breaking way, require a major version release — this library treats backward compatibility seriously and denies breaking changes except in rare, well-considered cases. Note that SLDS markup/class updates within the current design system release cycle are _not_ considered breaking, even though they may break consumers' markup-based test queries.

---

## TypeScript Patterns

### Props Interface

Define props in a separate `types.ts` file:

```tsx
// types.ts
import type { ReactNode, HTMLAttributes } from 'react';

export interface MyComponentProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	'onChange'
> {
	/** The component label */
	label: string;
	/** Optional icon to display */
	icon?: ReactNode;
	/** Whether the component is disabled */
	isDisabled?: boolean;
	/** Callback when value changes */
	onChange?: (
		event: React.ChangeEvent<HTMLInputElement>,
		data: { value: string }
	) => void;
}
```

### Extending HTML Attributes

Extend from appropriate HTML element attributes:

```tsx
// For button-like components
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

// For input-like components
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

// For div containers
interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}
```

### Generic Components

For components with generic data:

```tsx
interface DataTableProps<T extends { id: string }> {
	items: T[];
	onSelect?: (event: React.MouseEvent, data: { item: T }) => void;
}

function DataTable<T extends { id: string }>({
	items,
	onSelect,
}: DataTableProps<T>) {
	// ...
}
```

---

## Compatibility & Support

### Server-Side Rendering Readiness

Treat "no direct DOM/global access without an existence check" (see [State & Coupling Principles](#state--coupling-principles) and [DOM Node & Ref Conventions](#dom-node--ref-conventions)) as the thing that keeps SSR/RSC compatibility tractable: a component that never unconditionally touches `window`/`document` has no structural reason to require a client boundary except where it holds genuine interactivity. If this library is consumed inside an RSC-capable framework (e.g. Next.js App Router), that needs to be exercised by at least one integration test before being claimed as supported — an untested SSR claim fails the same way an untested React-version floor does.

---

## Performance & Bundle Size

### Bundle Footprint

`package.json` sets `"sideEffects": false`, which is the tree-shaking signal bundlers rely on to drop unused components — preserve it, and verify with a bundler analysis (not just by inspection) that importing one component doesn't pull in unrelated ones. Adding a top-level side effect anywhere in `components/` silently breaks this guarantee for the whole package, not just that component.

### Runtime Dependency Budget

The default is zero _new_ runtime dependencies beyond what's already in `dependencies` — the current lodash single-function packages, `classnames`, `react-modal`, `nanoid`, and similar are the existing budget, not a precedent for adding more of the same kind freely. Anything new (a headless interaction primitive, a date library, etc.) is a per-adoption exception that should come with its own bundle-size and transitive-risk note, not be added as a convenience. Check `package.json`'s dependency count as part of reviewing any PR that touches it, so an exception can't land unreviewed.

---

## SLDS Alignment

### Only Propose SLDS-Approved Components

This library should include only components that have an approved pattern in [Salesforce's Lightning Design System](https://www.lightningdesignsystem.com/). If a designer's use case conforms to an existing SLDS pattern, it should be implementable with this library. The library does not need to mirror Salesforce production exactly, but is open to customization that supports production patterns as long as they remain generic and flexible. If you're a Salesforce employee and need a component that doesn't exist in SLDS, please follow up with the Design Systems team rather than adding a bespoke, non-SLDS component.

### Converting SLDS Markup to React

- Use `variant` for structural/markup changes that are mutually exclusive (what SLDS usually calls a variant or modifier). Never let the mere presence of an event callback imply a markup change beyond the event itself — e.g. adding `onClick` shouldn't turn a `span` into an `a`.
- Use `theme` for a single mutually-exclusive `className` swap — typically an SLDS state or theme (`warning`, `error`, `offline`, `success`).
- Modifiers/states that _can_ coexist should be separate boolean props, so any combination is possible.
- Controlled/uncontrolled props like `isOpen` on dialogs and menus should be settable by the parent.
- SLDS hides certain elements purely with CSS (menus, dialogs, tab/accordion panels) — don't render them into the DOM when hidden.
- If a component is used incorrectly (e.g. a required `id` is missing from option items), prefer erroring via a `checkProps`-style warning over silently falling back (e.g. to an array index).
- ESLint may flag SLDS markup as suspicious. Ask the SLDS team or core maintainers before changing markup — it's often intentional — and disable the specific rule inline (`eslint-disable-line`) rather than removing the check globally.
- All filenames use kebab-case (`this-is-the-file`); convert spaces and camelCase to hyphens.

### Avoid Inline Styles and Non-SLDS Classes

Prefer existing SLDS CSS over inline styles or bespoke classes. If SLDS is missing something you need, file a bug against the [SLDS repository](https://github.com/salesforce-ux/design-system) (or the internal bug system) rather than working around it locally — some rare or temporary exceptions are approved case by case. When inline styles are unavoidable, use SLDS 2 global styling hooks (`var(--slds-g-*)`) rather than hardcoded values, so the style follows the active theme and dark mode.

---

## Testing

### Test Framework

This project uses:

- [Vitest](https://vitest.dev/) - Test runner
- [React Testing Library](https://testing-library.com/react) - DOM testing
- [@testing-library/user-event](https://testing-library.com/docs/user-event/intro) - User interaction simulation

### Writing Tests

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from '../';

describe('Button', () => {
	it('renders with label', () => {
		render(<Button label="Click me" />);
		expect(
			screen.getByRole('button', { name: 'Click me' })
		).toBeInTheDocument();
	});

	it('calls onClick with event data', async () => {
		const onClick = vi.fn();
		render(<Button label="Test" onClick={onClick} />);

		await userEvent.click(screen.getByRole('button'));

		expect(onClick).toHaveBeenCalledWith(
			expect.any(Object), // event
			expect.objectContaining({/* data */})
		);
	});

	it('is disabled when disabled is true', () => {
		render(<Button label="Test" disabled />);
		expect(screen.getByRole('button')).toBeDisabled();
	});
});
```

### What to Test

- All props render correctly
- Event callbacks fire with correct data
- Keyboard interactions work
- ARIA attributes are present
- Focus management is correct
- axe passes in the open or expanded state (see [Automated Accessibility Assertions](#automated-accessibility-assertions))

A breaking change should always cause at least one test to fail — if it wouldn't, add a test for it.

### Coverage Expectations

Aim for 90%+ test coverage per component, checked via the coverage summary from `npm run test:coverage`. The coverage number counts the runtime code in `components/` and `utilities/`, including files that no test loads. `npm run test:ci` fails when a metric is below its floor in `coverage.thresholds` (`vitest.config.ts`), and CI prints each metric and its floor in the job summary. Add tests to stay above the floor. Raise the floor when coverage goes up. Lower it only in a PR that removes tested code, and say why in the PR body. A run filtered to some test files covers only part of the code, so `--coverage` on a filtered run fails the floor; check the floor with an unfiltered run.

Scripts and lint rules are not in the coverage number, but they need tests too. Every script in `scripts/` needs a test in `scripts/__tests__/`, and every rule in `eslint-rules/` needs a test in `eslint-rules/__tests__/`. When you add or change a script, add or update its test in the same PR.

High coverage doesn't guarantee correct logic, but low coverage is a reliable signal of insufficient testing. Components should also be able to render without a DOM available — guard any `document`/`window` access accordingly.

### Running Tests

```bash
npm test -- --run           # Run all tests once (bare `npm test` is watch mode)
npm test -- --run -u        # Also regenerate story HTML snapshots
npm run test:ui             # Run with Vitest UI
npm run test:coverage       # Run once with coverage
```

Every Storybook story (except portal-rendered ones, which can't be server-rendered) is also rendered into an HTML snapshot (`components/__tests__/__snapshots__/story-snapshots.test.jsx.snap`), so stories are test fixtures as well as documentation. A run filtered to one component's folder does not include that suite — finish with an unfiltered run.

`components/__tests__/conformance.test.jsx` renders every export from `components/index` and checks it against the [DOM Node & Ref Conventions](#dom-node--ref-conventions): `data-*`/`aria-*` props reach the DOM, `className`, `style` and `ref` land on the outermost element, and a consumer `onClick` runs alongside the component's own click handling. A new export fails the suite until it has a fixture there. A component that doesn't meet a check yet is listed in that file's `exemptions` with the reason, and an exemption that starts passing fails too, so remove it when you fix the component.

```bash
npm run api:check          # Fail if the public API snapshot in api/ is stale
npm run api:update         # Regenerate it after an intentional type change
```

The public TypeScript API is snapshotted in `api/` (`scripts/api-report.ts`): the `.d.ts` that `npm run build` emits (`tsc`, the internal-type prune, and the node16 `.js` specifiers) for every file the `package.json` `exports` map publishes, comments stripped, one file per component. Files the map blocks with `null` (`utilities/`, `private/` folders including `components/utilities/private`, `check-props`) appear only when a public type references them. `test:ci` (so the CI `verify` job, on every pull request) and the pre-push hook run `api:check`, the same way they check the story HTML snapshots. Review the `api/` diff like the story snapshot diff: it is the type change consumers will see. The `.api.d.ts` files are a review report, not compiled TypeScript: each one joins several modules, so their imports do not resolve. No tsconfig may include `api/`.

---

## Accessibility

### Requirements

All components must be:

- Keyboard navigable
- Screen reader compatible
- WCAG 2.2 AA compliant

### ARIA Guidelines

- Use semantic HTML elements when possible
- Add ARIA attributes only when needed
- Test with screen readers (NVDA, VoiceOver)

### Focus Management

```tsx
// Use refs for programmatic focus
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
	if (isOpen) {
		inputRef.current?.focus();
	}
}, [isOpen]);
```

### Keyboard Navigation

Implement standard keyboard patterns:

- `Enter`/`Space` - Activate buttons
- `Escape` - Close dialogs
- `Arrow keys` - Navigate menus
- `Tab` - Move between focusable elements

### Right-to-left

`DirectionSettings` (`components/direction-settings`) puts the direction (`'ltr'` or `'rtl'`) in a React context. With no provider, the direction is `'ltr'`. A component reads it with `useDirection()` (`components/direction-settings/private/use-direction.ts`). It does not read the `dir` attribute or the locale. The app sets `dir="rtl"` on `<html>` for the layout, and loads a right-to-left build of the SLDS stylesheet, because SLDS ships a left-to-right stylesheet only. A nested `DirectionSettings` makes one region right-to-left.

The direction controls only what the components compute in JavaScript:

- **Arrow keys.** Write a Left or Right arrow handler for LTR, and pass the key through `logicalArrowKey(event.key, direction)` (`utilities/key-direction.ts`). In `'rtl'` it swaps `ArrowLeft` and `ArrowRight`.
- **Popup placement.** `Dialog` flips `left`/`right` and `start`/`end` with `mapPropToPopperPlacement` (`utilities/dialog-helpers.js`). It tells Floating UI that the layout is never right-to-left, so the placement does not flip twice. A `Portal` node gets `dir="rtl"` in a right-to-left region.
- **Icons.** `UtilityIcon` loads `symbols-rtl.svg` when `IconSettings` uses `iconPath`.

### Portal-Based Overflow Escape

Components whose rendered output must escape an ancestor's `overflow: hidden` — menus, dialogs, tooltips, popovers — must render through a portal rather than ask consumers to work around clipping with a manual `overflow` CSS override. This is already established practice in this library: `Modal` renders through `react-modal`'s portal (`portalClassName` prop), `DatePicker` exposes a `portalMount` prop so the consumer controls the mount point, and `Tooltip`'s default positioning modes use a portal (its `relative` mode explicitly opts out). Follow this pattern for any new overlay component instead of introducing a new clipping workaround.

### Composed-Component Focus Behavior

When a component composes others (e.g. a component rendering `Icon` internally, or a `Combobox`/`MenuDropdown` composing list items), the composing component owns keyboard/focus coordination: a single tab stop for the whole composite, plus correct roving/active-descendant behavior for its internal items. Don't push focus-management workarounds onto the consumer to make a composed component behave like one accessible widget — this is the accessibility corollary of [one stateful component, many stateless sub-components](#state--coupling-principles).

### Automated Accessibility Assertions

Manual ARIA guidelines and keyboard-pattern review (above) catch source-shape problems, but they can't prove that rendered ARIA relationships (`aria-controls`, `aria-activedescendant`, roving `tabindex`) actually resolve correctly once the DOM is rendered — composition and portals can put the rendered DOM in a different tree than the source JSX. Rendered-DOM accessibility assertions should run as part of a component's test suite in addition to manual review.

**Run axe on the open or expanded state.** A component that opens, expands or discloses content (a menu, listbox, popover, tooltip, dialog, calendar, accordion panel, tree branch) needs a `*.browser.test.jsx` test that renders it open and calls `expectNoAxeViolations()` from `components/__tests__/axe.ts`. The browser project loads the real SLDS stylesheet, so visibility, target size and contrast are real. A closed state proves little: the popup isn't rendered, and axe exempts `aria-expanded="false"` from `aria-controls`. Story snapshots render closed, which is how a combobox with no `aria-controls` shipped (#3289).

- `expectNoAxeViolations(context?, { rules })` checks `document.body` by default, so portaled content is included. It runs the rulesets the Storybook a11y addon runs, without the page-level rules (`region`, `landmark-one-main`, `page-has-heading-one`), and waits until any Dialog has been positioned.
- Call `notActEnvironment()` at the top of the `describe` for components that position through Dialog (menus, popovers, tooltips, the calendar), as `popover.browser.test.jsx` does; Floating UI's update resolves outside act().
- Disable a rule for one test only, through `rules`, with a comment saying why. Acceptable reasons are an SLDS blueprint DSR must follow (say which) or an axe false positive (say what axe misreads). Prefer narrowing `context` to turning a rule off for the whole render.

### Non-Accessible Contributions

Contributions that don't yet follow an approved accessible UX pattern are permitted but discouraged, and should be labeled `"prototype"` status (see each component's `component.json`) rather than `"prod"` — file a follow-up issue to close the accessibility gap.

### Resources

- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WAI-ARIA](https://www.w3.org/TR/wai-aria-1.2/)
- [ARIA in HTML](https://www.w3.org/TR/html-aria/) - reference for "should I put ARIA on this?"
- [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) - SLDS and this library target AA compliance

---

## Best Practices

### Do

- Keep components focused on one responsibility
- Use SLDS CSS classes (no custom inline styles)
- Make components work without JavaScript for SSR
- Document all props with JSDoc comments
- Handle edge cases gracefully
- Review similar existing components before proposing a new pattern — familiarize yourself with conventions already used elsewhere in the library
- Name internal (non-prop) event handlers with a `handle` prefix followed by the event, present-tense (`handleClick`, `handleNameChange`) — if you need to disambiguate two handlers for the same event, consider whether that's a sign you should split the component
- When rendering conditionally, prefer in this order: inline ternary, then `&&`, then an enum/lookup object, then a dedicated sub-component — each step trades conciseness for readability as the condition gets more complex

### Don't

- Mutate props or state directly
- Use `findDOMNode` (deprecated in React 18+)
- Add external dependencies without discussion
- Create components not in SLDS
- Use global DOM queries
- Short-circuit a function with multiple `return` statements — use a single return
- Spread unknown/rest props (`{...rest}`) onto a DOM node and then keep referencing the original destructured object elsewhere in the same render — once you've pulled named props out, use those variables consistently rather than reaching back into `props`

### File Size

Keep files under 500 lines. Split large components into sub-components.

### CSS

- Use SLDS utility classes
- Use [classnames](https://github.com/JedWatson/classnames) for conditional classes
- Avoid inline styles - use CSS custom properties if needed

```tsx
import classNames from 'classnames';

const buttonClass = classNames('slds-button', {
	'slds-button_brand': variant === 'brand',
	'slds-button_destructive': variant === 'destructive',
});
```

---

## Maintainability & Versioning

### Versioning & Support Policy

DSR follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) from 11.0.0 on. The [Breaking-Change Taxonomy](#breaking-change-taxonomy) below defines what counts as breaking.

| Release   | May contain                                                                                                                                                                                                                   |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Major** | Any API or behavior break as defined by the taxonomy, and removal of anything deprecated in an earlier minor.                                                                                                                 |
| **Minor** | Additions (components, props, callback data, exported types, entry points), deprecations, and layout or visual changes, including bumps of the `@salesforce-ux/design-system-2` devDependency DSR develops and tests against. |
| **Patch** | Fixes only: bugs, accessibility and security fixes that leave every documented contract in place.                                                                                                                             |

**Deprecation.** Anything deprecated during the 11.0.0 release candidates works only in those releases: 11.0.0 removes it. After 11.0.0, a deprecated prop, value, callback shape or component keeps working for at least one minor release before a major removes it. Each deprecation:

- is listed under `#### Deprecated` in the PR body's `### Changelog` section (the release PR copies it to `### Deprecated` in [CHANGELOG.md](../CHANGELOG.md)), with its replacement and the release that removes it (11.0.0 for an RC deprecation, otherwise the next major);
- logs a one-time development warning through `utilities/warning/deprecated-property.js` (see [Deprecation Warnings](#deprecation-warnings)), and nothing in production builds;
- is marked `@deprecated` in `types.ts`, so editors flag it in the generated `.d.ts`.

**CHANGELOG.** Every release has a section in [CHANGELOG.md](../CHANGELOG.md), in [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format. The section an entry sits under gives its level: `Added` and `Deprecated` are minor, `Fixed` is patch, `Removed` is major, and `Changed` is minor unless it starts with **BREAKING**. A **BREAKING** entry needs a major after 11.0.0 (during the 11.0.0 prereleases, any `alpha`/`beta`/`rc` can carry one) and says what to change. Pull requests don't edit the file: each PR writes its entries in the `### Changelog` section of its body (see [the PR template](PULL_REQUEST_TEMPLATE.md)), and `npm run release-pr` writes the release's section from the merged PRs (`scripts/changelog.ts`). Review that section in the release PR. New entries for the [migration guide](migration-v11.md) work the same way: a PR writes them in the `### Migration` section of its body, under a heading for each component, and the release PR adds them to "Per-component changes" (`scripts/migration-guide.ts`).

**Fix forward.** There are no long-lived maintenance branches for 11.x. Security, accessibility and bug fixes land on `master` and ship in the next patch or minor of the current major. This works because of the rules above and the [testing-query contract](#breaking-change-taxonomy): nothing is removed or renamed within 11, and role- and label-based tests keep passing, so upgrading to the latest 11.x is the way to get fixes. Consumers who want to control when changes arrive should:

- depend on a tilde range (`~11.y.0`) to take patches automatically and minors deliberately;
- run their own CI against the `rc` dist-tag (`npm install @salesforce/design-system-react@rc`) before each stable release.

The 0.10.x line predates this policy and gets maintenance releases from the [`0.10.x` branch](https://github.com/salesforce/design-system-react/tree/0.10.x) only.

### Breaking-Change Taxonomy

Consumers should know what a minor or patch release can and cannot change. The rule for rendered output: **a change is breaking if it can fail a consumer's [React Testing Library](https://testing-library.com/docs/queries/about/#priority) test that uses `getByRole` or `getByLabelText`.** Those two queries sit at the top of RTL's priority list. The other queries match content the consumer supplies or can override, so they are outside DSR's contract.

**Breaking: what `getByRole` sees.** For the same props, a minor or patch may not change:

- **Role:** each element's implicit or explicit `role`, including composite children (`option`, `menuitem`, `tab`, `treeitem`, `row`/`gridcell`).
- **Where the accessible name comes from:** if the name comes from a prop (e.g. `label`, `assistiveText.*`), it keeps coming from that prop. Default string _values_ are not part of the contract; consumers can override them.
- **State filters:** `checked`, `selected`, `expanded`, `pressed`, `current`, `level`, `hidden`, `disabled`/`aria-disabled`. If the open combobox matches `expanded: true` today, it keeps matching.
- **Interactions that change those states:** if `user.click(trigger)` or `user.keyboard('{ArrowDown}')` exposes a `listbox` or `menu` today, or sets `selected` on an `option`, it keeps doing so.

**Breaking: what `getByLabelText` sees.** Only that the label stays attached to its form control (`<label for>`, a wrapping label, or `aria-labelledby`), so `getByLabelText(consumerLabel)` still returns the input, select or textarea. The label text itself belongs to the consumer.

**Breaking: API surface.**

- Prop rename, prop type narrowing, or prop removal.
- Changing a callback signature: argument order, the event object, or the shape of the data object.
- Narrowing an exported type: removing a union member, making an optional field required, or changing a generic.
- Removing or renaming a public entry point (a subpath in the `exports` map: `.`, `./components`, `./components/<name>`) or a named export from one. `utilities/` and `private/` (including `components/utilities/private/`) are not entry points: the `exports` map blocks them, so changing their paths is never breaking. A type or value they declare is public only when a public entry point exports it (such as the root `UtilityIcon`), and then the rules above apply to it. The other `components/utilities/<name>` modules (`UNSAFE_direction`) are public entry points.
- Raising the minimum version of a peer dependency (`react`, `react-dom`, `@salesforce-ux/design-system`, `@salesforce-ux/design-system-2`). The `@salesforce-ux/design-system-2` peer range stays wide (`^2.264.1`): its minimum is raised within `^2` only when DSR markup needs newer SLDS classes, and that is a major, so routine SLDS refreshes bump only the devDependency.
- Removing or renaming a styling hook (a `className*` target or documented SLDS class consumers style against).
- Adding a default value to a prop that was previously required or had no default, if it changes rendered output for existing callers (see [Boolean Props & Defaults](#boolean-props--defaults)).

**Not breaking:**

- Markup and DOM-structure changes, _provided_ every `getByRole` and `getByLabelText` query still resolves the same way, and any externally exposed `ref` still resolves to an equivalent element. This is also why [Ref Typing](#compatibility--support) matters: a ref typed to the wrong element makes "equivalent element" ambiguous.
- Anything neither query can see: wrapper elements, element order inside a role, class names other than the styling hooks above, `id` values, and default visible text.
- Results of `getByText`, `getByPlaceholderText`, `getByDisplayValue`, `getByAltText`, `getByTitle`, `getByTestId` and `container.querySelector`. These are not part of the contract; write consumer tests with role and label queries.

The committed `api/` snapshot (see [Running Tests](#running-tests)) makes the type-level rows of this taxonomy visible in every PR diff. Defaults and styling hooks aren't expressed in types, so they still need review.

This is the concrete version of the backward-compatibility policy under [Deprecation Warnings](#deprecation-warnings): that section covers the _process_ (console warnings, major-version bump); this taxonomy covers _what counts_.

### Private-Component Enforcement

For consumers, the `private/` folder exemption (see [Component Folder Structure](#component-folder-structure)) is enforced by the `exports` map, which blocks every `private/` path. Inside the repo it is still a naming convention, not a lint-enforced boundary — there's no rule today that fails a build if code outside a component imports from another component's `private/` path. Treat closing that gap (e.g. an ESLint `no-restricted-imports` rule scoped to `**/private/**`) as a maintainability requirement, not a nice-to-have: without it, the exemption can be silently violated and the "private" folder stops meaning what it claims to.

### Development Diagnostics Scope

The [Deprecation Warnings](#deprecation-warnings) pattern (`utilities/warning/*`, gated on `process.env.NODE_ENV !== 'production'`) shouldn't be limited to prop deprecation. The same mechanism should fire for: a prop combination that violates a runtime constraint the type system can't express (e.g. "provide at least one of X or Y"), a violation of an accessibility rule that can't be statically checked, and a consumer using a component still marked `"prototype"` status (see [Non-Accessible Contributions](#non-accessible-contributions)). In every case, the warning must be dev-only — never ship as console noise in a production build.

---

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for detailed contribution guidelines.

When you add to a list or a table in these docs, in [AGENTS.md](../AGENTS.md) or in [ROADMAP.md](../ROADMAP.md), put the new item inside its topic, next to the related items. Do not add it at the end: two PRs that both add at the end conflict.
