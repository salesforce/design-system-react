import {
	ReactNode,
	CSSProperties,
	HTMLAttributes,
	KeyboardEvent,
	MouseEvent,
	Ref,
} from 'react';
import type { ClassNameValue } from '../../../../types/common';

export type DialogAlign =
	| 'top'
	| 'top left'
	| 'top right'
	| 'right'
	| 'right top'
	| 'right bottom'
	| 'bottom'
	| 'bottom left'
	| 'bottom right'
	| 'left'
	| 'left top'
	| 'left bottom';

export type DialogPosition =
	'absolute' | 'overflowBoundaryElement' | 'relative';

export type DialogVariant = 'dropdown' | 'popover' | 'tooltip';

export type DialogContainerProps = HTMLAttributes<HTMLDivElement>;

export interface DialogProps {
	align?: DialogAlign;
	children: ReactNode;
	className?: ClassNameValue;
	closeOnTabKey?: boolean;
	contentsClassName?: ClassNameValue;
	context?: unknown;
	containerProps?: DialogContainerProps;
	hasNubbin?: boolean;
	isNubbinHidden?: boolean;
	hasStaticAlignment?: boolean;
	inheritWidthOf?: 'target' | 'menu' | 'none' | string;
	offset?: string;
	onCancel?: (
		event?: MouseEvent | KeyboardEvent,
		data?: { trigger?: string }
	) => void;
	onClose?: (
		event?: React.SyntheticEvent,
		data?: { componentWillUnmount?: boolean; trigger?: string }
	) => void;
	onKeyDown?: (event: KeyboardEvent) => void;
	onMouseDown?: (event: MouseEvent) => void;
	onMouseEnter?: (event: MouseEvent) => void;
	onMouseLeave?: (event: MouseEvent) => void;
	onOpen?: (
		event?: React.SyntheticEvent,
		data?: { portal?: HTMLElement } | Record<string, unknown>
	) => void;
	onRequestTargetElement?: () => HTMLElement | null;
	outsideClickIgnoreClass?: string;
	position?: DialogPosition;
	style?: CSSProperties;
	variant?: DialogVariant;
	ref?: Ref<HTMLElement>;
}

declare const Dialog: React.ForwardRefExoticComponent<
	DialogProps & React.RefAttributes<HTMLElement>
>;
export default Dialog;
