/*
 * The package root names each type in an `export type { … }` list, not with
 * `export type *` (see components/index.ts). This test makes sure that a type
 * added to a component module also reaches the root: every type-only export
 * of a module that the root re-exports from must be a root export, unless it
 * is deprecated. A deprecated type stays in its module only.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { beforeAll, describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const indexFile = join(root, 'components/index.ts');

let checker;
let options;
let program;

const moduleExports = (fileName) => {
	const source = program.getSourceFile(fileName);
	return checker.getExportsOfModule(checker.getSymbolAtLocation(source));
};

const target = (symbol) =>
	symbol.flags & ts.SymbolFlags.Alias
		? checker.getAliasedSymbol(symbol)
		: symbol;

const isDeprecated = (symbol) =>
	[symbol, target(symbol)].some((s) =>
		s.getJsDocTags(checker).some((tag) => tag.name === 'deprecated')
	);

const isTypeOnly = (symbol) =>
	(target(symbol).flags & ts.SymbolFlags.Value) === 0;

beforeAll(() => {
	const config = ts.getParsedCommandLineOfConfigFile(
		join(root, 'tsconfig.json'),
		{},
		{ ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} }
	);
	options = config.options;
	program = ts.createProgram([indexFile], options);
	checker = program.getTypeChecker();
});

describe('the package root type exports', () => {
	it('list every current type of each component module', () => {
		const rootNames = new Set(moduleExports(indexFile).map((s) => s.name));
		const specifiers = new Set(
			[
				...readFileSync(indexFile, 'utf8').matchAll(/ from '(\.\/[^']+)';/g),
			].map((match) => match[1])
		);
		const missing = [];
		for (const specifier of specifiers) {
			const { resolvedModule } = ts.resolveModuleName(
				specifier,
				indexFile,
				options,
				ts.sys
			);
			for (const symbol of moduleExports(resolvedModule.resolvedFileName)) {
				if (
					isTypeOnly(symbol) &&
					!isDeprecated(symbol) &&
					!rootNames.has(symbol.name)
				)
					missing.push(`${symbol.name} (${specifier})`);
			}
		}
		// Add each missing type to the module's `export type { … }` list in
		// components/index.ts.
		expect(missing).toEqual([]);
	});

	it('list no deprecated type', () => {
		const deprecated = moduleExports(indexFile)
			.filter((symbol) => isTypeOnly(symbol) && isDeprecated(symbol))
			.map((symbol) => symbol.name);
		expect(deprecated).toEqual([]);
	});
});
