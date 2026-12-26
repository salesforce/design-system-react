/*
 * Storybook landing page. The look follows the Lightning Design System 2 site;
 * the content is this library's own and comes from README.md and the
 * Salesforce multiframework styling guide.
 *
 * This file lives outside `components/**`, so the story-snapshot suite and the
 * Vitest projects never load it. All styling is inline and scoped to this
 * page's markup; nothing global is added to the canvas.
 */
import React from 'react';
import { linkTo } from '@storybook/addon-links';
import {
	ChevronSmallDownIcon,
	ContrastIcon,
	MoonIcon,
	SunIcon,
} from '@storybook/icons';
import { useGlobals } from 'storybook/preview-api';
import pkg from '../../package.json';
import slds2Pkg from '@salesforce-ux/design-system-2/package.json';
import heroImage from './hero.jpg';

const REPO = 'https://github.com/salesforce/design-system-react';
const STYLING_GUIDE =
	'https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-styling.html';
// The docs-site workflow copies dist/llms into the Storybook site root, next
// to iframe.html (where this story renders). Resolve against that root rather
// than the domain root, so it works under the GitHub Pages /design-system-react/
// subpath and on any other host.
const LLMS = './llms.txt';

// SLDS versions are `2.<Salesforce release>.<patch>`. Salesforce ships three
// releases a year, two numbers apart, and 244 was Summer '23, so the release
// name follows from the minor version (264 is Winter '27).
const releaseName = (version) => {
	const release = Number(version.split('.')[1]);
	const steps = Math.round((release - 244) / 2);
	const index = ((steps % 3) + 3) % 3;
	const season = ['Summer', 'Winter', 'Spring'][index];
	// Winter is named for the following year.
	const year = 23 + Math.floor((steps + 2) / 3);
	return `${season} ’${year}`;
};

const slds2Release = releaseName(slds2Pkg.version);

// Fluid spacing: `min` px at a 375px phone, `max` px from 1200px up, linear in
// between. Inline styles can't hold media queries, so clamp() does the work.
const clamp = (min, max) => {
	const slope = (max - min) / (1200 - 375);
	const base = min - slope * 375;
	return `clamp(${min}px, ${base.toFixed(2)}px + ${(slope * 100).toFixed(3)}vw, ${max}px)`;
};
// Side gutter shared by the hero, body and footer so they keep one left edge.
const GUTTER = clamp(16, 32);
// Height of the fade at the bottom of the hero, added to its bottom padding
// so the release line keeps the same clear space above the fade.
const HERO_FADE = 110;
const HERO_PAD = 'clamp(28px, 3.333vw, 72px)';

const TITLE_FONT =
	"'Salesforce Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";

// SLDS 2 tokens with fallbacks, so the page follows the Theme and Color Scheme
// toolbar like the components do.
const color = {
	heading: 'var(--slds-g-color-on-surface-3, #032d60)',
	text: 'var(--slds-g-color-on-surface-2, #2e2e2e)',
	muted: 'var(--slds-g-color-on-surface-1, #5c5c5c)',
	link: 'var(--slds-g-color-accent-2, #0176d3)',
	surface: 'var(--slds-g-color-surface-container-1, #fff)',
	codeBg: 'var(--slds-g-color-surface-container-2, #f3f3f3)',
	border: 'var(--slds-g-color-border-1, #e5e5e5)',
};

