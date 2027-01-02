/*
 * Generate machine-readable docs for the public components, for LLM agents:
 *
 *   dist/llms/llms.txt                       index in the llmstxt.org shape,
 *                                            with the quick start from RULES
 *   dist/llms/llms-full.txt                  every component's props and one example
 *   dist/llms/rules.md                       a copy of RULES (docs/llms-rules.md)
 *   dist/llms/docs/<guide>.md                each GUIDES file, links pointed at GitHub
 *   dist/llms/components/<name>.md           one per public component directory
 *   dist/llms/components/<name>.examples.md  the stories that do not fit in
 *                                            <name>.md (FILE_BUDGET)
 *
 * The package ships these files in `dist/llms/`, and the docs site serves
 * them at its root. Keep the list in README.md ("Files for LLM agents") the
 * same as this one.
 *
 * Each component file has the description, import lines, a props table and
 * examples. The props come from the emitted `.d.ts` (JSDoc included), read
 * with the TypeScript compiler API, so they are exactly what consumers type
 * against. The examples are every story Storybook shows for the component
 * (`*.stories.{jsx,tsx}` under `components/<name>/__docs__`, parsed with
 * Storybook's own CSF parser), with each `__examples__` file a story renders.
 *
 * Public components are the default exports re-exported from the package root
 * (`components/index`), grouped by their top-level directory under
 * `components/`. A directory without a `component.json` (`utilities/`, the
 * root `settings` module) is not a component and is skipped, as is `private/`.
 *
 * Usage (after `npm run build:types`; `npm run build` runs it):
 *   tsx scripts/generate-llm-docs.ts [--types <dir>] [--out <dir>]
 *
 *   --types  Emitted declarations (default: dist/types)
 *   --out    Output directory (default: dist/llms)
 */
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import {
	basename,
	dirname,
	extname,
	join,
	posix,
	relative,
	resolve,
} from 'path';
import { fileURLToPath } from 'url';
import prettier from 'prettier';
import { sanitize } from 'storybook/internal/csf';
import { loadCsf } from 'storybook/internal/csf-tools';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const prettierOptions =
	(await prettier.resolveConfig(join(root, 'package.json'))) ?? {};

const argValue = (flag: string): string | undefined => {
	const index = process.argv.indexOf(flag);
	return index === -1 ? undefined : process.argv[index + 1];
};
const typesDir = resolve(argValue('--types') ?? join(root, 'dist/types'));
const outDir = resolve(argValue('--out') ?? join(root, 'dist/llms'));

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
	name: string;
	version: string;
	description: string;
	homepage: string;
	publishConfig?: { tag?: string };
};
/** The hosted docs site; links in the output are absolute URLs on it. */
const site = pkg.homepage.replace(/\/?$/, '/');
/** The npm dist-tag a prerelease publishes under (`rc`, `alpha`); none for a stable release. */
const distTag = pkg.publishConfig?.tag;
const componentUrl = (dir: string) => `${site}components/${dir}.md`;

/** Hand-written guides to ship alongside the component files. */
const GUIDES: { path: string; title: string; description: string }[] = [
	{
		path: 'docs/migration-v11.md',
		title: 'Migrating from 0.10.x',
		description:
			'each 0.10.x pattern and its v11 replacement. Read it before you change 0.10.x code, or code written from memory of the 0.10.x API.',
	},
];

/**
 * Where a guide's repo-relative links (`../README.md`) point. The site is built
 * from a release tag, so the links go to the files at that tag on GitHub.
 */
const repoBlob = `https://github.com/salesforce/design-system-react/blob/v${pkg.version}/`;

/** A guide with its relative links (`../README.md`) pointed at the files on GitHub. */
const guideMarkdown = (path: string) =>
	readFileSync(join(root, path), 'utf8').replace(
		/\]\((?![a-z]+:|#)([^)\s]+)\)/gi,
		(_link, target: string) =>
			`](${repoBlob}${posix.normalize(posix.join(posix.dirname(path), target))})`
	);

/** Hand-written quick start and rules, inlined into llms.txt and shipped as rules.md */
const RULES = 'docs/llms-rules.md';

/** The llms.txt index sections. A test fails when a component is in none. */
const GROUPS: Record<string, string[]> = {
	'App setup': ['direction-settings', 'icon-settings', 'portal-settings'],
	Forms: [
		'button',
		'button-group',
		'button-stateful',
		'checkbox',
		'color-picker',
		'combobox',
		'date-picker',
		'input',
		'radio',
		'radio-button-group',
		'radio-group',
		'slider',
		'textarea',
		'visual-picker',
	],
	'Data display': [
		'avatar',
		'badge',
		'card',
		'carousel',
		'dynamic-icon',
		'files',
		'icon',
		'media-object',
		'pill',
		'pill-container',
		'progress-bar',
		'progress-indicator',
		'progress-ring',
		'simple-data-table',
		'tree',
	],
	'Overlays and feedback': [
		'alert',
		'docked-composer',
		'modal',
		'popover',
		'scoped-notification',
		'spinner',
		'toast',
		'tooltip',
		'welcome-mat',
	],
	'Navigation and layout': [
		'accordion',
		'breadcrumb',
		'builder-header',
		'expandable-section',
		'filter',
		'menu-dropdown',
		'page-header',
		'panel',
		'setup-assistant',
		'split-view',
		'tabs',
		'trial-bar',
		'vertical-navigation',
	],
};

/** How many references deep the Types block follows from a prop or props type */
const MAX_TYPE_DEPTH = 4;

const warnings: string[] = [];
const warn = (message: string) => warnings.push(message);

// --- Public components -------------------------------------------------------

interface ComponentJson {
	component: string;
	classKey?: string;
	'display-name'?: string;
	dependencies?: { component: string; classKey?: string }[];
}

interface Entry {
	/** Module path relative to `components/`, e.g. `accordion/panel` */
	modulePath: string;
	/** Names the package root exports it as, primary name first */
	names: string[];
}

interface Component {
	dir: string;
	json: ComponentJson;
	entries: Entry[];
}

const rootIndex = join(typesDir, 'components/index.d.ts');
if (!existsSync(rootIndex)) {
	console.error(
		`generate-llm-docs: ${rootIndex} not found. Run \`npm run build:types\` first.`
	);
	process.exit(1);
}

// A root export with a `/** @deprecated ... */` comment is left out, so the
// docs show only the name to use. The comment is on the specifier
// (`export { /** @deprecated ... */ default as X } from …`), where TypeScript
// reads it, or before the statement.
const EXPORT_RE =
	/(?:\/\*\*((?:(?!\*\/)[^])*)\*\/\s*)?export \{\s*(?:\/\*\*((?:(?!\*\/)[^])*)\*\/\s*)?default as (\w+),?\s*\} from '\.\/([^']+)';/g;
const byModule = new Map<string, string[]>();
for (const [, comment, specifierComment, name, modulePath] of readFileSync(
	rootIndex,
	'utf8'
).matchAll(EXPORT_RE)) {
	if (`${comment ?? ''}${specifierComment ?? ''}`.includes('@deprecated'))
		continue;
	byModule.set(modulePath, [...(byModule.get(modulePath) ?? []), name]);
}

const components = new Map<string, Component>();
for (const [modulePath, names] of byModule) {
	const [dir] = modulePath.split('/');
	if (modulePath.split('/').includes('private')) continue;
	const jsonPath = join(root, 'components', dir, 'component.json');
	if (!existsSync(jsonPath)) continue;
	if (!components.has(dir)) {
		components.set(dir, {
			dir,
			json: JSON.parse(readFileSync(jsonPath, 'utf8')) as ComponentJson,
			entries: [],
		});
	}
	const component = components.get(dir)!;
	// The component's `classKey` comes first, then a subcomponent's
	// `classKey` from `dependencies` (`FilesFile`, not `File`), then the
	// other names. `SLDS<Name>` aliases are legacy spellings; list them last.
	const keys = [
		component.json.classKey,
		...(component.json.dependencies ?? []).map((dep) => dep.classKey),
	];
	const isKey = (name: string) => keys.includes(name);
	const isLegacy = (name: string) => /^SLDS[A-Z]/.test(name);
	const ordered = [
		...names.filter(isKey),
		...names.filter((name) => !isKey(name) && !isLegacy(name)),
		...names.filter((name) => !isKey(name) && isLegacy(name)),
	];
	component.entries.push({ modulePath, names: ordered });
}

