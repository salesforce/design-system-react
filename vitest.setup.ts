import '@testing-library/jest-dom';
import { expect, afterEach, vi } from 'vitest';
import { cleanup, configure } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';
import { resetWarnings } from './utilities/warning/warned-registry';
import './vitest.console-guard';

// Extend Vitest's expect method with methods from react-testing-library
expect.extend(matchers);

// Render every test in <StrictMode>, as an app from the quick start does, so
// StrictMode-only warnings and effects that break when React mounts them a
// second time fail here. A test can pass `{ reactStrictMode: false }` to
// `render` when it must count renders or effects.
configure({ reactStrictMode: true });

// Clean up after each test case (e.g. clearing jsdom)
afterEach(() => {
	cleanup();
	// Each test starts with no warn-once state, so a warning it expects is not
	// swallowed because an earlier test already printed it.
	resetWarnings();
});

// Mock window.matchMedia for components that use it
Object.defineProperty(window, 'matchMedia', {
	writable: true,
	value: vi.fn().mockImplementation((query: string) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn(),
	})),
});

// Mock ResizeObserver. Defined as a real class (not an arrow-returning vi.fn)
// because @floating-ui/dom's autoUpdate calls `new ResizeObserver(...)`, and a
// spy backed by an arrow implementation throws "is not a constructor" under new.
class ResizeObserverMock {
	observe = vi.fn();
	unobserve = vi.fn();
	disconnect = vi.fn();
}
global.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

// Mock IntersectionObserver (used by overlays, carousel, lazy content, and
// @floating-ui/dom's autoUpdate, which likewise constructs it with `new`).
class IntersectionObserverMock {
	observe = vi.fn();
	unobserve = vi.fn();
	disconnect = vi.fn();
	takeRecords = vi.fn().mockReturnValue([]);
	root = null;
	rootMargin = '';
	thresholds = [];
}
global.IntersectionObserver =
	IntersectionObserverMock as unknown as typeof IntersectionObserver;

// jsdom does not implement layout — stub the APIs overlay/positioning code
// (popover, combobox, date-picker, menu, tooltip, dialog) relies on.
if (!Element.prototype.scrollIntoView) {
	Element.prototype.scrollIntoView = vi.fn();
} else {
	Element.prototype.scrollIntoView = vi.fn();
}

if (!Element.prototype.getBoundingClientRect) {
	Element.prototype.getBoundingClientRect = vi.fn(() => ({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0,
		toJSON: () => {},
	})) as unknown as typeof Element.prototype.getBoundingClientRect;
}
