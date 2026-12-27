/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Implements the [Files design pattern](https://lightningdesignsystem.com/components/files/) in React.
// Based on SLDS v2.4.0
import React, { useState } from 'react';
import classNames from 'classnames';

import { FILES_MORE } from '../../utilities/constants';
import generateId from '../../utilities/generate-id';
import type { ClassNameValue } from '../../types/common';

const displayName = FILES_MORE;

export interface MoreFilesAssistiveText {
	/** Text after the number of more files. Defaults to `'more files'`. */
	count?: string;
	/** Alt text of the thumbnail `image`. Defaults to `'Show more files'`. */
	image?: string;
	/** Visually hidden text before the preview link. Defaults to `'Preview:'`. */
	link?: string;
}

export interface MoreFilesProps {
	/**
	 * **Assistive text for accessibility**
	 *  * count - description for the more files count
	 *  * image - description for the image
	 *  * link - description for the more files link
	 */
	assistiveText?: MoreFilesAssistiveText;
	/**
	 * CSS class names to be added to the container element. `array`, `object`, or `string` are accepted.
	 */
	className?: ClassNameValue;
	/**
	 * Controls the number of additional files that is displayed
	 */
	count?: string;
	/**
	 * Controls different cropping aspect ratios for the component
	 */
	crop?: '16-by-9' | '4-by-3' | '1-by-1';
	/**
	 * Href attribute for image
	 */
	href?: string;
	/**
	 * HTML id for component.
	 */
	id?: string;
	/**
	 * Link to thumbnail image
	 */
	image?: string;
}

const defaultProps: Pick<MoreFilesProps, 'assistiveText'> = {
	assistiveText: {
		count: 'more files',
		image: 'Show more files',
		link: 'Preview:',
	},
};

/**
 * MoreFiles is a component that represents a number of file contents uploaded as an attachment.
 */
function MoreFiles({
	assistiveText: assistiveTextProp,
	className,
	count,
	crop = '16-by-9',
	href = '#',
	id,
	image,
}: MoreFilesProps): React.ReactElement {
	const [generatedId] = useState(generateId);
	const assistiveText = {
		...defaultProps.assistiveText,
		...assistiveTextProp,
	};

	return (
		<div
			className={classNames(`slds-file slds-file_card`, className as string)}
			id={id || generatedId}
		>
			<figure>
				<a
					href={href}
					className={classNames(
						'slds-file__crop',
						crop ? `slds-file__crop_${crop}` : null
					)}
					onClick={(event) => href === '#' && event.preventDefault()}
				>
					<div className="slds-file_overlay" />
					<span className="slds-assistive-text">{assistiveText.link}</span>
					<img src={image} alt={assistiveText.image} />
				</a>
				<figcaption className="slds-file__title slds-file__title_overlay slds-align_absolute-center slds-text-heading_large">
					<div className="slds-media slds-media_small slds-media_center">
						<div className="slds-media__figure slds-line-height_reset" />
						<div className="slds-media__body">
							<span className="slds-file__text slds-truncate" title={count}>
								<span>{count}</span>
								<span className="slds-assistive-text">
									{assistiveText.count}
								</span>
							</span>
						</div>
					</div>
				</figcaption>
			</figure>
		</div>
	);
}

MoreFiles.displayName = displayName;

export default MoreFiles;
