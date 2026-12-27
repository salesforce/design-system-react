/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { type ReactNode, type CSSProperties } from 'react';
import classnames from 'classnames';
import Header from './private/header';
import Body from './private/body';
import Footer from './private/footer';
import Empty from './empty';
import { CARD } from '../../utilities/constants';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getAriaProps from '../../utilities/get-aria-props';
import getDataProps from '../../utilities/get-data-props';

/**
 * ID suffixes for card sub-elements
 */
export const idSuffixes = {
	body: '__body',
	headerActions: '__header-actions',
	heading: '__heading',
	filter: '__filter-input',
};

/**
 * Props for the Card component
 */
export interface CardProps {
	/** CSS classes for the card body */
	bodyClassName?: string | string[] | Record<string, boolean>;
	/** Main content of the card */
	children?: ReactNode;
	/** CSS classes for the card */
	className?: string | string[] | Record<string, boolean>;
	/** Custom empty state content. For the default empty state, use `isEmpty`. */
	empty?: Exclude<ReactNode, true>;
	/** Filter input in the header */
	filter?: ReactNode;
	/** Footer content (often pagination) */
	footer?: ReactNode;
	/** Show the default empty state (heading from `heading`). `empty` takes precedence. */
	isEmpty?: boolean;
	/** Hide the header completely */
	hasNoHeader?: boolean;
	/**
	 * Custom header (overrides default media object), such as a `MediaObject` element. The card
	 * merges `figure` (the `icon`), `body` (the `heading`), `verticalCenter` and `canTruncate`
	 * into it; props set on the element win.
	 */
	header?: ReactNode;
	/** Actions in the header */
	headerActions?: ReactNode;
	/** Heading text or node */
	heading?: ReactNode;
	/** Icon in the header */
	icon?: ReactNode;
	/** Unique identifier */
	id?: string;
	/** Custom styles */
	style?: CSSProperties;
	/** Allow aria-* props */
	[key: `aria-${string}`]: string | boolean | undefined;
	/** Allow data-* props */
	[key: `data-${string}`]: string | number | boolean | undefined;
}

/**
 * Cards are used to apply a container around a related grouping of information.
 * It has a header, a body, and an optional footer.
 */
const Card = ({
	bodyClassName,
	children,
	className,
	empty,
	filter,
	footer,
	hasNoHeader,
	header,
	headerActions,
	heading = 'Related Items',
	icon,
	id,
	isEmpty = false,
	style,
	...rest
}: CardProps): React.ReactElement => {
	const ariaProps = getAriaProps(rest);
	const dataProps = getDataProps(rest);

	const bodyId = id ? id + idSuffixes.body : undefined;
	const filterId = id ? id + idSuffixes.filter : undefined;
	const headingId = id ? id + idSuffixes.heading : undefined;
	const headerActionsId = id ? id + idSuffixes.headerActions : undefined;

	// 11.0.0 removed `empty={true}`; it is ignored. `empty` is typed without `true`.
	const emptyValue: unknown = empty;
	sunsetProperty(
		'Card',
		emptyValue === true,
		'empty={true}',
		'Use `isEmpty` for the default empty state.'
	);
	let resolvedEmpty: ReactNode = emptyValue === true ? undefined : empty;
	if (isEmpty && !resolvedEmpty) {
		// Can be overridden by passing in a node to the empty prop
		resolvedEmpty = <Empty id={id} heading={heading} />;
	}

	return (
		<article
			id={id}
			className={classnames('slds-card', className as string)}
			style={style}
			{...ariaProps}
			{...dataProps}
		>
			{!hasNoHeader && (
				<Header
					header={header}
					headingId={headingId}
					icon={icon}
					filter={filter}
					filterId={filterId}
					heading={heading}
					headerActions={headerActions}
					headerActionsId={headerActionsId}
				/>
			)}
			{!resolvedEmpty ? (
				<Body id={bodyId} className={bodyClassName}>
					{children}
				</Body>
			) : (
				<Body id={bodyId} className={bodyClassName}>
					{resolvedEmpty}
				</Body>
			)}
			{footer && <Footer>{footer}</Footer>}
		</article>
	);
};

Card.displayName = CARD;

export default Card;
