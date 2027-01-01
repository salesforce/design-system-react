# Contributing to Design System React

Thank you for your interest in contributing! This guide will help you get started.

## Table of Contents

- [Setup](#setup)
- [Development Workflow](#development-workflow)
- [Adding a New Component](#adding-a-new-component)
- [Testing](#testing)
- [Code Style](#code-style)
- [Pull Request Process](#pull-request-process)
- [How we use AI](#how-we-use-ai)

## Setup

> Maintainers with push access to `salesforce/design-system-react` should clone it directly and push branches there instead of forking, so Chromatic visual review runs on your PR. Chromatic builds non-draft PRs only, so mark a draft PR ready for review to get a build.
>
> Chromatic does not run automatically for PRs from forks. A maintainer who can edit labels (triage access or higher) can run it after reviewing the changes by adding the `run-chromatic` label. The label is removed whenever new commits are pushed, so it must be re-applied for each update.

1. **Fork this repository** (button in upper right)

2. **Clone your fork locally**

   ```bash
   git clone git@github.com:[YOUR-USER]/design-system-react.git
   cd design-system-react
   ```

3. **Install dependencies** (Node >= 24 required; `nvm use` picks up `.nvmrc`)

   ```bash
   npm install
   npx playwright install chromium  # browser for the Vitest `browser` project
   ```

4. **Start Storybook**

   ```bash
   npm run storybook
   ```

   View components at http://localhost:6007

5. **Read the [Codebase Overview](docs/codebase-overview.md)** to understand conventions and best practices. If you work with an AI coding agent, it should read [AGENTS.md](AGENTS.md). When you change a public prop, update the [0.10.x → v11 migration guide](docs/migration-v11.md) and its snippet type-test (`docs/__tests__/migration-v11.type-test.tsx`).

## Development Workflow

### Commands

| Command             | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `npm run storybook` | Start Storybook dev server                              |
| `npm run dev`       | Start Vite dev server                                   |
| `npm test -- --run` | Run all tests once (bare `npm test` starts watch mode)  |
| `npm run test:ui`   | Run tests with Vitest UI (needs `@vitest/ui` installed) |
| `npm run lint`      | Lint all files                                          |
| `npm run lint:fix`  | Fix lint issues and format with Prettier                |
| `npm run typecheck` | TypeScript type checking                                |
| `npm run build`     | Build the library                                       |
| `npm run test:ci`   | Run everything CI runs (typecheck, test, build, lint)   |

### Creating a Feature Branch

```bash
git checkout -b feature/my-feature-name
```

## Adding a New Component

### 1. Propose the Component

Create a GitHub issue with:

- Component name and description
- List of proposed props with types
- Link to SLDS documentation

### 2. Create the Component Structure

```
components/
└── my-component/
    ├── index.tsx           # Main component export
    ├── my-component.tsx    # Component implementation
    ├── types.ts            # TypeScript interfaces
    ├── private/            # Internal sub-components
    │   └── sub-component.tsx
    ├── __docs__/
    │   └── MyComponent.stories.tsx  # Storybook stories (.jsx or .tsx)
    └── __tests__/
        └── my-component.test.tsx
```

### 3. Component Guidelines

- Use **functional components** with hooks
- Use **TypeScript** for all new components
- Add **forwardRef** for ref handling
- Add **displayName** for debugging
- Export from `components/index.ts`; its `.d.ts` is generated. Export any type used in the props by name from the component's `index`

### 4. Story Requirements

Stories should be in CSF (Component Story Format):

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import MyComponent from '../';

const meta: Meta<typeof MyComponent> = {
	title: 'Components/MyComponent',
	component: MyComponent,
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
	args: {
		// props
	},
};
```

### 5. Update Story Snapshots

Stories are picked up automatically from `components/**/__docs__/*.stories.{jsx,tsx}`, and each one (except portal-rendered stories, which can't be server-rendered) is also rendered into an HTML snapshot (`components/__tests__/__snapshots__/story-snapshots.test.jsx.snap`). After adding or changing stories, regenerate and commit the snapshots:

```bash
npm test -- --run -u
```

## Testing

### Running Tests

```bash
# Run all tests once
npm test -- --run

# Run tests with UI
npm run test:ui

# Run tests for a specific component (does NOT include story snapshots)
npm test -- --run components/button

# Regenerate story HTML snapshots after intentional markup changes
npm test -- --run -u
```

### Writing Tests

Tests use [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/):

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import MyComponent from '../';

describe('MyComponent', () => {
	it('renders correctly', () => {
		render(<MyComponent label="Test" />);
		expect(screen.getByText('Test')).toBeInTheDocument();
	});

	it('calls onClick when clicked', async () => {
		const onClick = vi.fn();
		render(<MyComponent label="Click me" onClick={onClick} />);
		await userEvent.click(screen.getByRole('button'));
		expect(onClick).toHaveBeenCalled();
	});
});
```

### Test Requirements

- Test all props
- Test user interactions (click, keyboard, focus)
- Test accessibility (ARIA attributes)
- Aim for 90%+ coverage; CI fails below the floor in `vitest.config.ts` (see [Coverage Expectations](docs/codebase-overview.md#coverage-expectations))
- Add or update a test in `scripts/__tests__/` for each script you add or change
- Story HTML snapshots updated and reviewed whenever stories or rendered markup change

## Code Style

### Formatting

This project uses [Prettier](https://prettier.io/) and [ESLint](https://eslint.org/):

```bash
# Fix all formatting issues
npm run lint:fix
```

### TypeScript

- Use explicit types for props
- Avoid `any` - use `unknown` or proper types
- Export types from `types.ts` files

### Naming Conventions

| Type             | Convention         | Example                            |
| ---------------- | ------------------ | ---------------------------------- |
| Component files  | kebab-case         | `my-component.tsx`                 |
| Story files      | PascalCase         | `MyComponent.stories.jsx` / `.tsx` |
| Type files       | lowercase          | `types.ts`                         |
| Components       | PascalCase         | `MyComponent`                      |
| Props interfaces | PascalCase + Props | `MyComponentProps`                 |

## Pull Request Process

### Before Submitting

Run `npm run test:ci` to do steps 1–4 in one go. It also checks the prop docs and installs the packed package into test consumers. A pre-push hook also checks story snapshots.

1. **Run linting**: `npm run lint`
2. **Run type check**: `npm run typecheck`
3. **Run tests**: `npm test -- --run` (unfiltered, so story snapshots are checked)
4. **Run build**: `npm run build`
5. **Test in Storybook**: `npm run storybook`
6. **Rebase on `master`** and resolve any conflicts

### PR Requirements

- Descriptive title and summary
- Link to related issue
- Screenshots for visual changes
- All CI checks passing

### Commit Messages

Use conventional commits:

```
feat: Add new Button variant
fix: Correct Modal focus trap
docs: Update README examples
chore: Update dependencies
```

Keep lint/format-only changes in a separate `style:` commit from functional changes so the diff is easy to review.

### Review Process

1. Maintainers will review your PR
2. Address any feedback
3. Once approved, your PR will be merged

## How we use AI

Maintainers and contributors use AI coding agents (for example, Claude Code) to write much of the code in this repo. The agent's output is a draft. The project's rules decide what merges, not the agent.

- **An agent writes a draft.** It follows [AGENTS.md](AGENTS.md), which lists the commands and the mistakes agents make most often in this repo.
- **A human reviews each diff.** The person who opens the PR reads every line before they ask for a review. A maintainer reviews each external contribution to runtime code before it merges, and reads every line of a PR labeled `needs code review` ([AGENTS.md](AGENTS.md#git-and-pull-requests) says which PRs get the label). The reviewer checks the design and the behavior, not only that the tests pass.
- **The gates must pass.** A PR cannot merge to `master` until the `CI` workflow passes. It runs `npm run test:ci`: the type check, the jsdom and real-browser tests, the story HTML snapshots, the build, the prop-doc check, the packed-install test and lint. Lint and unexpected console output both have a budget of 0.
- **A maintainer checks the visual changes.** Before a PR that changes rendered output merges, a maintainer runs Chromatic and reviews each visual change. Chromatic builds non-draft PRs from branches in this repo. For a PR from a fork, the maintainer adds the `run-chromatic` label.

Examples where review changed agent output:

- [Add path type and shade variant to progress-indicator (#3244)](https://github.com/salesforce/design-system-react/pull/3244): a second reviewer found 12 problems, such as markup that did not match the SLDS Path blueprint. One follow-up commit fixed them.
- [Flip the sort arrow only with slds-is-sorted_asc (#3278)](https://github.com/salesforce/design-system-react/pull/3278): review found that agent changes drew the sort arrow down in both directions. The fix states the root cause and adds a regression test.

When a review finds a mistake that agents can repeat, we add a rule to `AGENTS.md` or a lint rule, so the gate catches it next time.

## Accessibility

All components must be accessible:

- Keyboard navigable
- Proper ARIA attributes
- Screen reader compatible
- WCAG 2.1 AA compliant

## Questions?

- **Issues**: [GitHub Issues](https://github.com/salesforce/design-system-react/issues)
- **Stack Overflow**: Tag with `design-system-react`

---

Thank you for contributing!
