/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import {
	Component,
	forwardRef,
	type ForwardedRef,
	type ForwardRefExoticComponent,
	type ReactNode,
	type RefAttributes,
} from 'react';

import memoize from 'memoize-one';

import type { TextTruncateProps } from '../../../types/utilities';

// The canvas is made on the first measure, not at import: the package root
// exports this module, and an import must not touch the DOM.
let canvasContext: CanvasRenderingContext2D | null | undefined;

const getCanvasContext = () => {
	if (canvasContext === undefined) {
		const canvas = document.createElement('canvas');
		canvasContext = canvas.getContext ? canvas.getContext('2d') : null;
	}
	return canvasContext;
};

const measureWidth = memoize((text: string, font: string) => {
	const context = getCanvasContext();
	if (!context) {
		return 0;
	}
	context.font = font;
	return context.measureText(text).width;
});

interface TruncateState {
	renderText?: ReactNode;
}

// The wrapper passes its `ref` here, for the outer container.
type TextTruncateClassProps = TextTruncateProps & {
	containerRef?: ForwardedRef<HTMLDivElement>;
};

class TextTruncateClass extends Component<
	TextTruncateClassProps,
	TruncateState
> {
	static displayName = 'TextTruncate';

	static defaultProps: Partial<TextTruncateClassProps> = {
		line: 1,
		text: '',
		truncateText: '…',
	};

	state: TruncateState = {};

	scope: HTMLElement | null = null;

	componentDidMount() {
		window.addEventListener('resize', this.onResize, false);
	}

	componentDidUpdate(nextProps: TextTruncateClassProps) {
		if (nextProps.text !== this.props.text) {
			this.update(nextProps);
		}
	}

	componentWillUnmount() {
		window.removeEventListener('resize', this.onResize, false);
	}

	onResize = () => {
		this.update(this.props);
	};

	getRenderText = (
		ref: HTMLElement | null,
		nextProps?: TextTruncateClassProps
	) => {
		if (!ref) {
			return;
		}

		this.scope = ref;

		// nextProps will be undefined for resize events, but will change if search or other props are changed
		let propsToRender;
		if (nextProps) {
			propsToRender = nextProps;
		} else {
			propsToRender = this.props;
		}

		const {
			containerClassName, // eslint-disable-line no-unused-vars, @typescript-eslint/no-unused-vars
			containerRef, // eslint-disable-line no-unused-vars, @typescript-eslint/no-unused-vars
			line,
			prefix,
			suffix,
			text,
			textTruncateChild,
			truncateText,
			wrapper,
			...props
		} = propsToRender;

		const resolvedText = text ?? '';
		const resolvedTruncateText = truncateText ?? '…';
		const resolvedLine = line ?? 1;

		const scopeWidth = this.scope.getBoundingClientRect().width;
		const style = window.getComputedStyle(this.scope);
		const font = [
			style['font-weight' as keyof CSSStyleDeclaration],
			style['font-style' as keyof CSSStyleDeclaration],
			style['font-size' as keyof CSSStyleDeclaration],
			style['font-family' as keyof CSSStyleDeclaration],
		].join(' ');

		// return if display:none
		if (scopeWidth === 0) {
			this.setState({ renderText: null });
			return;
		}

		let child: ReactNode;
		let outputText = resolvedText;

		// return if all of text can be displayed
		if (scopeWidth < measureWidth(resolvedText, font)) {
			let currentPos = 1;
			const maxTextLength = resolvedText.length;
			let truncatedText;
			let splitPos;
			let startPos = 0;
			let displayLine = resolvedLine;
			let width;
			let lastIsEng = false;
			let lastSpaceIndex;

			while (displayLine !== 0) {
				let ext = '';
				let extraWidthDueToPrefixStyle = 0;

				if (prefix && displayLine === resolvedLine - 1) {
					ext += ` ${prefix}`;
					// MAGIC NUMBER: (width at letter-spacing of 0.25rems - width at normal) / number of letters
					extraWidthDueToPrefixStyle = prefix.length * 0.66;
				}

				if (!displayLine) {
					ext += resolvedTruncateText;

					if (suffix) {
						ext += ` ${suffix}`;
					}
				}

				while (currentPos <= maxTextLength) {
					truncatedText = resolvedText.slice(startPos, startPos + currentPos);
					width =
						measureWidth(truncatedText + ext, font) +
						extraWidthDueToPrefixStyle;

					if (width < scopeWidth) {
						splitPos = resolvedText.indexOf(' ', currentPos + 1);
						if (splitPos === -1) {
							currentPos += 1;
							lastIsEng = false;
						} else {
							lastIsEng = true;
							currentPos = splitPos;
						}
					} else {
						let lastWidth = 0;
						do {
							currentPos -= 1;
							truncatedText = resolvedText.slice(
								startPos,
								startPos + currentPos
							);
							if (truncatedText[truncatedText.length - 1] === ' ') {
								truncatedText = resolvedText.slice(
									startPos,
									startPos + currentPos - 1
								);
							}
							if (lastIsEng) {
								lastSpaceIndex = truncatedText.lastIndexOf(' ');
								if (lastSpaceIndex > -1) {
									currentPos = lastSpaceIndex;
									truncatedText = resolvedText.slice(
										startPos,
										startPos + currentPos
									);
								}
							}
							width =
								measureWidth(truncatedText + ext, font) +
								extraWidthDueToPrefixStyle;
							if (width === lastWidth) {
								currentPos = 0;
								break;
							} else {
								lastWidth = width;
							}
						} while (width >= scopeWidth);
						startPos += currentPos;
						break;
					}
				}

				if (currentPos >= maxTextLength) {
					startPos = maxTextLength;
					break;
				}

				displayLine -= 1; // iterate
			}

			if (startPos !== maxTextLength) {
				outputText = `${resolvedText.slice(0, startPos)}${resolvedTruncateText} `;
				child = textTruncateChild;
			}
		}

		let renderText;
		if (wrapper) {
			renderText = wrapper(outputText, child);
		} else {
			renderText = (
				<div {...props}>
					{outputText}
					{child}
				</div>
			);
		}

		this.setState({ renderText });
	};

	setContainer = (node: HTMLDivElement | null) => {
		const { containerRef } = this.props;
		if (typeof containerRef === 'function') {
			containerRef(node);
		} else if (containerRef) {
			containerRef.current = node;
		}
		this.getRenderText(node);
	};

	update = (nextProps?: TextTruncateClassProps) => {
		this.getRenderText(this.scope, nextProps);
	};

	render() {
		const { containerClassName } = this.props;

		// inline style override
		return (
			<div
				ref={this.setContainer}
				className={containerClassName}
				style={{ overflow: 'hidden' }}
			>
				{this.state.renderText}
			</div>
		);
	}
}

/**
 * A utility that cuts `text` to fit the width of its container in `line`
 * lines. It is not an SLDS blueprint. It measures the text with a canvas, so
 * it shows nothing until it is mounted in a document that has layout. `ref`
 * gets the outer container.
 */
// Annotated so the `.d.ts` names `TextTruncateProps`, with its JSDoc, instead
// of an inlined copy.
const TextTruncate: ForwardRefExoticComponent<
	TextTruncateProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, TextTruncateProps>((props, ref) => (
	<TextTruncateClass {...props} containerRef={ref} />
));

TextTruncate.displayName = 'TextTruncate';

export default TextTruncate;