// The directory's own index first, then sub-modules in export order.
for (const component of components.values()) {
	component.entries.sort(
		(a, b) =>
			Number(b.modulePath === component.dir) -
			Number(a.modulePath === component.dir)
	);
}

const declarationFile = (modulePath: string): string | undefined =>
	[
		join(typesDir, 'components', `${modulePath}.d.ts`),
		join(typesDir, 'components', modulePath, 'index.d.ts'),
	].find(existsSync);

// --- Type information ----------------------------------------------------------

const files = [...components.values()]
	.flatMap((component) => component.entries)
	.map((entry) => declarationFile(entry.modulePath))
	.filter((file): file is string => Boolean(file));

const program = ts.createProgram(files, {
	module: ts.ModuleKind.Preserve,
	moduleResolution: ts.ModuleResolutionKind.Bundler,
	jsx: ts.JsxEmit.ReactJSX,
	strict: true,
	skipLibCheck: true,
	noEmit: true,
});
const checker = program.getTypeChecker();

const isExternal = (node: ts.Node) =>
	node.getSourceFile().fileName.includes('/node_modules/');

const docText = (symbol: ts.Symbol) =>
	ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim();

const tagText = (tag: ts.JSDocTagInfo) =>
	ts.displayPartsToString(tag.text ?? []).trim();

/** Collapse a `.d.ts` type to one line. */
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** Markdown table cell: one line, pipes escaped. */
const cell = (text: string) =>
	text
		.split(/\n\s*\n/)
		.map((paragraph) => oneLine(paragraph))
		.join('<br><br>')
		.replace(/\n/g, ' ')
		.replace(/\|/g, '\\|');

/**
 * Relative links in the JSDoc (source files such as `./index.jsx`) have no
 * target on the hosted site, and links to the 0.10.x docs site describe a
 * different API, so both keep the text only.
 */
const rewriteLinks = (text: string) =>
	text.replace(
		/\[([^\]]+)\]\(([^)\s]+)\)/g,
		(link, label: string, url: string) => {
			const keep =
				url.startsWith('#') ||
				(/^[a-z]+:/i.test(url) &&
					!url.includes('react.lightningdesignsystem.com'));
			return keep ? link : label;
		}
	);

const withoutUndefined = (type: ts.Type): ts.Type[] =>
	(type.isUnion() ? type.types : [type]).filter(
		(member) => !(member.flags & ts.TypeFlags.Undefined)
	);

/**
 * The allowed values of a literal-union prop (`'top' | 'bottom'`), or
 * `undefined` when the type is not made only of literals.
 */
const literalValues = (types: ts.Type[]): string[] | undefined => {
	const members = [...new Set(types.flatMap(withoutUndefined))];
	const isLiteral = (member: ts.Type) =>
		member.isLiteral() || Boolean(member.flags & ts.TypeFlags.BooleanLiteral);
	if (members.length < 2 || !members.every(isLiteral)) return undefined;
	const values = [
		...new Set(
			members.map((member) =>
				checker.typeToString(member).replace(/^"(.*)"$/, "'$1'")
			)
		),
	];
	if (values.every((value) => value === 'true' || value === 'false'))
		return undefined;
	return values;
};

interface Prop {
	name: string;
	/** Declared type, as written in the `.d.ts` (one entry per distinct declaration) */
	type: string[];
	/** Allowed values, when the type is a union of literals */
	values?: string[];
	/** Resolved types, one per union member that declares the prop */
	types: ts.Type[];
	required: boolean;
	description: string;
	deprecated?: string;
	defaultValue?: string;
	/** Type aliases and interfaces the prop's declared type references */
	references: ts.Declaration[];
}

/** Interfaces and type aliases a type node names, declared in our `.d.ts`. */
const referencedDeclarations = (
	node: ts.Node | undefined
): ts.Declaration[] => {
	const found: ts.Declaration[] = [];
	const visit = (child: ts.Node) => {
		if (ts.isTypeReferenceNode(child)) {
			let symbol = checker.getSymbolAtLocation(child.typeName);
			if (symbol && symbol.flags & ts.SymbolFlags.Alias)
				symbol = checker.getAliasedSymbol(symbol);
			for (const declaration of symbol?.declarations ?? []) {
				if (
					!isExternal(declaration) &&
					(ts.isInterfaceDeclaration(declaration) ||
						ts.isTypeAliasDeclaration(declaration))
				)
					found.push(declaration);
			}
		}
		ts.forEachChild(child, visit);
	};
	if (node) visit(node);
	return found;
};

const describeProp = (symbol: ts.Symbol): Prop => {
	const declaration = symbol.declarations?.[0];
	const typeNode =
		declaration &&
		(ts.isPropertySignature(declaration) ||
			ts.isPropertyDeclaration(declaration))
			? declaration.type
			: undefined;
	const type = checker.getTypeOfSymbol(symbol);
	const declared = typeNode
		? oneLine(typeNode.getText())
		: withoutUndefined(type)
				.map((member) => checker.typeToString(member))
				.join(' | ');
	const tags = symbol.getJsDocTags(checker);
	const deprecated = tags.find((tag) => tag.name === 'deprecated');
	const defaultTag = tags.find(
		(tag) => tag.name === 'default' || tag.name === 'defaultValue'
	);
	return {
		name: symbol.getName(),
		// `undefined`/`never` mark a prop a union member rules out; the union's
		// other members carry its real type.
		type: declared === 'undefined' || declared === 'never' ? [] : [declared],
		types: [type],
		required: !(symbol.flags & ts.SymbolFlags.Optional),
		description: rewriteLinks(docText(symbol)),
		deprecated: deprecated ? tagText(deprecated) || 'Deprecated.' : undefined,
		defaultValue: defaultTag ? tagText(defaultTag) : undefined,
		references: referencedDeclarations(typeNode),
	};
};

interface PropsInfo {
	props: Prop[];
	/** Interfaces from `@types/react` whose props pass through (HTML attributes) */
	passThrough: string[];
	/** The `ref` type, when the component forwards one */
	ref?: string;
	/** The props type is a union: some props only apply to some members */
	isUnion: boolean;
}

/**
 * Merge the props of each member of a union props type (Button's `variant`
 * union). A prop is required only when every member requires it.
 */
const collectProps = (propsType: ts.Type): PropsInfo => {
	const members = propsType.isUnion() ? propsType.types : [propsType];
	const merged = new Map<string, Prop>();
	const counts = new Map<string, number>();
	const passThrough = new Set<string>();
	let ref: string | undefined;
	for (const member of members) {
		for (const symbol of checker.getPropertiesOfType(member)) {
			const name = symbol.getName();
			const declaration = symbol.declarations?.[0];
			if (declaration && isExternal(declaration)) {
				if (name === 'ref') {
					const refType = withoutUndefined(
						checker.getTypeOfSymbol(symbol)
					).find(
						(t) =>
							t.aliasSymbol?.getName() === 'Ref' ||
							t.getSymbol()?.getName() === 'RefObject'
					);
					const target =
						refType?.aliasTypeArguments?.[0] ??
						(refType &&
							checker.getTypeArguments(refType as ts.TypeReference)[0]);
					ref = target
						? `Ref<${withoutUndefined(target)
								.filter((t) => !(t.flags & ts.TypeFlags.Null))
								.map((t) => checker.typeToString(t))
								.join(' | ')}>`
						: 'Ref';
				} else if (name !== 'key') {
					const parent = declaration.parent;
					if (ts.isInterfaceDeclaration(parent))
						passThrough.add(parent.name.text);
				}
				continue;
			}
			counts.set(name, (counts.get(name) ?? 0) + 1);
			const prop = describeProp(symbol);
			const existing = merged.get(name);
			if (!existing) {
				merged.set(name, prop);
				continue;
			}
			for (const text of prop.type)
				if (!existing.type.includes(text)) existing.type.push(text);
			existing.types.push(...prop.types);
			existing.required &&= prop.required;
			existing.description ||= prop.description;
			existing.deprecated ??= prop.deprecated;
			existing.defaultValue ??= prop.defaultValue;
			existing.references.push(...prop.references);
		}
	}
	for (const [name, prop] of merged) {
		if ((counts.get(name) ?? 0) < members.length) prop.required = false;
		prop.values = literalValues(prop.types);
	}
	return {
		props: [...merged.values()].sort((a, b) => a.name.localeCompare(b.name)),
		passThrough: [...passThrough].sort(),
		ref,
		isUnion: members.length > 1,
	};
};

