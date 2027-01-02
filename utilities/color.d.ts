/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type {
	ColorPickerErrors,
	ColorPickerHSV,
	ColorPickerRGB,
	ColorPickerWorkingColor,
} from '../components/color-picker/types';

/** Returns a truthy value when the hex value is valid. */
type HexValidator = ((hex: string) => unknown) | undefined;

/**
 * The values `getNewColor` builds a color from: a hex value, or some RGB or HSV channels.
 * Channel values can be the raw text of an input.
 */
interface ColorOptions {
	hex?: string;
	name?: string | null;
	red?: number | string;
	green?: number | string;
	blue?: number | string;
	hue?: number | string;
	saturation?: number | string;
	value?: number | string;
}

declare const ColorUtils: {
	getNewColor(
		options: ColorOptions,
		customHexValidator?: HexValidator,
		oldColor?: Partial<ColorPickerWorkingColor>
	): ColorPickerWorkingColor;
	getDeltaColor(
		options: { saturation?: number; value?: number },
		customHexValidator: HexValidator,
		oldColor: ColorPickerWorkingColor
	): ColorPickerWorkingColor;
	isValidHex(value: string): boolean;
	getRgbErrors(rgb: Partial<ColorPickerRGB>): ColorPickerErrors;
	getHsvFromHex(hex: string): ColorPickerHSV;
	getHexFromHsv(hsv: ColorPickerHSV): string;
	getHexFromNamedColor(name: string): string | null;
	getHsvFromRgb(rgb: ColorPickerRGB): ColorPickerHSV;
	getRgbFromHsv(hsv: ColorPickerHSV): ColorPickerRGB;
	getHexFromRgb(rgb: ColorPickerRGB): string;
	getRgbFromHex(hex: string): ColorPickerRGB;
	toSixDigitHex(value: string): string;
};

export default ColorUtils;
