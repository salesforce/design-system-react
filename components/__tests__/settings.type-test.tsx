// Type-level tests for `Settings` and its `SettingsApi` type.
import { Settings, type SettingsApi } from '../index';

export const settingsApi: SettingsApi = Settings;
export const assetsPath: string = Settings.getAssetsPath();

export const replaceMethod = () => {
	// @ts-expect-error the `Settings` methods are readonly
	Settings.setAssetsPath = () => {};
};

// @ts-expect-error `getAssetsPath` returns a string
export const numberAssetsPath: number = Settings.getAssetsPath();

// @ts-expect-error `GlobalSettings` was renamed to `SettingsApi` before a release shipped it
export type { GlobalSettings } from '../index';
