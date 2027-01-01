// Type-level tests for `Settings` and its `GlobalSettings` type.
import { Settings, type GlobalSettings } from '../index';

export const globalSettings: GlobalSettings = Settings;
export const assetsPath: string = Settings.getAssetsPath();

export const replaceMethod = () => {
	// @ts-expect-error the `Settings` methods are readonly
	Settings.setAssetsPath = () => {};
};

// @ts-expect-error `getAssetsPath` returns a string
export const numberAssetsPath: number = Settings.getAssetsPath();