interface EntryInfo {
	/** JSDoc on the default export */
	description: string;
	kind: 'component' | 'function' | 'untyped';
	/** Signature, for non-component exports */
	signature?: string;
	props?: PropsInfo;
	/** Name of the props type, when it has one */
	propsTypeName?: string;
	propsDeclaration?: ts.Declaration;
}

const describeEntry = (file: string, exportName: string): EntryInfo => {
	const source = program.getSourceFile(file);
	const moduleSymbol = source && checker.getSymbolAtLocation(source);
	const moduleExports = moduleSymbol
		? checker.getExportsOfModule(moduleSymbol)
		: [];
	let symbol = moduleExports.find((s) => s.getName() === 'default');
	if (!symbol) return { description: '', kind: 'untyped' };
	if (symbol.flags & ts.SymbolFlags.Alias)
		symbol = checker.getAliasedSymbol(symbol);
	const description = rewriteLinks(docText(symbol));
	const type = checker.getTypeOfSymbol(symbol);
	if (type.flags & ts.TypeFlags.Any) return { description, kind: 'untyped' };
	const signature =
		type.getConstructSignatures()[0] ?? type.getCallSignatures()[0];
	const parameter = signature?.getParameters()[0];
	const isComponent =
		/^[A-Z_]/.test(symbol.getName()) ||
		symbol.getName() === 'default' ||
		symbol.getName() === '_default' ||
		type.getConstructSignatures().length > 0;
	if (!signature || !parameter || !isComponent) {
		return {
			description,
			kind: 'function',
			signature: signature ? checker.signatureToString(signature) : undefined,
		};
	}
	const propsType = checker.getTypeOfSymbol(parameter);
	// The props alias name (`ButtonProps`), without `& RefAttributes<...>`.
	const propsParts = propsType.isIntersection() ? propsType.types : [propsType];
	// A union props type (Button) is distributed over `& RefAttributes`, which
	// loses its alias, so fall back to the `<Name>Props` naming convention.
	const named =
		propsParts
			.map((part) => part.aliasSymbol ?? part.getSymbol())
			.find((s) => s && s.declarations?.some((d) => !isExternal(d))) ??
		moduleExports.find((s) => s.getName() === `${exportName}Props`);
	const resolve = (s: ts.Symbol) =>
		s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s;
	const target = named && resolve(named);
	const exported = moduleExports.find((s) => target && resolve(s) === target);
	return {
		description,
		kind: 'component',
		props: collectProps(propsType),
		propsTypeName: exported?.getName(),
		propsDeclaration: target?.declarations?.[0],
	};
};

// --- Markdown ----------------------------------------------------------------

const subpath = (modulePath: string) => `${pkg.name}/components/${modulePath}`;

