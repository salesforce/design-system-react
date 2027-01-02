import React, { useRef, useCallback } from 'react';
import findIndex from 'lodash.findindex';

import SwatchOption from './swatch-option';
import KEYS from '../../../utilities/key-code';
import EventUtil from '../../../utilities/event';
import { ColorPickerWorkingColor, ColorPickerLabels } from '../types';

import useDirection from '../../direction-settings/private/use-direction';
import logicalArrowKey from '../../../utilities/key-direction';

export interface SwatchPickerProps {
	/** Id of the element that names the swatch listbox */
	ariaLabelledby: string;
	/** Current working color object */
	color: ColorPickerWorkingColor;
	/** Labels for internationalization */
	labels?: ColorPickerLabels;
	/** Callback when a swatch is selected */
	onSelect: (
		event: React.MouseEvent | React.KeyboardEvent,
		data: { hex: string }
	) => void;
	/** Array of hex color values for the swatch options */
	swatchColors: string[];
}

/**
 * SwatchPicker displays a grid of color swatches for selection.
 */
const SwatchPicker: React.FC<SwatchPickerProps> = ({
	ariaLabelledby,
	color,
	labels,
	onSelect,
	swatchColors,
}) => {
	const direction = useDirection();
	const swatchColorRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

	const selectPreviousColor = useCallback(
		(event: React.KeyboardEvent) => {
			const index = findIndex(
				swatchColors,
				(item: string) => item === color.hex
			);
			const nextIndex =
				index === -1 || index === swatchColors.length - 1 ? 0 : index + 1;
			const prevColor = swatchColors[nextIndex];
			onSelect(event, { hex: prevColor });
			swatchColorRefs.current[prevColor]?.focus();
		},
		[color.hex, onSelect, swatchColors]
	);

	const selectNextColor = useCallback(
		(event: React.KeyboardEvent) => {
			const index = findIndex(
				swatchColors,
				(item: string) => item === color.hex
			);
			let prevIndex: number;
			if (index === 0) {
				prevIndex = swatchColors.length - 1;
			} else if (index === -1) {
				prevIndex = 0;
			} else {
				prevIndex = index - 1;
			}
			const nextColor = swatchColors[prevIndex];
			onSelect(event, { hex: nextColor });
			swatchColorRefs.current[nextColor]?.focus();
		},
		[color.hex, onSelect, swatchColors]
	);

	const handleKeyDown = useCallback(
		(event: React.KeyboardEvent) => {
			const keyDownCallbacks: Record<string, () => void> = {
				[KEYS.RIGHT]: () => {
					selectPreviousColor(event);
				},
				[KEYS.DOWN]: () => {
					selectPreviousColor(event);
				},
				[KEYS.LEFT]: () => {
					selectNextColor(event);
				},
				[KEYS.UP]: () => {
					selectNextColor(event);
				},
			};

			const key = logicalArrowKey(event.key, direction);
			if (key && keyDownCallbacks[key]) {
				EventUtil.trapEvent(event);
				keyDownCallbacks[key]();
			}
		},
		[direction, selectNextColor, selectPreviousColor]
	);

	const addRef = useCallback(
		(swatchColor: string) => (el: HTMLAnchorElement | null) => {
			swatchColorRefs.current[swatchColor] = el;
		},
		[]
	);

	const isSelectedColorInSwatch = swatchColors.includes(color.hex);

	return (
		<ul
			aria-labelledby={ariaLabelledby}
			className="slds-color-picker__swatches"
			role="listbox"
			onKeyDown={handleKeyDown}
		>
			{swatchColors.map((swatchColor, index) => (
				<SwatchOption
					color={swatchColor}
					key={swatchColor || `transparent-${index}`}
					labels={labels}
					onSelect={onSelect}
					swatchOptionRef={addRef(swatchColor)}
					workingColor={color}
					tabIndex={
						(color && color.hex === swatchColor) ||
						(index === 0 && !isSelectedColorInSwatch)
							? 0
							: -1
					}
				/>
			))}
		</ul>
	);
};

SwatchPicker.displayName = 'SLDSSwatchPicker';

export default SwatchPicker;
