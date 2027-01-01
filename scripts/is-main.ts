/*
 * Is this module the script Node was started with? Compares real paths, so a
 * symlinked checkout or a relative argv path still runs `main()`. A plain
 * `import.meta.url === pathToFileURL(process.argv[1]).href` check is false
 * when one side goes through a symlink, and the script then does nothing.
 */
import { realpathSync } from 'fs';
import { fileURLToPath } from 'url';

export const isMain = (moduleUrl: string): boolean => {
	const entry = process.argv[1];
	if (!entry) return false;
	try {
		return realpathSync(fileURLToPath(moduleUrl)) === realpathSync(entry);
	} catch {
		return false;
	}
};