const styles = {
	page: {
		color: color.text,
		background: 'var(--slds-g-color-surface-1, #fff)',
		fontSize: '1rem',
		fontFamily: 'var(--slds-g-font-family, system-ui, sans-serif)',
		minHeight: '100vh',
	},
	hero: {
		position: 'relative',
		overflow: 'hidden',
		// Title and release line only, so equal space above and below the text
		// (3.333vw: about 47px at a 1400px desktop, never under 28px on
		// phones), plus the fade at the bottom. 30px more on top leaves room for
		// the hanging lines above the title.
		padding: `calc(${HERO_PAD} + 30px) 0 calc(${HERO_PAD} + ${HERO_FADE}px)`,
		color: '#fff',
		// Solid fallback (the image's base blue) keeps the white text readable
		// while the image loads.
		backgroundColor: '#3b4bd9',
		transition: 'background-color 300ms ease',
	},
	// The image sits on its own layer behind the text so it can be dimmed (dark
	// mode) and slowly drift (see useHeroGlow) without touching the text. The
	// 12% overscan keeps its edges out of view while it moves.
	heroImage: {
		position: 'absolute',
		inset: '-12%',
		backgroundImage: `url(${heroImage})`,
		// Anchor bottom-left so the orange/pink glow stays in view as the hero
		// crops on narrow or short viewports.
		backgroundPosition: 'left bottom',
		backgroundSize: 'cover',
		backgroundRepeat: 'no-repeat',
		transition: 'filter 300ms ease',
		willChange: 'transform, filter',
	},
	// Fades the bottom of the hero into the page. It uses the same surface
	// token as `page`, so it ends in white in light mode and the dark surface
	// in dark mode. Sits above the image and below the text.
	heroFade: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 0,
		height: HERO_FADE,
		// Eased stops, so a tall fade doesn't read as a flat band.
		background: `linear-gradient(to bottom, transparent, ${[20, 45, 75]
			.map(
				(mix, i) =>
					`color-mix(in srgb, var(--slds-g-color-surface-1, #fff) ${mix}%, transparent) ${30 + i * 20}%`
			)
			.join(', ')}, var(--slds-g-color-surface-1, #fff))`,
		pointerEvents: 'none',
	},
	// Lines hanging from the hero's top edge (see heroLines). Ends above
	// the hero fade so they never reach the page body.
	heroDeco: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: HERO_FADE,
		overflow: 'hidden',
		pointerEvents: 'none',
		transition: 'opacity 300ms ease',
	},
	// Same width and side padding as `main`, so the hero text and the body copy
	// share one left edge at every viewport width.
	heroInner: {
		maxWidth: 800,
		margin: '0 auto',
		padding: `0 ${GUTTER}`,
		position: 'relative',
	},
	// Light weight, as on the Lightning Design System for React site. Salesforce
	// Sans renders where installed; its license doesn't allow shipping it here.
	heroTitle: {
		margin: 0,
		fontFamily: TITLE_FONT,
		// Sized off the viewport so "Design System for React" stays on one line
		// down to a 320px phone (about 26px there), up to 64px on desktop.
		fontSize: 'clamp(1.5rem, 7.2vw, 4rem)',
		fontWeight: 300,
		lineHeight: 1.25,
		color: '#fff',
	},
	heroVersion: {
		margin: '16px 0 0',
		fontSize: '1rem',
		fontWeight: 400,
	},
	heroLink: { color: '#fff', textDecoration: 'underline' },
	main: {
		maxWidth: 800,
		margin: '0 auto',
		// No top padding: the hero's bottom fade already gives the space.
		padding: `0 ${GUTTER} ${clamp(40, 80)}`,
	},
	// On wide screens the Color Scheme menu sits in the right margin, level
	// with the body's first heading. `main` is centered, so this full-width
	// wrapper is the positioning box for the page's right edge.
	body: { position: 'relative' },
	h2: {
		margin: `${clamp(36, 56)} 0 16px`,
		// 20px on phones so section headings stay smaller than the hero title.
		fontSize: clamp(20, 28),
		fontWeight: 700,
		lineHeight: 1.25,
		color: color.heading,
	},
	h3: {
		margin: '32px 0 8px',
		fontSize: '1.125rem',
		fontWeight: 700,
		color: color.heading,
	},
	h4: {
		margin: '24px 0 8px',
		fontSize: '1rem',
		fontWeight: 700,
		color: color.heading,
	},
	p: { margin: '0 0 12px', fontSize: '1rem', lineHeight: 1.6 },
	pre: {
		margin: '0 0 16px',
		padding: '14px 16px',
		overflowX: 'auto',
		background: color.codeBg,
		border: `1px solid ${color.border}`,
		borderRadius: 8,
		fontFamily:
			'var(--slds-g-font-family-monospace, Consolas, Menlo, Monaco, monospace)',
		fontSize: '0.8125rem',
		lineHeight: 1.6,
	},
	code: {
		fontFamily:
			'var(--slds-g-font-family-monospace, Consolas, Menlo, Monaco, monospace)',
		fontSize: '0.875em',
	},
	link: { color: color.link, fontWeight: 600 },
	grid: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
		gap: 24,
	},
	card: {
		display: 'flex',
		flexDirection: 'column',
		padding: 24,
		background: color.surface,
		border: `1px solid ${color.border}`,
		borderRadius: 12,
	},
	cardTitle: {
		margin: '0 0 8px',
		fontSize: '1.125rem',
		fontWeight: 700,
		color: color.heading,
	},
	cardLink: {
		marginTop: 'auto',
		paddingTop: 12,
		color: color.link,
		fontWeight: 700,
		textDecoration: 'none',
		background: 'none',
		border: 0,
		padding: '12px 0 0',
		cursor: 'pointer',
		font: 'inherit',
		textAlign: 'left',
	},
	resources: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '12px 28px',
		margin: 0,
		padding: 0,
		listStyle: 'none',
	},
	// Legal footer, matching the Lightning Design System for React site.
	// Same column as `main`; the inner box carries the rule so it spans only
	// the text width.
	footer: {
		maxWidth: 800,
		margin: '0 auto',
		padding: `0 ${GUTTER} ${clamp(28, 48)}`,
		color: color.muted,
		fontSize: '0.875rem',
		lineHeight: 1.6,
	},
	footerLinks: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '4px 0',
		margin: '0 0 8px',
		padding: 0,
		listStyle: 'none',
	},
	footerInner: { paddingTop: 32, borderTop: `1px solid ${color.border}` },
	footerLink: { color: color.link },
	footerP: { margin: 0 },
	table: { width: '100%', borderCollapse: 'collapse', margin: '0 0 16px' },
	cell: {
		padding: '8px 12px 8px 0',
		borderBottom: `1px solid ${color.border}`,
		textAlign: 'left',
		verticalAlign: 'top',
	},
};

