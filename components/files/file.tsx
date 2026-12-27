/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Implements the [Files design pattern](https://lightningdesignsystem.com/components/files/) in React.
// Based on SLDS v2.4.0
import React, { useState, type ReactElement, type ReactNode } from 'react';
import classNames from 'classnames';

import { FILES_FILE } from '../../utilities/constants';
import generateId from '../../utilities/generate-id';

import type { IconProps } from '../icon';
import type { MenuDropdownProps } from '../menu-dropdown';
import FileFigure from './private/file-figure';
import FileActions from './private/file-actions';
import type { ClassNameValue } from '../../types/common';

const displayName = FILES_FILE;

export interface FileAssistiveText {
	/** Label of the download button. Defaults to `'download'`. */
	download?: string;
	/** Alt text of the thumbnail `image`. Defaults to `labels.title`. */
	image?: string;
	/** Visually hidden text before the preview link. Defaults to `'Preview:'`. */
	link?: string;
	/** Label of the loading spinner. Defaults to `'loading'`. */
	loading?: string;
	/** Label of the more actions button. Defaults to `'more actions'`. */
	moreActions?: string;
}

export interface FileProps {
	/**
	 * **Assistive text for accessibility**
	 *  * download - description for the download button if present
	 *  * image - description for the file image
	 *  * link - description for the file link
	 *  * loading - description for the loading spinner if present
	 *  * moreActions - description for the more actions dropdown if present
	 */
	assistiveText?: FileAssistiveText;
	/**
	 * CSS class names to be added to the container element. `array`, `object`, or `string` are accepted.
	 */
	className?: ClassNameValue;
	/**
	 * Controls different cropping aspect ratios for the component. Inside `Files`, defaults to its `crop`; otherwise `16-by-9`.
	 */
	crop?: '16-by-9' | '4-by-3' | '1-by-1';
	/**
	 * `Icon` shown in the top left corner of the file. Its `containerClassName` is added to the file's own classes.
	 */
	externalIcon?: ReactElement<IconProps>;
	/**
	 *  Controls whether the file's title should be visible
	 */
	hasNoVisibleTitle?: boolean;
	/**
	 * Href attribute for image. Defaults to `#`, which does not navigate, so `onClickImage`
	 * can handle the click without a URL.
	 */
	href?: string;
	/**
	 * `Icon` associated with the file. The file renders it in the preview and the title, and sets its `size` in each.
	 */
	icon?: ReactElement<IconProps>;
	/**
	 * HTML id for component.
	 */
	id?: string;
	/**
	 * Link to thumbnail image
	 */
	image?: string;
	/**
	 * Controls whether file preview is loading
	 */
	isLoading?: boolean;
	/**
	 * Labels for the File Component
	 * * title - title for the file, shown under the preview and used as its name.
	 */
	labels: {
		/** Title for the file, shown under the preview and used as its name. */
		title: string;
	};
	/**
	 * `MenuDropdown` for the more actions button; doesn't show more actions button if empty.
	 * The file styles it as an icon button; props you set on it win.
	 */
	moreActionsDropdown?: ReactElement<Partial<MenuDropdownProps>>;
	/**
	 * Action to be done on clicking download button; doesn't show download button if empty
	 */
	onClickDownload?: (event: React.MouseEvent) => void;
	/**
	 * Function that is called when image is clicked; can be used instead of href for more advanced event handling
	 */
	onClickImage?: (event: React.MouseEvent) => void;
}

const defaultProps: Pick<
	FileProps,
	'assistiveText' | 'hasNoVisibleTitle' | 'href' | 'isLoading'
> = {
	assistiveText: {
		download: 'download',
		link: 'Preview:',
		loading: 'loading',
		moreActions: 'more actions',
	},
	href: '#',
	isLoading: false,
	hasNoVisibleTitle: false,
};

function FileComponent({
	assistiveText: assistiveTextProp,
	className,
	crop,
	externalIcon,
	hasNoVisibleTitle = defaultProps.hasNoVisibleTitle,
	href = defaultProps.href,
	icon,
	id,
	image,
	isLoading = defaultProps.isLoading,
	labels,
	moreActionsDropdown,
	onClickDownload,
	onClickImage,
}: FileProps): React.ReactElement {
	const [generatedId] = useState(generateId);

	const handleOnClickImage = (event: React.MouseEvent) => {
		if (href === '#') {
			event.preventDefault();
		}

		if (onClickImage) {
			onClickImage(event);
		}
	};

	const assistiveText = {
		...defaultProps.assistiveText,
		...assistiveTextProp,
	};

	return (
		<div
			id={id || generatedId}
			className={classNames(
				'slds-file',
				'slds-file_card',
				!hasNoVisibleTitle ? 'slds-has-title' : null,
				className as string
			)}
		>
			<figure>
				<a
					href={href}
					className={classNames(
						'slds-file__crop',
						`slds-file__crop_${crop ?? '16-by-9'}`
					)}
					onClick={handleOnClickImage}
				>
					<FileFigure
						assistiveText={assistiveText}
						labels={{
							title: labels.title,
						}}
						isLoading={isLoading}
						image={image}
						icon={icon}
					/>
				</a>
				{!hasNoVisibleTitle ? (
					<figcaption className="slds-file__title slds-file__title_card">
						<div className="slds-media__figure slds-line-height_reset">
							{icon
								? React.cloneElement(icon, {
										size: 'x-small',
									})
								: null}
						</div>
						<div className="slds-media__body">
							<span
								className="slds-file__text slds-truncate"
								title={labels.title}
							>
								{labels.title}
							</span>
						</div>
					</figcaption>
				) : null}
			</figure>
			{externalIcon ? (
				<div className="slds-file__external-icon">
					{React.cloneElement(externalIcon, {
						containerClassName: classNames(
							'slds-file__icon slds-icon_container',
							externalIcon.props.containerClassName
						),
					})}
				</div>
			) : null}
			<FileActions
				assistiveText={assistiveText}
				hasNoVisibleTitle={hasNoVisibleTitle}
				onClickDownload={onClickDownload}
				moreActionsDropdown={moreActionsDropdown}
			/>
		</div>
	);
}

/**
 * File is a component that represents content uploaded as an attachment.
 */
const File: {
	(props: FileProps): React.ReactElement;
	displayName: string;
	/**
	 * @deprecated The more-actions button now uses SLDS's `slds-button_last`,
	 * so this returns `null` and `File` no longer calls it. It will be removed
	 * in 11.0.0.
	 */
	injectMoreActionsStyles: () => ReactNode;
} = Object.assign(FileComponent, {
	displayName,
	injectMoreActionsStyles: (): ReactNode => null,
});

export default File;