const fence = (code: string, lang = '') => {
	const longest = Math.max(
		2,
		...(code.match(/`+/g) ?? []).map((m) => m.length)
	);
	const ticks = '`'.repeat(longest + 1);
	return `${ticks}${lang}\n${code.replace(/\n$/, '')}\n${ticks}`;
};

/** The component directory a declaration lives in, e.g. `input`. */
const componentDirOf = (declaration: ts.Declaration) =>
	declaration
		.getSourceFile()
		.fileName.slice(typesDir.length)
		.match(/^\/components\/([^/.]+)/)?.[1];

const declarationName = (declaration: ts.Declaration) =>
	(declaration as ts.InterfaceDeclaration | ts.TypeAliasDeclaration).name.text;

/**
 * The declarations a component's props reference, each printed once. Another
 * component's props type (Combobox's `input` takes `InputProps`) is linked to
 * that component's file instead of inlined, and a `*BaseProps` interface is
 * skipped, since its members are the rows of the props table.
 */
const typesBlock = (entries: EntryInfo[], dir: string): string => {
	const seen = new Set<ts.Declaration>();
	const ordered: ts.Declaration[] = [];
	const linked = new Map<string, string>();
	const add = (declaration: ts.Declaration, depth: number) => {
		if (seen.has(declaration) || depth > MAX_TYPE_DEPTH) return;
		seen.add(declaration);
		const name = declarationName(declaration);
		const owner = componentDirOf(declaration);
		if (
			/Props$/.test(name) &&
			owner &&
			owner !== dir &&
			components.has(owner)
		) {
			linked.set(name, owner);
			return;
		}
		if (/BaseProps$/.test(name)) return;
		ordered.push(declaration);
		const nested: ts.Declaration[] = [];
		ts.forEachChild(declaration, (child) => {
			nested.push(...referencedDeclarations(child));
		});
		for (const child of nested) add(child, depth + 1);
	};
	for (const entry of entries) {
		// A union props type says which props go with which variant: print it.
		if (entry.propsDeclaration && !entry.props?.isUnion)
			seen.add(entry.propsDeclaration);
		else if (entry.propsDeclaration) add(entry.propsDeclaration, 0);
		for (const prop of entry.props?.props ?? []) {
			for (const declaration of prop.references) add(declaration, 0);
		}
	}
	const links = [...linked]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(
			([name, owner]) =>
				`- \`${name}\`: see [${owner}.md](${componentUrl(owner)})`
		);
	if (!ordered.length) return links.join('\n');
	const text = ordered
		.map((declaration) => {
			const source = declaration.getSourceFile();
			const start = ts.getLeadingCommentRanges(
				source.text,
				declaration.pos
			)?.[0]?.pos;
			return source.text
				.slice(start ?? declaration.getStart(), declaration.end)
				.trim();
		})
		.join('\n\n');
	return [fence(text, 'ts'), ...(links.length ? ['', ...links] : [])].join(
		'\n'
	);
};

/** A function type as an arrow signature, with object parameters written out. */
const signatureText = (type: ts.Type): string | undefined => {
	const signatures = type.getCallSignatures();
	if (!signatures.length) return undefined;
	const flags =
		ts.TypeFormatFlags.NoTruncation |
		ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;
	return signatures
		.map((signature) => {
			const params = signature.parameters.map((param) => {
				const declaration = param.valueDeclaration;
				const paramType = checker.getTypeOfSymbol(param);
				const optional =
					declaration &&
					ts.isParameter(declaration) &&
					(declaration.questionToken || declaration.initializer)
						? '?'
						: '';
				// Write the members of a data object, so the row shows the fields
				// without the Types block (llms-full.txt has none).
				const members = withoutUndefined(paramType);
				const isData =
					members.length === 1 &&
					members[0].flags & ts.TypeFlags.Object &&
					!members[0].getCallSignatures().length &&
					!isExternal(members[0].symbol?.declarations?.[0] ?? declaration!);
				const text = isData
					? `{ ${checker
							.getPropertiesOfType(members[0])
							.map(
								(member) =>
									`${member.getName()}${member.flags & ts.SymbolFlags.Optional ? '?' : ''}: ${checker.typeToString(checker.getNonNullableType(checker.getTypeOfSymbol(member)), undefined, flags)}`
							)
							.join('; ')} }`
					: checker.typeToString(paramType, undefined, flags);
				return `${param.getName()}${optional}: ${text}`;
			});
			return `(${params.join(', ')}) => ${checker.typeToString(signature.getReturnType(), undefined, flags)}`;
		})
		.join(' | ');
};

/**
 * Rows for the callbacks of an object prop whose members are all `on*` functions
 * (`events`), so the table shows what each callback receives.
 */
const callbackRows = (prop: Prop): string[] => {
	const objects = prop.types
		.flatMap(withoutUndefined)
		.filter(
			(type) => type.flags & ts.TypeFlags.Object || type.isIntersection()
		);
	const members = new Map<string, ts.Symbol>();
	for (const type of objects) {
		for (const member of checker.getPropertiesOfType(type)) {
			if (!members.has(member.getName())) members.set(member.getName(), member);
		}
	}
	// Only callback objects: every member is an `on*` handler (not a `Date`, not `refs`).
	if (
		!members.size ||
		![...members.keys()].every((name) => /^on[A-Z]/.test(name))
	)
		return [];
	const rows: string[] = [];
	for (const [name, member] of members) {
		const memberType = withoutUndefined(checker.getTypeOfSymbol(member));
		const signature =
			memberType.length === 1 ? signatureText(memberType[0]) : undefined;
		if (!signature) return [];
		const notes: string[] = [];
		const deprecated = member
			.getJsDocTags(checker)
			.find((tag) => tag.name === 'deprecated');
		if (deprecated) {
			const replacement = (tagText(deprecated) || '').replace(
				/^Deprecated\.?\s*/,
				''
			);
			notes.push(`**Deprecated.** ${replacement}`.trim());
		}
		const description = rewriteLinks(docText(member));
		if (description) notes.push(description);
		const required = !(member.flags & ts.SymbolFlags.Optional);
		rows.push(
			`| \`${prop.name}.${name}\` | \`${cell(signature)}\` | ${required ? 'Yes' : ''} | ${cell(notes.join('\n\n'))} |`
		);
	}
	return rows;
};

const propsTable = (info: PropsInfo): string => {
	if (!info.props.length) return 'This component takes no props of its own.';
	const rows = info.props.map((prop) => {
		const notes: string[] = [];
		if (prop.deprecated) {
			const replacement = prop.deprecated.replace(/^Deprecated\.?\s*/, '');
			notes.push(`**Deprecated.** ${replacement}`.trim());
		}
		if (prop.description) notes.push(prop.description);
		if (prop.defaultValue) notes.push(`Default: \`${prop.defaultValue}\``);
		const type = prop.type.join(' | ') || 'undefined';
		const values =
			prop.values && prop.values.join(' | ') !== type
				? ` (\`${cell(prop.values.join(' | '))}\`)`
				: '';
		return [
			`| \`${prop.name}\` | \`${cell(type)}\`${values} | ${prop.required ? 'Yes' : ''} | ${cell(notes.join('\n\n'))} |`,
			...callbackRows(prop),
		].join('\n');
	});
	return [
		'| Prop | Type | Required | Description |',
		'| --- | --- | --- | --- |',
		...rows,
	].join('\n');
};

const firstSentence = (text: string) => {
	const line = oneLine(text);
	const match = line.match(/^(.+?[.!?])(\s|$)/);
	return (match ? match[1] : line).replace(/\s*\*+$/, '');
};

/**
 * The JSDoc on a component's declaration in its source file. `tsc` drops it
 * from the `.d.ts` when a component gets an assigned `displayName` (emitted as
 * `declare function` plus a namespace), so this is the fallback.
 */
const sourceDescription = (modulePath: string, name: string): string => {
	const [dir] = modulePath.split('/');
	const candidates = [
		`${modulePath}.tsx`,
		`${modulePath}/index.tsx`,
		`${dir}/${dir}.tsx`,
	].map((path) => join(root, 'components', path));
	for (const path of candidates.filter(existsSync)) {
		const source = ts.createSourceFile(
			path,
			readFileSync(path, 'utf8'),
			ts.ScriptTarget.Latest,
			true
		);
		for (const statement of source.statements) {
			const declared = ts.isVariableStatement(statement)
				? statement.declarationList.declarations.map((d) => d.name)
				: ts.isFunctionDeclaration(statement) ||
					  ts.isClassDeclaration(statement)
					? [statement.name]
					: [];
			if (!declared.some((id) => id && ts.isIdentifier(id) && id.text === name))
				continue;
			const comment = ts
				.getJSDocCommentsAndTags(statement)
				.filter(ts.isJSDoc)
				.map((doc) => ts.getTextOfJSDocComment(doc.comment) ?? '')
				.join('\n')
				.trim();
			if (comment) return rewriteLinks(comment);
		}
	}
	return '';
};

// --- Examples: the component's Storybook stories ----------------------------

const STORIES_RE = /\.stories\.(jsx|tsx)$/;
/** Above this size a component file moves its later examples to `<name>.examples.md`. */
const FILE_BUDGET = 32_000;

/** A relative import, as the package path a consumer uses (or as is) */
const packageImport = (fromFile: string, specifier: string) => {
	const tilde = specifier.match(/^~\/components\/(.*?)(?:\/index)?\/?$/);
	if (tilde) return `${pkg.name}/components/${tilde[1]}`;
	if (!specifier.startsWith('.')) return specifier;
	const target = relative(
		join(root, 'components'),
		resolve(dirname(fromFile), specifier)
	).replace(/\/index$|^index$/, '');
	if (/__(examples|docs)__/.test(target)) return `./${target.split('/').pop()}`;
	return target.startsWith('..')
		? specifier
		: `${pkg.name}/components${target ? `/${target}` : ''}`;
};

/**
 * The local file (an `__examples__` file, or sample data in `__docs__`) an
 * import resolves to, if any. The docs show it as a file of its own.
 */
const exampleFile = (fromFile: string, specifier: string) => {
	if (!specifier.startsWith('.')) return undefined;
	const base = resolve(dirname(fromFile), specifier);
	if (!/\/__(examples|docs)__\//.test(base)) return undefined;
	return [
		base,
		...['.jsx', '.tsx', '.js', '.ts'].map((ext) => base + ext),
	].find((path) => existsSync(path) && extname(path));
};

/** `action('x')` from Storybook, as plain logging a consumer can keep */
const withoutActions = (code: string) =>
	code
		.replace(/\baction\(('[^']*')\)\(\)/g, 'console.log($1)')
		.replace(/\baction\(('[^']*')\)\(/g, 'console.log($1, ')
		.replace(/\baction\(('[^']*')\)/g, '(...args) => console.log($1, ...args)')
		// `action={action}` passes Storybook's logger to an example, which logs
		// to the console without it.
		.replace(/\s+(?:action|log)=\{action\}/g, '');

/**
 * An `__examples__` file as a consumer writes it: package imports, and no
 * comments about how the old docs site rewrote it.
 */
const exampleSource = (file: string) =>
	readFileSync(file, 'utf8')
		.replace(
			/import (\w+) from '~\/utilities\/log';/,
			'const $1 = ({ eventName, event, data }) => console.log(eventName, event, data);'
		)
		.replace(
			/(from |import )'([^']+)'/g,
			(match, keyword: string, specifier: string) =>
				`${keyword}'${packageImport(file, specifier)}'`
		)
		.replace(/ *\/\/ `~` is replaced with design-system-react at runtime/g, '')
		.replace(
			/ *\/\/ export is replaced with `ReactDOM\.render\([^`]*` at runtime/g,
			''
		);

const unwrap = (node: ts.Expression): ts.Expression =>
	ts.isParenthesizedExpression(node) ||
	ts.isSatisfiesExpression(node) ||
	ts.isAsExpression(node)
		? unwrap(node.expression)
		: node;

type Arg = { name?: string; text: string; node?: ts.Expression };

/**
 * `fn()` from `storybook/test` (a Storybook spy, which a consumer leaves
 * out), or an object of them, such as `events: { onChange: fn() }`
 */
const isSpy = (node: ts.Expression | undefined): boolean => {
	const value = node && unwrap(node);
	if (!value) return false;
	if (ts.isObjectLiteralExpression(value))
		return (
			value.properties.length > 0 &&
			value.properties.every(
				(p) => ts.isPropertyAssignment(p) && isSpy(p.initializer)
			)
		);
	return (
		ts.isCallExpression(value) &&
		ts.isIdentifier(value.expression) &&
		value.expression.text === 'fn'
	);
};

/** A value that reads the same in an app as in the story: no names or calls */
const isLiteral = (node: ts.Expression): boolean => {
	const value = unwrap(node);
	if (
		ts.isStringLiteral(value) ||
		ts.isNumericLiteral(value) ||
		ts.isNoSubstitutionTemplateLiteral(value) ||
		value.kind === ts.SyntaxKind.TrueKeyword ||
		value.kind === ts.SyntaxKind.FalseKeyword ||
		value.kind === ts.SyntaxKind.NullKeyword
	)
		return true;
	if (ts.isPrefixUnaryExpression(value))
		return ts.isNumericLiteral(value.operand);
	if (ts.isArrayLiteralExpression(value))
		return value.elements.every(isLiteral);
	if (ts.isObjectLiteralExpression(value))
		return value.properties.every(
			(p) => ts.isPropertyAssignment(p) && isLiteral(p.initializer)
		);
	return false;
};

const objectArgs = (
	node: ts.Expression | undefined,
	source: ts.SourceFile
): Arg[] => {
	const object = node && unwrap(node);
	if (!object || !ts.isObjectLiteralExpression(object)) return [];
	return object.properties.map((property) =>
		ts.isPropertyAssignment(property) &&
		(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
			? {
					name: property.name.text,
					text: property.initializer.getText(source),
					node: property.initializer,
				}
			: ts.isShorthandPropertyAssignment(property)
				? { name: property.name.text, text: property.name.text }
				: { text: property.getText(source) }
	);
};

/** Later args win, as Storybook merges meta args with story args */
const mergeArgs = (...lists: Arg[][]) => {
	const merged = new Map<string, Arg>();
	lists
		.flat()
		.forEach((arg, index) => merged.set(arg.name ?? `#${index}`, arg));
	return [...merged.values()];
};

const jsxAttributes = (args: Arg[]) =>
	args
		.map(({ name, text }) =>
			text === 'true'
				? name
				: /^'[^'"\\]*'$/.test(text)
					? `${name}="${text.slice(1, -1)}"`
					: `${name}={${text}}`
		)
		.join(' ');

type RenderFn = ts.ArrowFunction | ts.FunctionExpression;

/**
 * A story's render function with its args written in: `{...args}` becomes
 * JSX attributes and `args.x` the value. Returns the code of a component
 * named `name`.
 */
const renderWithArgs = (
	fn: RenderFn,
	args: Arg[],
	name: string,
	source: ts.SourceFile
): string => {
	const [param] = fn.parameters;
	const body = fn.body;
	const bodyStart = body.getStart(source);
	let text = body.getText(source);
	if (param && ts.isIdentifier(param.name)) {
		const id = param.name.text;
		const edits: { start: number; end: number; text: string }[] = [];
		let inlinable = args.every((arg) => arg.name);
		const visit = (node: ts.Node) => {
			if (ts.isIdentifier(node) && node.text === id) {
				const parent = node.parent;
				if (ts.isJsxSpreadAttribute(parent))
					edits.push({
						start: parent.getStart(source),
						end: parent.getEnd(),
						text: jsxAttributes(args),
					});
				else if (
					ts.isPropertyAccessExpression(parent) &&
					parent.expression === node
				) {
					const arg = args.find((a) => a.name === parent.name.text);
					edits.push({
						start: parent.getStart(source),
						end: parent.getEnd(),
						text: arg ? `(${arg.text})` : 'undefined',
					});
				} else inlinable = false;
			}
			ts.forEachChild(node, visit);
		};
		visit(body);
		if (inlinable) {
			for (const edit of edits.sort((a, b) => b.start - a.start))
				text =
					text.slice(0, edit.start - bodyStart) +
					edit.text +
					text.slice(edit.end - bodyStart);
		} else {
			const declaration = `const ${id} = { ${args.map((arg) => (arg.name ? `${arg.name}: ${arg.text}` : arg.text)).join(', ')} };`;
			text = ts.isBlock(body)
				? `{\n${declaration}\n${text.slice(1)}`
				: `{\n${declaration}\nreturn ${text};\n}`;
		}
	}
	return `const ${name} = () => ${text};`;
};

const format = async (code: string, lang: string) => {
	try {
		return (
			await prettier.format(code, {
				...prettierOptions,
				parser: lang === 'tsx' ? 'babel-ts' : 'babel',
			})
		).trimEnd();
	} catch {
		return code.trim();
	}
};

interface StoryGroup {
	/** Heading and shared code of one stories file; empty when it has none */
	setup: string;
	stories: string[];
}

interface Examples {
	groups: StoryGroup[];
	/** The one example `llms-full.txt` keeps */
	first: string;
	/** The Storybook docs pages, one per stories file */
	links: string[];
}

/**
 * Every story in the component's stories files, in Storybook's sidebar order,
 * as code a consumer can use. A story that only renders an `__examples__`
 * file is that file; another story is a component with its args written in.
 * Storybook's own code (imports, `meta`, decorators, `parameters`) is left
 * out, and imports use the package paths.
 *
 * `first` is the first `__examples__` file (a standalone app), or else the
 * first story with its shared code.
 */
const storyExamples = async (dir: string): Promise<Examples> => {
	const docs = join(root, 'components', dir, '__docs__');
	if (!existsSync(docs)) return { groups: [], first: '', links: [] };
	const parsed = readdirSync(docs, { recursive: true, encoding: 'utf8' })
		.filter((name) => STORIES_RE.test(name))
		.map((name) => join(docs, name))
		.map((path) => {
			const code = readFileSync(path, 'utf8');
			const csf = loadCsf(code, {
				fileName: path,
				makeTitle: (title) => title ?? '',
			}).parse();
			return { path, code, title: csf.meta.title ?? '', csf };
		})
		.sort((a, b) => a.title.localeCompare(b.title));

	const shown = new Set<string>();
	const groups: StoryGroup[] = [];
	const links: string[] = [];
	let firstFile = '';
	let firstStory = '';
	for (const { path, code, title, csf } of parsed) {
		links.push(`${site}?path=/docs/${sanitize(title)}--docs`);
		const lang = path.endsWith('.tsx') ? 'tsx' : 'jsx';
		const source = ts.createSourceFile(
			path,
			code,
			ts.ScriptTarget.Latest,
			true,
			lang === 'tsx' ? ts.ScriptKind.TSX : ts.ScriptKind.JSX
		);
		const stories = csf.indexInputs;
		const exportNames = new Set(stories.map((story) => story.exportName));
		const examples = new Map<string, string>();

		// The meta: `export default {...}`, or `export default meta`.
		let metaNode: ts.Expression | undefined;
		let metaName: string | undefined;
		for (const statement of source.statements)
			if (ts.isExportAssignment(statement)) {
				const expression = unwrap(statement.expression);
				if (ts.isIdentifier(expression)) metaName = expression.text;
				else metaNode = expression;
			}
		const declared = (statement: ts.Statement): string[] =>
			ts.isVariableStatement(statement)
				? statement.declarationList.declarations.flatMap((d) =>
						ts.isIdentifier(d.name) ? [d.name.text] : []
					)
				: (ts.isFunctionDeclaration(statement) ||
							ts.isClassDeclaration(statement) ||
							ts.isTypeAliasDeclaration(statement) ||
							ts.isInterfaceDeclaration(statement)) &&
					  statement.name
					? [statement.name.text]
					: [];
		const initializer = (statement: ts.Statement) =>
			ts.isVariableStatement(statement)
				? statement.declarationList.declarations[0].initializer
				: undefined;
		if (metaName)
			for (const statement of source.statements)
				if (declared(statement).includes(metaName))
					metaNode = initializer(statement) && unwrap(initializer(statement)!);
		const property = (
			object: ts.Expression | undefined,
			key: string
		): ts.Expression | ts.MethodDeclaration | undefined => {
			if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
			for (const p of object.properties) {
				if (
					ts.isPropertyAssignment(p) &&
					ts.isIdentifier(p.name) &&
					p.name.text === key
				)
					return p.initializer;
				if (
					ts.isMethodDeclaration(p) &&
					ts.isIdentifier(p.name) &&
					p.name.text === key
				)
					return p;
			}
			return undefined;
		};
		const expression = (node: ts.Node | undefined) =>
			node && !ts.isMethodDeclaration(node)
				? (node as ts.Expression)
				: undefined;
		const metaArgs = objectArgs(expression(property(metaNode, 'args')), source);
		const metaRender = property(metaNode, 'render');
		const metaComponent = property(metaNode, 'component')?.getText(source);
		// A meta `render` that only keeps a controlled prop in sync with the
		// Controls panel (`useArgs`) renders the component with its args: it
		// returns `<Component {...args} …/>` and nothing else.
		const metaRenderText = metaRender?.getText(source) ?? '';
		const metaRenderSyncs = /\buseArgs\b/.test(metaRenderText);
		const metaRenderIsArgs =
			!metaRender ||
			(metaRenderSyncs &&
				new RegExp(
					`return\\s*\\(?\\s*<${metaComponent}\\s+\\{\\.\\.\\.args\\}[^]*?\\/>\\s*\\)?;?\\s*\\}$`
				).test(metaRenderText));
		// A `useArgs` render that wraps the component (a button that opens a
		// Modal) is Storybook's own. The recipes show that as app code, so the
		// stories that only set its args are left out.
		const metaRenderWraps = metaRenderSyncs && !metaRenderIsArgs;

		// Statements: imports and shared code, and each story's own.
		const setup: { text: string; names: string[]; isImport: boolean }[] = [];
		const helpers = new Map<string, ts.Expression>();
		const own = new Map<string, ts.Statement[]>();
		const owner = (statement: ts.Statement): string | undefined => {
			const [name] = declared(statement);
			if (name && exportNames.has(name)) return name;
			if (
				ts.isExpressionStatement(statement) &&
				ts.isBinaryExpression(statement.expression) &&
				ts.isPropertyAccessExpression(statement.expression.left) &&
				ts.isIdentifier(statement.expression.left.expression) &&
				exportNames.has(statement.expression.left.expression.text)
			)
				return statement.expression.left.expression.text;
			return undefined;
		};
		for (const statement of source.statements) {
			if (ts.isExportAssignment(statement)) continue;
			const names = declared(statement);
			if (metaName && names.includes(metaName)) continue;
			if (
				ts.isImportDeclaration(statement) &&
				ts.isStringLiteral(statement.moduleSpecifier)
			) {
				const specifier = statement.moduleSpecifier.text;
				if (/^(@storybook\/|storybook\/)/.test(specifier)) continue;
				// The docs source of a recipe story: the example file, shown as is.
				if (specifier.endsWith('?raw')) continue;
				const file = exampleFile(path, specifier);
				const clause = statement.importClause;
				if (file) {
					const locals = [
						clause?.name?.text,
						...(clause?.namedBindings && ts.isNamedImports(clause.namedBindings)
							? clause.namedBindings.elements.map((e) => e.name.text)
							: []),
					].filter((n): n is string => Boolean(n));
					for (const local of locals) examples.set(local, file);
					setup.push({
						text: statement
							.getText(source)
							.replace(
								`'${specifier}'`,
								`'./${basename(file, extname(file))}'`
							),
						names: locals,
						isImport: true,
					});
					continue;
				}
				const bindings = [
					clause?.name?.text,
					...(clause?.namedBindings && ts.isNamedImports(clause.namedBindings)
						? clause.namedBindings.elements.map((e) => e.name.text)
						: clause?.namedBindings &&
							  ts.isNamespaceImport(clause.namedBindings)
							? [clause.namedBindings.name.text]
							: []),
				].filter((n): n is string => Boolean(n));
				setup.push({
					text: statement
						.getText(source)
						.replace(`'${specifier}'`, `'${packageImport(path, specifier)}'`),
					names: bindings,
					isImport: true,
				});
				continue;
			}
			if (
				ts.isTypeAliasDeclaration(statement) &&
				/\b(StoryObj|Meta|StoryFn)\b/.test(statement.getText(source))
			)
				continue;
			const name = owner(statement);
			if (name) {
				own.set(name, [...(own.get(name) ?? []), statement]);
				continue;
			}
			const init = initializer(statement);
			if (names[0] && init) helpers.set(names[0], unwrap(init));
			setup.push({
				text: withoutActions(statement.getFullText(source).trim()),
				names,
				isImport: false,
			});
		}

		const asComponent = (name: string) =>
			examples.has(name) || setup.some((s) => s.names.includes(name))
				? `${name}Story`
				: name;
		/** The example a render body renders by itself, if it is just `<Example />` */
		const onlyExample = (body: ts.Node | undefined) => {
			const node =
				body && ts.isExpression(body as ts.Expression)
					? unwrap(body as ts.Expression)
					: body;
			if (
				node &&
				ts.isJsxSelfClosingElement(node) &&
				ts.isIdentifier(node.tagName)
			)
				return node.attributes.properties.length === 0
					? examples.get(node.tagName.text)
					: undefined;
			return undefined;
		};

		const storyCode: {
			heading: string;
			description?: string;
			code: string;
			file?: string;
			/** An args story, as one JSX element for the Variants block */
			variant?: string;
		}[] = [];
		for (const story of stories) {
			const statements = own.get(story.exportName) ?? [];
			const heading = story.name ?? story.exportName;
			let render: ts.Node | undefined;
			let storyArgs: Arg[] = [];
			let description: string | undefined;
			let bindOf: string | undefined;
			let ownRender = false;
			for (const statement of statements) {
				const init = initializer(statement);
				if (init) {
					const value = unwrap(init);
					if (ts.isObjectLiteralExpression(value)) {
						render = property(value, 'render');
						ownRender = !!render;
						storyArgs = objectArgs(expression(property(value, 'args')), source);
						const story = property(value, 'parameters');
						const text = story?.getText(source).match(/story:\s*'([^']*)'/);
						if (text) description = text[1];
					} else if (
						ts.isCallExpression(value) &&
						ts.isPropertyAccessExpression(value.expression) &&
						value.expression.name.text === 'bind' &&
						ts.isIdentifier(value.expression.expression)
					) {
						bindOf = value.expression.expression.text;
						render = helpers.get(bindOf);
						ownRender = true;
					} else {
						render = value;
						ownRender = true;
					}
				} else if (ts.isFunctionDeclaration(statement)) {
					render = statement;
					ownRender = true;
				} else if (
					ts.isExpressionStatement(statement) &&
					ts.isBinaryExpression(statement.expression)
				) {
					const left = statement.expression.left as ts.PropertyAccessExpression;
					if (left.name.text === 'args')
						storyArgs = objectArgs(statement.expression.right, source);
					if (left.name.text === 'parameters') {
						const text = statement.expression.right
							.getText(source)
							.match(/story:\s*'([^']*)'/);
						if (text) description = text[1];
					}
				}
			}
			const args = mergeArgs(metaArgs, storyArgs);
			// A story that only sets props: the component with them, without the
			// spies. With literal props it is one line of the Variants block.
			const shownArgs = args.filter((arg) => !isSpy(arg.node));
			if (!ownRender && metaRenderWraps) continue;
			const argsOnly = !ownRender && metaRenderIsArgs && metaComponent;
			if (
				argsOnly &&
				shownArgs.every((arg) => arg.name && arg.node && isLiteral(arg.node))
			) {
				const children = shownArgs.find((arg) => arg.name === 'children');
				const attributes = jsxAttributes(
					shownArgs
						.filter((arg) => arg !== children)
						.map((arg) => ({
							...arg,
							text: oneLine(arg.text).replace(/,(\s*[}\]])/g, '$1'),
						}))
				);
				const open = `<${metaComponent}${attributes ? ` ${attributes}` : ''}`;
				const childText =
					children &&
					(/^'[^'{}<>]*'$/.test(children.text)
						? children.text.slice(1, -1)
						: `{${children.text}}`);
				storyCode.push({
					heading,
					description,
					code: '',
					variant: childText
						? `${open}>${childText}</${metaComponent}>`
						: `${open} />`,
				});
				continue;
			}
			const name = asComponent(story.exportName);
			if (argsOnly) {
				storyCode.push({
					heading,
					description,
					code: withoutActions(
						`const ${name} = () => <${metaComponent} ${jsxAttributes(shownArgs.filter((arg) => arg.name))} />;`
					),
				});
				continue;
			}
			render ??= metaRender;
			let code = '';
			let file: string | undefined;
			if (
				render &&
				(ts.isArrowFunction(render) ||
					ts.isFunctionExpression(render) ||
					ts.isMethodDeclaration(render) ||
					ts.isFunctionDeclaration(render))
			) {
				const fn = render as ts.FunctionLikeDeclaration;
				file =
					!fn.parameters.length || !args.length
						? onlyExample(fn.body)
						: undefined;
				if (!file) {
					if (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))
						code =
							fn.parameters.length && args.length
								? renderWithArgs(fn, shownArgs, name, source)
								: ts.isFunctionExpression(fn) && fn.name
									? fn.getText(source)
									: `const ${name} = () => ${fn.body!.getText(source)};`;
					else code = `const ${name} = () => ${fn.body!.getText(source)};`;
				}
			} else if (!render && metaComponent)
				code = `const ${name} = () => <${metaComponent} ${jsxAttributes(args.filter((arg) => arg.name))} />;`;
			else if (render) code = `const ${name} = ${render.getText(source)};`;
			code = withoutActions(code);
			storyCode.push({ heading, description, code, file });
		}

		// Shared code that no story uses (the Storybook `Template`, decorators) goes.
		const used = new Set<number>();
		let pending = storyCode.map((s) => s.code).join('\n');
		for (let changed = true; changed;) {
			changed = false;
			setup.forEach((statement, index) => {
				if (used.has(index)) return;
				if (
					statement.names.some((n) => new RegExp(`\\b${n}\\b`).test(pending)) ||
					(!statement.names.length && !statement.isImport)
				) {
					used.add(index);
					if (!statement.isImport) pending += `\n${statement.text}`;
					changed = true;
				}
			});
		}
		const setupCode = setup
			.filter((_, index) => used.has(index))
			.map((statement, index, all) =>
				index && !(statement.isImport && all[index - 1].isImport)
					? `\n${statement.text}`
					: statement.text
			)
			.join('\n');

		const exampleBlock = (file: string) => {
			shown.add(file);
			const ext = extname(file);
			const block = [
				`\`${basename(file)}\` (from \`${relative(root, file)}\`):`,
				'',
				fence(
					exampleSource(file),
					ext === '.tsx' || ext === '.ts' ? 'tsx' : 'jsx'
				),
			].join('\n');
			firstFile ||= block;
			return block;
		};
		const group: StoryGroup = {
			setup: setupCode
				? [
						`### Shared code: \`${relative(root, path)}\``,
						'',
						`The stories from ${title} below use these imports and helpers.`,
						'',
						fence(await format(setupCode, lang), lang),
						// Examples the shared code renders
						...[...examples]
							.filter(
								([local, example]) =>
									!shown.has(example) &&
									new RegExp(`\\b${local}\\b`).test(
										setup
											.filter((st, index) => used.has(index) && !st.isImport)
											.map((st) => st.text)
											.join('\n')
									)
							)
							.map(([, example]) => `\n${exampleBlock(example)}`),
					].join('\n')
				: '',
			stories: [],
		};
		const variants = storyCode.filter((story) => story.variant);
		let variantsShown = false;
		const componentImport =
			metaComponent &&
			setup.find((s) => s.isImport && s.names.includes(metaComponent))?.text;
		for (const { heading, description, code, file, variant } of storyCode) {
			if (variant) {
				// Every args story goes in one block, where the first one was.
				if (variantsShown) continue;
				variantsShown = true;
				const lines = variants.map(
					(v) =>
						`// ${v.heading}${v.description ? `: ${oneLine(v.description)}` : ''}\n${v.variant}`
				);
				const block = fence(
					[componentImport, ...lines].filter(Boolean).join('\n\n'),
					'tsx'
				);
				firstStory ||= [
					`From \`${relative(root, path)}\`, the stories that only set props:`,
					'',
					block,
				].join('\n');
				group.stories.push(
					[
						'### Variants',
						'',
						`The stories in ${title} that only set props, as the JSX each one renders.`,
						'',
						block,
					].join('\n')
				);
				continue;
			}
			if (file && shown.has(file) && /^docs? ?site/i.test(heading)) continue;
			const out = [`### ${heading}`, ''];
			if (description) out.push(description, '');
			if (file)
				out.push(
					shown.has(file)
						? `Renders \`${relative(root, file)}\`, shown above.`
						: exampleBlock(file)
				);
			else {
				const formatted = await format(code, lang);
				firstStory ||= [
					`From \`${relative(root, path)}\`, story ${heading}:`,
					'',
					fence(
						setupCode
							? `${await format(setupCode, lang)}\n\n${formatted}`
							: formatted,
						lang
					),
				].join('\n');
				out.push(fence(formatted, lang));
				for (const [local, example] of examples)
					if (!shown.has(example) && new RegExp(`\\b${local}\\b`).test(code))
						out.push('', exampleBlock(example));
			}
			group.stories.push(out.join('\n'));
		}
		groups.push(group);
	}
	return { groups, first: firstFile || firstStory, links };
};

/**
 * The stories as markdown. Stories stay in `main` while it is under `budget`;
 * the rest go to `overflow`, each with its stories file's shared code.
 */
const examplesMarkdown = (groups: StoryGroup[], budget: number) => {
	const main: string[] = [];
	const overflow: string[] = [];
	let size = 0;
	for (const group of groups) {
		const kept: string[] = [];
		const moved: string[] = [];
		for (const story of group.stories) {
			const cost = story.length + (kept.length ? 0 : group.setup.length);
			if (size + cost <= budget || (!main.length && !kept.length)) {
				kept.push(story);
				size += cost;
			} else moved.push(story);
		}
		const join = (stories: string[]) =>
			[group.setup, ...stories].filter(Boolean).join('\n\n');
		if (kept.length) main.push(join(kept));
		if (moved.length) overflow.push(join(moved));
	}
	return { main: main.join('\n\n'), overflow: overflow.join('\n\n') };
};

interface Rendered {
	dir: string;
	title: string;
	/** Primary names of the other modules in the directory */
	related: string[];
	summary: string;
	/** The full component file: API and every story */
	markdown: string;
	/** The `llms-full.txt` section: API, one example, a link to the full file */
	summaryMarkdown: string;
	/** Stories past the file budget, for `<dir>.examples.md` */
	overflowMarkdown?: string;
}

const renderComponent = async (component: Component): Promise<Rendered> => {
	const { dir, json } = component;
	const infos = component.entries.map((entry) => {
		const file = declarationFile(entry.modulePath);
		if (!file) warn(`${entry.modulePath}: no declaration file in ${typesDir}`);
		return file
			? describeEntry(file, entry.names[0])
			: ({ description: '', kind: 'untyped' } as EntryInfo);
	});
	const [main] = component.entries;
	const title = main.names[0];
	const description =
		infos[0].description ||
		sourceDescription(main.modulePath, title) ||
		`${json['display-name'] ?? title}.`;

	const lines: string[] = [`# ${title}`, '', description, ''];

	lines.push('## Import', '');
	const named = component.entries.map((entry) => entry.names[0]);
	lines.push(
		fence(
			[
				`import { ${named.join(', ')} } from '${pkg.name}';`,
				'// or, one entry point per module:',
				...component.entries.map(
					(entry) =>
						`import ${entry.names[0]} from '${subpath(entry.modulePath)}';`
				),
			].join('\n'),
			'tsx'
		),
		''
	);
	// The `SLDS<Name>` aliases are covered once, in the rules (docs/llms-rules.md).
	component.entries.forEach((entry, index) => {
		const info = infos[index];
		const name = entry.names[0];
		lines.push(`## ${name}${info.kind === 'component' ? ' props' : ''}`, '');
		const description =
			index > 0 &&
			(info.description || sourceDescription(entry.modulePath, name));
		if (description) lines.push(description, '');
		if (info.kind === 'untyped') {
			lines.push('Its props are not typed (`any`) in this release.', '');
			return;
		}
		if (info.kind === 'function') {
			if (info.signature)
				lines.push(fence(`${name}${info.signature}`, 'ts'), '');
			return;
		}
		const props = info.props!;
		if (info.propsTypeName)
			lines.push(
				fence(
					`import type { ${info.propsTypeName} } from '${subpath(entry.modulePath)}';`,
					'ts'
				),
				''
			);
		if (props.isUnion)
			lines.push(
				'The props type is a union: some props only apply to some variants (see the Types block). A prop is marked required only when every variant requires it.',
				''
			);
		lines.push(propsTable(props), '');
		if (props.ref) lines.push(`Accepts a \`ref\`: \`${props.ref}\`.`, '');
		if (props.passThrough.length)
			lines.push(
				`Other props from ${props.passThrough
					.map((name) => `\`${name}\``)
					.join(', ')} (\`@types/react\`) pass through to the element.`,
				''
			);
	});

	// `llms-full.txt` leaves out the Types block (and all but one example) to
	// fit in one context window; the component file has both.
	const summaryLines = [...lines];
	const types = typesBlock(infos, dir);
	if (types)
		lines.push(
			'## Types',
			'',
			'Declarations the props above refer to, from the package `.d.ts`:',
			'',
			types,
			''
		);

	const examples = await storyExamples(dir);
	const storybook = examples.links.length
		? `Storybook: ${examples.links.map((link) => `<${link}>`).join(', ')}.`
		: '';
	if (examples.first)
		summaryLines.push(
			'## Example',
			'',
			`One example; [${dir}.md](${componentUrl(dir)}) has every Storybook story for this component${types ? ' and the declarations of the types the props use' : ''}.`,
			'',
			examples.first,
			''
		);
	else
		summaryLines.push(
			`Full file, with ${types ? 'the type declarations' : 'more detail'}: [${dir}.md](${componentUrl(dir)}).`,
			''
		);
	let overflowMarkdown: string | undefined;
	if (examples.groups.length) {
		const intro = `Every story in Storybook for this component, in sidebar order, as code for an app: imports use the package paths, and Storybook's own code (\`meta\`, decorators, \`parameters\`) is left out. A story that renders an \`__examples__\` file shows that file the first time. Icons are served from \`/assets/icons\` (see \`IconSettings\`). ${storybook}`;
		const { main, overflow } = examplesMarkdown(
			examples.groups,
			FILE_BUDGET - lines.join('\n').length
		);
		lines.push('## Examples', '', intro, '', main, '');
		if (overflow) {
			lines.push(
				`More stories: [${dir}.examples.md](${site}components/${dir}.examples.md).`,
				''
			);
			overflowMarkdown = [
				`# ${title} examples`,
				'',
				`The stories from [${dir}.md](${componentUrl(dir)}) that do not fit in that file. ${storybook}`,
				'',
				overflow,
				'',
			].join('\n');
		}
	}

	return {
		dir,
		title,
		related: component.entries.slice(1).map((entry) => entry.names[0]),
		summary: firstSentence(description),
		markdown: `${lines.join('\n').trimEnd()}\n`,
		summaryMarkdown: `${summaryLines.join('\n').trimEnd()}\n`,
		overflowMarkdown,
	};
};

// --- Output --------------------------------------------------------------------

const rendered: Rendered[] = [];
for (const component of [...components.values()].sort((a, b) =>
	a.dir.localeCompare(b.dir)
))
	rendered.push(await renderComponent(component));

const guides = GUIDES.filter((guide) => existsSync(join(root, guide.path)));

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, 'components'), { recursive: true });
for (const component of rendered) {
	writeFileSync(
		join(outDir, 'components', `${component.dir}.md`),
		component.markdown
	);
	if (component.overflowMarkdown)
		writeFileSync(
			join(outDir, 'components', `${component.dir}.examples.md`),
			component.overflowMarkdown
		);
}
writeFileSync(join(outDir, 'rules.md'), readFileSync(join(root, RULES)));
for (const guide of guides) {
	const target = join(outDir, guide.path);
	mkdirSync(dirname(target), { recursive: true });
	writeFileSync(target, guideMarkdown(guide.path));
}