const Code = ({ children }) => <code style={styles.code}>{children}</code>;

const Snippet = ({ label, children }) => (
	<pre style={styles.pre} aria-label={label} tabIndex={0}>
		<code>{children}</code>
	</pre>
);

const ExternalLink = ({ href, children }) => (
	<a href={href} target="_blank" rel="noreferrer" style={styles.link}>
		{children}
	</a>
);

const LEGAL_LINKS = [
	[
		'Terms of Service',
		'https://www.salesforce.com/company/legal/sfdc-website-terms-of-service/',
	],
	['Privacy', 'https://www.salesforce.com/company/privacy/'],
	['Responsible Disclosure', 'https://www.salesforce.com/company/disclosure/'],
	['Trust', 'https://trust.salesforce.com/'],
	// Machine-readable docs index for coding agents (see the Explore card).
	['llms.txt', LLMS],
];

const LegalFooter = () => (
	<footer style={styles.footer}>
		<div style={styles.footerInner}>
			<nav aria-label="Legal">
				<ul style={styles.footerLinks}>
					{LEGAL_LINKS.map(([label, href], index) => (
						<li key={href}>
							{index > 0 && (
								<span aria-hidden="true" style={{ margin: '0 8px' }}>
									•
								</span>
							)}
							<a
								href={href}
								target="_blank"
								rel="noreferrer"
								style={styles.footerLink}
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</nav>
			<p style={styles.footerP}>
				© Copyright 2015-present Salesforce.com, inc.{' '}
				<a
					href="https://www.salesforce.com/company/legal/intellectual/"
					target="_blank"
					rel="noreferrer"
					style={{ ...styles.footerLink, textDecoration: 'underline' }}
				>
					All rights reserved
				</a>
				. Various trademarks held by their respective owners. Salesforce, Inc.
				Salesforce Tower, 415 Mission Street, 3rd Floor, San Francisco, CA
				94105, United States
			</p>
		</div>
	</footer>
);

const Card = ({ title, children, action }) => (
	<section style={styles.card}>
		<h3 style={styles.cardTitle}>{title}</h3>
		<p style={{ ...styles.p, margin: 0 }}>{children}</p>
		{action}
	</section>
);

// The Color Scheme toolbar items (see preview.js globalTypes.theme), with the
// same icons, so the page's own switch matches the toolbar's.
const SCHEMES = [
	{ value: 'light', title: 'Light', Icon: SunIcon },
	{ value: 'dark', title: 'Dark', Icon: MoonIcon },
	{ value: 'system', title: 'System', Icon: ContrastIcon },
];

const schemeStyles = {
	button: {
		display: 'inline-flex',
		alignItems: 'center',
		gap: 6,
		height: 32,
		padding: '0 8px 0 10px',
		border: `1px solid ${color.border}`,
		borderRadius: 4,
		background: color.surface,
		color: color.text,
		font: 'inherit',
		fontSize: '0.8125rem',
		fontWeight: 700,
		cursor: 'pointer',
	},
	menu: {
		position: 'absolute',
		top: 'calc(100% + 6px)',
		right: 0,
		zIndex: 1,
		minWidth: 140,
		margin: 0,
		padding: 4,
		listStyle: 'none',
		background: color.surface,
		border: `1px solid ${color.border}`,
		borderRadius: 6,
		boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
	},
	item: {
		display: 'flex',
		alignItems: 'center',
		gap: 8,
		width: '100%',
		padding: '7px 10px',
		border: 0,
		borderRadius: 4,
		background: 'transparent',
		color: color.text,
		font: 'inherit',
		fontSize: '0.8125rem',
		textAlign: 'left',
		cursor: 'pointer',
	},
};

// A copy of the toolbar's Color Scheme dropdown for this page. It sets the
// same `theme` global, so the canvas, sidebar and docs all follow it.
const ColorSchemeMenu = ({ scheme, onChange }) => {
	const [open, setOpen] = React.useState(false);
	const rootRef = React.useRef(null);
	const buttonRef = React.useRef(null);
	const itemRefs = React.useRef([]);
	const current = SCHEMES.find((item) => item.value === scheme) || SCHEMES[0];
	const CurrentIcon = current.Icon;

	React.useEffect(() => {
		if (!open) return undefined;
		itemRefs.current[SCHEMES.indexOf(current)]?.focus();
		const onPointerDown = (event) => {
			if (!rootRef.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener('pointerdown', onPointerDown);
		return () => document.removeEventListener('pointerdown', onPointerDown);
	}, [open, current]);

	const close = () => {
		setOpen(false);
		buttonRef.current?.focus();
	};
	const onMenuKeyDown = (event) => {
		const index = itemRefs.current.indexOf(document.activeElement);
		const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
		if (move) {
			event.preventDefault();
			const next = (index + move + SCHEMES.length) % SCHEMES.length;
			itemRefs.current[next]?.focus();
		} else if (event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			itemRefs.current[event.key === 'Home' ? 0 : SCHEMES.length - 1]?.focus();
		} else if (event.key === 'Escape' || event.key === 'Tab') {
			if (event.key === 'Escape') event.preventDefault();
			close();
		}
	};

	return (
		<div ref={rootRef} style={{ position: 'relative' }}>
			<button
				ref={buttonRef}
				type="button"
				aria-haspopup="menu"
				aria-expanded={open}
				aria-label={`Color scheme: ${current.title}`}
				onClick={() => setOpen((value) => !value)}
				onKeyDown={(event) => {
					if (event.key === 'ArrowDown') {
						event.preventDefault();
						setOpen(true);
					}
				}}
				style={schemeStyles.button}
			>
				<CurrentIcon aria-hidden="true" />
				{current.title}
				<ChevronSmallDownIcon aria-hidden="true" />
			</button>
			{open && (
				<ul
					role="menu"
					aria-label="Color scheme"
					onKeyDown={onMenuKeyDown}
					style={schemeStyles.menu}
				>
					{SCHEMES.map(({ value, title, Icon }, index) => {
						const selected = value === current.value;
						return (
							<li key={value} role="none">
								<button
									ref={(el) => {
										itemRefs.current[index] = el;
									}}
									type="button"
									role="menuitemradio"
									aria-checked={selected}
									tabIndex={-1}
									onClick={() => {
										onChange(value);
										close();
									}}
									style={{
										...schemeStyles.item,
										...(selected && {
											background: color.codeBg,
											color: color.link,
											fontWeight: 700,
										}),
									}}
								>
									<Icon aria-hidden="true" />
									{title}
								</button>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
};

// Tracks a media query, e.g. the OS dark-mode or reduced-motion setting.
const useMediaQuery = (query) => {
	const [matches, setMatches] = React.useState(
		() => typeof window !== 'undefined' && window.matchMedia(query).matches
	);
	React.useEffect(() => {
		const mql = window.matchMedia(query);
		const onChange = () => setMatches(mql.matches);
		onChange();
		mql.addEventListener('change', onChange);
		return () => mql.removeEventListener('change', onChange);
	}, [query]);
	return matches;
};

// Dark mode keeps the image's colors but roughly halves its brightness, so it
// sits beside the dark SLDS surface without glaring.
const heroFilter = (isDark, hue = 0) =>
	`${isDark ? 'brightness(0.5) saturate(1.15) ' : ''}hue-rotate(${hue}deg)`;

// A slow "pearl core" glow: the image layer breathes (scale), drifts and
// shifts hue, back and forth over 14s. Uses the Web Animations API
// so no stylesheet is needed; off when the user prefers reduced motion.
const useHeroGlow = (ref, isDark, reduceMotion) => {
	React.useEffect(() => {
		const layer = ref.current;
		if (!layer || reduceMotion || typeof layer.animate !== 'function') {
			return undefined;
		}
		const animation = layer.animate(
			[
				{
					transform: 'scale(1) translate(0, 0)',
					filter: heroFilter(isDark, 0),
				},
				{
					transform: 'scale(1.16) translate(-5%, 4%)',
					filter: heroFilter(isDark, -25),
				},
				{
					transform: 'scale(1.1) translate(4%, -3%)',
					filter: heroFilter(isDark, 18),
				},
			],
			{
				duration: 14000,
				easing: 'ease-in-out',
				direction: 'alternate',
				iterations: Infinity,
			}
		);
		return () => animation.cancel();
	}, [ref, isDark, reduceMotion]);
};

// Hero decorations: 17 thin lines in the image's gradient colors, hanging
// from the hero's top edge across its full width. The gaps between them are
// golden-ratio steps (φⁿ, n = 0–3) in an irregular, fixed order, scaled to
// the hero width, and each line has its own thickness and length, so the set
// looks hand-placed but is the same on every render. Lines over the text
// column stop short of the title; lines beside it run further down.
const HERO_LINE_COLORS = [
	'#ffb37a',
	'#ff8f8f',
	'#f7a1c4',
	'#d9a4ef',
	'#b48cf2',
	'#8f8ff5',
	'#7fb4ff',
];
const PHI = (1 + Math.sqrt(5)) / 2;
// Powers of φ for the 16 gaps, left to right.
const HERO_GAP_STEPS = [1, 0, 2, 1, 3, 0, 1, 2, 0, 1, 3, 1, 0, 2, 1, 2];
// Per line: thickness (1–4px), color index, and length (0–1 of the room it
// has).
const HERO_LINE_WIDTHS = [
	2, 1, 3.5, 1.5, 2.5, 1, 4, 1.5, 3, 1, 2, 4, 1.5, 3, 1, 2.5, 1,
];
const HERO_LINE_HUES = [0, 3, 5, 1, 6, 2, 4, 0, 5, 3, 1, 6, 4, 2, 5, 0, 3];
const HERO_LINE_LENGTHS = [
	0.7, 0.45, 1, 0.6, 0.85, 0.5, 0.95, 0.55, 0.8, 0.4, 0.9, 0.65, 1, 0.5, 0.75,
	0.6, 0.9,
];
// Each line's x position as a fraction of the hero width (4%–96%).
const HERO_LINE_X = (() => {
	const xs = HERO_GAP_STEPS.reduce(
		(acc, step) => [...acc, acc[acc.length - 1] + PHI ** step],
		[0]
	);
	const span = xs[xs.length - 1];
	return xs.map((x) => 0.04 + (x / span) * 0.92);
})();
// Clear space kept between a line and the text.
const DECO_GAP = 16;

// Measures the hero and the inked extent of its title and release line (not
// their full-width boxes), relative to the hero, so the lines can be laid out
// around the text. null until measured.
const useHeroTextBox = (textRef) => {
	const [box, setBox] = React.useState(null);
	React.useLayoutEffect(() => {
		const text = textRef.current;
		const hero = text?.parentElement;
		if (!text || !hero || typeof ResizeObserver === 'undefined') {
			return undefined;
		}
		const measure = () => {
			const heroRect = hero.getBoundingClientRect();
			const range = document.createRange();
			const rects = Array.from(text.children).map((child) => {
				range.selectNodeContents(child);
				return range.getBoundingClientRect();
			});
			setBox({
				width: heroRect.width,
				height: heroRect.height,
				left: Math.min(...rects.map((r) => r.left)) - heroRect.left,
				right: Math.max(...rects.map((r) => r.right)) - heroRect.left,
				top: Math.min(...rects.map((r) => r.top)) - heroRect.top,
			});
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(hero);
		observer.observe(text);
		return () => observer.disconnect();
	}, [textRef]);
	return box;
};

// Positions and sizes the lines for a measured hero (see useHeroTextBox).
const heroLines = (box) => {
	const overTextRoom = box.top - DECO_GAP;
	const sideRoom = box.height - HERO_FADE - DECO_GAP;
	return HERO_LINE_X.map((fraction, i) => {
		const width = HERO_LINE_WIDTHS[i];
		const left = Math.round(fraction * box.width - width / 2);
		const overText =
			left + width > box.left - DECO_GAP && left < box.right + DECO_GAP;
		// Over the text: 40–100% of the space above the title. Beside it: half
		// of the run from the title's top toward the fade, by the line's length.
		const height = overText
			? overTextRoom * (0.4 + 0.6 * HERO_LINE_LENGTHS[i])
			: (box.top + (sideRoom - box.top) * HERO_LINE_LENGTHS[i]) / 2;
		const length = Math.max(0, Math.round(height));
		return {
			key: `line-${i}`,
			style: {
				position: 'absolute',
				top: 0,
				left,
				width,
				height: length,
				overflow: 'hidden',
				borderRadius: `0 0 ${width}px ${width}px`,
				backgroundColor: HERO_LINE_COLORS[HERO_LINE_HUES[i]],
				opacity: 0.75,
				// A slight softening, so the lines read as light, not hard rules.
				filter: 'blur(1px)',
			},
		};
	});
};

// Glass-like glints: a soft white band slowly sweeps down a few of the lines
// over 3s, then rests for 20–35s. Each glinting line has its own cycle length and start, so
// together they read as random reflections but stay deterministic.
const SHIMMER_LINES = [
	{ line: 2, cycle: 23300, delay: 1500 },
	{ line: 6, cycle: 33900, delay: 10200 },
	{ line: 9, cycle: 27100, delay: 5800 },
	{ line: 13, cycle: 37700, delay: 17400 },
	{ line: 15, cycle: 29300, delay: 13000 },
];
const SHIMMER_SWEEP = 3000;
const shimmerStyle = {
	position: 'absolute',
	left: 0,
	right: 0,
	top: 0,
	height: '45%',
	background:
		'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.85), transparent)',
	transform: 'translateY(-100%)',
};

const useLineShimmer = (decoRef, lines, reduceMotion) => {
	React.useEffect(() => {
		const deco = decoRef.current;
		if (!deco || !lines || reduceMotion) return undefined;
		const animations = [...deco.querySelectorAll('[data-hero-glint]')]
			.filter((glint) => typeof glint.animate === 'function')
			.map((glint) => {
				const { cycle, delay } = SHIMMER_LINES.find(
					(shimmer) => `${shimmer.line}` === glint.dataset.heroGlint
				);
				const sweep = SHIMMER_SWEEP / cycle;
				return glint.animate(
					[
						{ transform: 'translateY(-100%)', easing: 'ease-in-out' },
						{ transform: 'translateY(230%)', offset: sweep },
						{ transform: 'translateY(230%)' },
					],
					{ duration: cycle, delay, iterations: Infinity }
				);
			});
		return () => animations.forEach((animation) => animation.cancel());
	}, [decoRef, lines, reduceMotion]);
};

// `scheme` is the Color Scheme toolbar global (light, dark or system), the
// same value preview-decorator.js turns into slds-color-scheme--* on <body>.
// `onSchemeChange` sets that global; the page's own Color Scheme menu uses it.
const IntroductionPage = ({ scheme = 'light', onSchemeChange }) => {
	const osDark = useMediaQuery('(prefers-color-scheme: dark)');
	// From this width the right margin beside the 800px body column fits the
	// menu, so it sits there; below it, the menu sits inline above the heading.
	const schemeInMargin = useMediaQuery('(min-width: 1140px)');
	const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
	const isDark = scheme === 'dark' || (scheme === 'system' && osDark);
	const imageRef = React.useRef(null);
	useHeroGlow(imageRef, isDark, reduceMotion);
	const textRef = React.useRef(null);
	const textBox = useHeroTextBox(textRef);
	const lines = React.useMemo(() => textBox && heroLines(textBox), [textBox]);
	const decoRef = React.useRef(null);
	useLineShimmer(decoRef, lines, reduceMotion);

	return (
		<div style={styles.page}>
			<header
				style={{
					...styles.hero,
					...(isDark && { backgroundColor: '#1c2470' }),
				}}
			>
				<div
					ref={imageRef}
					aria-hidden="true"
					data-hero-image=""
					style={{ ...styles.heroImage, filter: heroFilter(isDark) }}
				/>
				<div aria-hidden="true" style={styles.heroFade} />
				{textBox && (
					<div
						ref={decoRef}
						aria-hidden="true"
						data-hero-deco=""
						style={{ ...styles.heroDeco, opacity: isDark ? 0.7 : 1 }}
					>
						{lines.map((line, i) => (
							<div key={line.key} style={line.style}>
								{SHIMMER_LINES.some((shimmer) => shimmer.line === i) && (
									<div data-hero-glint={i} style={shimmerStyle} />
								)}
							</div>
						))}
					</div>
				)}
				<div ref={textRef} style={styles.heroInner}>
					<h1 style={styles.heroTitle}>
						Design System <i>for</i> React
					</h1>
					<p style={styles.heroVersion}>
						Latest release:{' '}
						<a
							href={`${REPO}/releases/tag/v${pkg.version}`}
							target="_blank"
							rel="noreferrer"
							style={styles.heroLink}
						>
							{pkg.version}
						</a>{' '}
						| Pairs well with:{' '}
						<a
							href={`https://www.npmjs.com/package/${slds2Pkg.name}/v/${slds2Pkg.version}`}
							target="_blank"
							rel="noreferrer"
							style={styles.heroLink}
						>
							SLDS {slds2Release}
						</a>
					</p>
				</div>
			</header>

			<div style={styles.body}>
				{onSchemeChange && schemeInMargin && (
					<div style={{ position: 'absolute', top: 0, right: GUTTER }}>
						<ColorSchemeMenu scheme={scheme} onChange={onSchemeChange} />
					</div>
				)}
				<main style={styles.main}>
					{onSchemeChange && !schemeInMargin && (
						<div
							style={{
								display: 'flex',
								justifyContent: 'flex-end',
								marginBottom: 12,
							}}
						>
							<ColorSchemeMenu scheme={scheme} onChange={onSchemeChange} />
						</div>
					)}
					{/* GA banner. Remove it when 11.0 is no longer news. */}
					<div
						className="slds-notify slds-notify_alert slds-theme_info"
						style={{ marginBottom: 24 }}
					>
						<p>
							v11 is stable: 11.0.0 is the latest release. Upgrading from
							0.10.x? Read the{' '}
							<a href={`${REPO}/blob/master/docs/migration-v11.md`}>
								migration guide
							</a>
							. The 0.10.x docs stay on the{' '}
							<a href="https://design-system-react-site.herokuapp.com">
								0.10.x site
							</a>
							.
						</p>
					</div>
					<h2 style={{ ...styles.h2, marginTop: 0 }}>
						Create the world’s best enterprise app experiences.
					</h2>
					<p style={{ ...styles.p, fontSize: '1.125rem' }}>
						Design System React is the React implementation of the{' '}
						<ExternalLink href="https://www.lightningdesignsystem.com/">
							Salesforce Lightning Design System
						</ExternalLink>
						. These components render SLDS 2 markup with keyboard and screen
						reader support built in, for React 19 with TypeScript types
						included.
					</p>

					<h3 style={styles.h3}>1. Install</h3>
					<Snippet label="Install command">
						npm install @salesforce/design-system-react
					</Snippet>
					<p style={styles.p}>
						v11 requires React 19.2 and isn't a drop-in upgrade from 0.10.x. A{' '}
						<Code>^0.10</Code> range stays on 0.10.x (React 16.8+, SLDS 1),
						which is published under the <Code>@legacy</Code> tag. For{' '}
						<Code>ERESOLVE</Code> errors, see the{' '}
						<ExternalLink href={`${REPO}#troubleshooting-eresolve-errors`}>
							README
						</ExternalLink>
						.
					</p>

					<h3 style={styles.h3}>2. Add the SLDS 2 stylesheet</h3>
					<p style={styles.p}>
						The components render SLDS markup but don't ship CSS. The stylesheet
						comes from <Code>@salesforce-ux/design-system-2</Code>, which
						installs with the library. Import it once at your app's entry point:
					</p>
					<Snippet label="Stylesheet import">
						{`import '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css';`}
					</Snippet>
					<p style={styles.p}>
						Without a bundler, serve the package's <Code>dist/css</Code> folder
						and link <Code>bundled/slds2.cosmos.css</Code>. The bundled folder
						also has <Code>slds2.lightning-blue.css</Code> and scoped versions
						of both themes.
					</p>

					<h3 style={styles.h3}>3. Choose a color scheme</h3>
					<p style={styles.p}>
						Put an <Code>slds-color-scheme--*</Code> class on{' '}
						<Code>&lt;body&gt;</Code>. The stylesheet switches its color tokens
						to match, so the components follow without any extra props.
					</p>
					<table style={styles.table}>
						<thead>
							<tr>
								<th style={styles.cell}>Class</th>
								<th style={styles.cell}>Color scheme</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td style={styles.cell}>
									<Code>slds-color-scheme--system</Code>
								</td>
								<td style={styles.cell}>Follows the operating system</td>
							</tr>
							<tr>
								<td style={styles.cell}>
									<Code>slds-color-scheme--light</Code>
								</td>
								<td style={styles.cell}>Always light</td>
							</tr>
							<tr>
								<td style={styles.cell}>
									<Code>slds-color-scheme--dark</Code>
								</td>
								<td style={styles.cell}>Always dark</td>
							</tr>
						</tbody>
					</table>
					<p style={styles.p}>
						The Theme and Color Scheme menus in this Storybook's toolbar work
						the same way.
					</p>

					<h3 style={styles.h3}>4. Render a component</h3>
					<p style={styles.p}>
						Icons load from SVG sprites in{' '}
						<Code>@salesforce-ux/design-system</Code>. Serve its{' '}
						<Code>assets/icons</Code> folder and point <Code>IconSettings</Code>{' '}
						at it:
					</p>
					<Snippet label="Entry point example">
						{`// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IconSettings } from '@salesforce/design-system-react';
import '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css';
import App from './App';

document.body.classList.add('slds-color-scheme--system');

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<IconSettings iconPath="/assets/icons">
			<App />
		</IconSettings>
	</StrictMode>
);`}
					</Snippet>
					<Snippet label="Component example">
						{`// src/App.jsx
import { Button } from '@salesforce/design-system-react';

export default function App() {
	return (
		<main className="slds-p-around_medium">
			<Button label="Edit" variant="brand" />
		</main>
	);
}`}
					</Snippet>
					<p style={styles.p}>
						Most components also have their own entry point, such as{' '}
						<Code>@salesforce/design-system-react/components/button</Code>.
					</p>

					<h4 style={styles.h4}>With TypeScript</h4>
					<p style={styles.p}>
						The package includes TypeScript declarations, so TypeScript checks
						the props, their allowed values and the callback arguments. Each
						component's entry point exports the component as its default export
						and its types, such as <Code>ButtonProps</Code> and{' '}
						<Code>ButtonVariant</Code>, as named exports. Name the files{' '}
						<Code>.tsx</Code>, and in <Code>main.tsx</Code> write{' '}
						<Code>document.getElementById('root')!</Code>, because the element
						can be <Code>null</Code>.
					</p>
					<Snippet label="TypeScript component example">
						{`// src/App.tsx
import { useState } from 'react';
import { Button } from '@salesforce/design-system-react';
import type { ButtonProps } from '@salesforce/design-system-react/components/button';

// TypeScript checks these props: a misspelled variant is a compile error.
const saveButton: ButtonProps = { label: 'Save', variant: 'brand' };

export default function App() {
	const [isSaved, setIsSaved] = useState(false);
	const handleClick: ButtonProps['onClick'] = () => setIsSaved(true);

	return (
		<main className="slds-p-around_medium">
			<Button {...saveButton} disabled={isSaved} onClick={handleClick} />
		</main>
	);
}`}
					</Snippet>

					<h3 style={styles.h3}>5. Customize the supported way</h3>
					<p style={styles.p}>
						Use the component APIs for structure and behavior, and SLDS 2
						styling hooks for color, spacing and typography. Don't override
						component internals or copy blueprint markup when a component
						already exists. That breaks on updates and can break accessibility.
						See the{' '}
						<ExternalLink href={STYLING_GUIDE}>
							multiframework styling guide
						</ExternalLink>
						.
					</p>
					<p style={styles.p}>
						Deprecated props still compile until the next major. Enable{' '}
						<ExternalLink href="https://typescript-eslint.io/rules/no-deprecated/">
							<Code>@typescript-eslint/no-deprecated</Code>
						</ExternalLink>{' '}
						so that using one is a lint error that names the replacement. This
						matters most if coding agents work in your repo, because they read
						lint output, not editor strikethroughs:
					</p>
					<Snippet label="ESLint config example">
						{`// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(tseslint.configs.base, {
	files: ['**/*.{ts,tsx}'],
	languageOptions: { parserOptions: { projectService: true } },
	rules: { '@typescript-eslint/no-deprecated': 'error' },
});`}
					</Snippet>

					<h2 style={styles.h2}>Explore</h2>
					<div style={styles.grid}>
						<Card
							title="Components"
							action={
								<button
									type="button"
									style={styles.cardLink}
									onClick={linkTo('Components/Button')}
								>
									Browse components ➞
								</button>
							}
						>
							Every component, with live examples, props and an accessibility
							check, is in the sidebar.
						</Card>
						<Card
							title="Docs for coding agents"
							action={
								<a
									href={LLMS}
									target="_blank"
									rel="noreferrer"
									style={styles.cardLink}
								>
									Open llms.txt ➞
								</a>
							}
						>
							One markdown file per component, generated from the type
							definitions. The package ships the same files in{' '}
							<Code>dist/llms</Code>, matched to your installed version.
						</Card>
						<Card
							title="Accessibility"
							action={
								<a
									href={`${REPO}#accessibility`}
									target="_blank"
									rel="noreferrer"
									style={styles.cardLink}
								>
									Learn more ➞
								</a>
							}
						>
							Built to WCAG 2.1 AA, tested with axe-core, with keyboard
							navigation and screen reader support.
						</Card>
						<Card
							title="Contribute"
							action={
								<a
									href={`${REPO}/blob/master/CONTRIBUTING.md`}
									target="_blank"
									rel="noreferrer"
									style={styles.cardLink}
								>
									Read the guide ➞
								</a>
							}
						>
							A community-supported project. Bug reports and pull requests are
							welcome.
						</Card>
					</div>

					<h2 style={styles.h2}>Resources</h2>
					<ul style={styles.resources}>
						<li>
							<ExternalLink href={REPO}>GitHub</ExternalLink>
						</li>
						<li>
							<ExternalLink href={`${REPO}/releases`}>Releases</ExternalLink>
						</li>
						<li>
							<ExternalLink href={`${REPO}/blob/master/CHANGELOG.md`}>
								Changelog
							</ExternalLink>
						</li>
						<li>
							<ExternalLink href="https://www.lightningdesignsystem.com/">
								Lightning Design System 2
							</ExternalLink>
						</li>
						<li>
							<ExternalLink href={STYLING_GUIDE}>Styling guide</ExternalLink>
						</li>
						<li>
							<ExternalLink href="https://www.npmjs.com/package/@salesforce/design-system-react">
								npm
							</ExternalLink>
						</li>
						<li>
							<ExternalLink href="https://stackoverflow.com/questions/tagged/design-system-react">
								Stack Overflow
							</ExternalLink>
						</li>
					</ul>
				</main>
			</div>

			<LegalFooter />
		</div>
	);
};

export default {
	title: 'Get started',
	// Keep the original ids (introduction--introduction) so existing links and
	// the panel rule in manager.js keep working after the rename.
	id: 'introduction',
	component: IntroductionPage,
	// A landing page, not a component: no Docs tab, and out of test runners.
	tags: ['!autodocs', '!test'],
	parameters: {
		layout: 'fullscreen',
		controls: { disable: true },
		actions: { disable: true },
		chromatic: { disableSnapshot: true },
	},
};

export const Introduction = {
	name: 'Get started',
	render: function Render() {
		const [globals, updateGlobals] = useGlobals();
		return (
			<IntroductionPage
				scheme={globals.theme}
				onSchemeChange={(theme) => updateGlobals({ theme })}
			/>
		);
	},
};
