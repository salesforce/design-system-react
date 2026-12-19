/*
 * Recipes in `__examples__` import the package name, as an app does. In tests
 * and Storybook the name must resolve to the source, not to a `dist/` build
 * (see package-source-alias.ts).
 */
import { describe, expect, it } from 'vitest';
import * as root from '@salesforce/design-system-react';
import Button from '@salesforce/design-system-react/components/button';
import SourceButton from '../button';
import * as sourceRoot from '../index';

describe('package name alias', () => {
	it('resolves a component entry point to the source', () => {
		expect(Button).toBe(SourceButton);
	});

	it('resolves the root barrel to the source', () => {
		expect(root.Button).toBe(sourceRoot.Button);
	});
});