const rules = readFileSync(join(root, RULES), 'utf8').trimEnd();

const header = [
	`# ${pkg.name} ${pkg.version}`,
	'',
	`> React 19 components for the Salesforce Lightning Design System (SLDS 2), written in TypeScript. These docs are generated from the package's \`.d.ts\` files and examples for version ${pkg.version}. The 0.10.x API differs: when this file and your memory of the library disagree, this file is right.`,
	'',
	...(distTag
		? [
				`Install (this version is published under the \`${distTag}\` dist-tag; a plain install gives 0.10.x):`,
				'',
				fence(`npm install ${pkg.name}@${distTag}`, 'bash'),
			]
		: ['Install:', '', fence(`npm install ${pkg.name}`, 'bash')]),
	'',
	'Import from the package root, or from one component entry point:',
	'',
	fence(
		[
			`import { Button, IconSettings } from '${pkg.name}';`,
			`import Button from '${pkg.name}/components/button';`,
		].join('\n'),
		'tsx'
	),
	'',
	`Inside a project that installs the package, these files are also at \`node_modules/${pkg.name}/dist/llms/\`. The quick start and rules below are also in [rules.md](${site}rules.md), to copy into \`AGENTS.md\` or an editor's rules file.`,
	'',
	rules,
	'',
];

const byDir = new Map(rendered.map((component) => [component.dir, component]));
const ungrouped = rendered.filter(
	(component) =>
		!Object.values(GROUPS).some((dirs) => dirs.includes(component.dir))
);
if (ungrouped.length)
	warn(
		`not in a GROUPS section of llms.txt: ${ungrouped.map((c) => c.dir).join(', ')}`
	);
const indexLine = (component: Rendered) =>
	`- [${component.title}](${componentUrl(component.dir)}): ${component.summary}${
		component.related.length ? ` Also: ${component.related.join(', ')}.` : ''
	}`;

const llmsTxt = [
	...header,
	...(guides.length
		? [
				'## Guides',
				'',
				...guides.map(
					(guide) =>
						`- [${guide.title}](${site}${guide.path}): ${guide.description}`
				),
				'',
			]
		: []),
	'## Components',
	'',
	...Object.entries(GROUPS).flatMap(([group, dirs]) => [
		`### ${group}`,
		'',
		...dirs.flatMap((dir) => {
			const component = byDir.get(dir);
			return component ? [indexLine(component)] : [];
		}),
		'',
	]),
	...(ungrouped.length
		? ['### Other', '', ...ungrouped.map(indexLine), '']
		: []),
	'## Optional',
	'',
	`- [llms-full.txt](${site}llms-full.txt): the description, imports and props of every component in this index, with one example each, in one file. The component files above add the type declarations and every Storybook story.`,
	'',
].join('\n');

const llmsFull = [
	...header,
	...guides.map((guide) => guideMarkdown(guide.path).trimEnd() + '\n'),
	...rendered.map((component) => component.summaryMarkdown),
].join('\n');

writeFileSync(join(outDir, 'llms.txt'), llmsTxt);
writeFileSync(join(outDir, 'llms-full.txt'), llmsFull);

/* eslint-disable no-console */
for (const message of warnings)
	console.warn(`generate-llm-docs: warning: ${message}`);
console.log(
	`generate-llm-docs: wrote ${rendered.length} component files to ${outDir.slice(root.length) || outDir}.`
);
