/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */

// # List Item Component

// ## Dependencies

// ### React
import React from 'react';

// ### classNames
import classNames from 'classnames';

// ### Icon
import Icon from '../../../icon';

// ## Children
import ListItemLabelRenderer from './item-label';
import type {
	ListItemLabelProps,
	ListItemProps,
	MenuListIconConfig,
} from '../../../menu-dropdown/types';

// ### Event Helpers
import EventUtil from '../../../../utilities/event';

// ## Constants
import { LIST_ITEM } from '../../../../utilities/constants';
import cloneWithDefaults from '../../../../utilities/clone-with-defaults';
import { getElementProp, isRecord } from '../../../../utilities/element-prop';

// The menu item. `ListItem` wraps it, so the class stays private.
class ListItemClass extends React.Component<
	ListItemProps,
	{ isTooltipOpen: boolean }
> {
	state = { isTooltipOpen: false };

	static displayName = LIST_ITEM;

	static defaultProps: Partial<ListItemProps> = {
		data: {},
		href: '#',
		inverted: false,
		isSelected: false,
		label: '',
		labelRenderer: ListItemLabelRenderer,
		value: null,
	};

	getLabel = () => {
		const labelProps: ListItemLabelProps = {
			checkmark: this.props.checkmark,
			data: this.props.data,
			icon: this.getIcon('left'),
			index: this.props.index,
			inverted: this.props.inverted,
			isSelected: this.props.isSelected,
			label: this.props.label,
			value: this.props.value,
		};
		if (this.props.renderLabel) {
			return this.props.renderLabel(labelProps);
		}
		const Label = this.props.labelRenderer ?? ListItemLabelRenderer;
		return <Label {...labelProps} />;
	};

	getIcon = (position: 'left' | 'right') => {
		const classnames = ['slds-icon-text-default'];
		let iconProps: MenuListIconConfig | undefined =
			position === 'left' ? this.props.leftIcon : this.props.rightIcon;

		if (position === 'left') {
			if (this.props.isCheckmarkVariant) {
				classnames.push('slds-icon_selected');
				iconProps = {
					category: 'utility',
					name: 'check',
				};
			}

			classnames.push('slds-m-right_x-small');
		} else {
			classnames.push('slds-m-left_small');
		}

		if (iconProps) {
			// `position` is not part of Icon's public props but is preserved for
			// backwards-compatible runtime behavior. A spread object can have
			// props that Icon does not declare.
			const iconElementProps = {
				className: classNames(classnames),
				position,
				size: 'x-small' as const,
				...iconProps,
			};
			return <Icon {...iconElementProps} />;
		}

		return null;
	};

	handleClick = (event: React.MouseEvent) => {
		if (
			this.props.type !== 'link' ||
			this.props.href === 'javascript:void(0);' || // eslint-disable-line no-script-url
			this.props.href === '#'
		) {
			EventUtil.trapImmediate(event);
		}

		if (this.props.onSelect && !this.props.disabled) {
			this.props.onSelect(this.props.index, event);
		}
	};

	handleMouseDown = (event: React.MouseEvent) => {
		EventUtil.trapImmediate(event);
	};

	anchor: HTMLAnchorElement | null = null;

	saveAnchor = (node: HTMLAnchorElement | null) => {
		this.anchor = node;
	};

	handleTooltipOpen = () => {
		this.setState({ isTooltipOpen: true });
	};

	handleTooltipClose = () => {
		this.setState({ isTooltipOpen: false });
	};

	// The tooltip renders next to the link, not around it, so the link stays the
	// `li`'s direct child and SLDS's `.slds-dropdown__item > a` rules style it.
	// The item opens it on hover and focus and points it at the link.
	getTooltip = () => {
		if (!this.props.tooltipContent || !this.props.tooltipTemplate) {
			return null;
		}
		const template = this.props.tooltipTemplate;
		const id = `${this.props.id}-tooltip`;
		const templateIsOpen = getElementProp(template, 'isOpen');
		const isOpen =
			typeof templateIsOpen === 'boolean'
				? templateIsOpen
				: this.state.isTooltipOpen;
		const onRequestClose = getElementProp(template, 'onRequestClose');
		const templateTriggerStyle = getElementProp(template, 'triggerStyle');
		const element = cloneWithDefaults(
			template,
			{},
			{
				content: this.props.tooltipContent,
				id,
				isOpen,
				onRequestClose: (...args: unknown[]) => {
					this.handleTooltipClose();
					if (typeof onRequestClose === 'function') {
						onRequestClose(...args);
					}
				},
				onRequestTargetElement: () => this.anchor,
				trigger: () => null,
				// Out of flow, so the empty trigger wrapper adds no line below the link.
				// The tooltip renders inside the wrapper and sizes against it, so give
				// the wrapper the menu's width; at 0 width the text wraps at every word.
				// (`width`, not `left`/`right`: the tooltip sets `right: inherit`.)
				triggerStyle: {
					position: 'absolute',
					width: '100%',
					...(isRecord(templateTriggerStyle) ? templateTriggerStyle : {}),
				},
			}
		);
		return { describedBy: isOpen ? id : undefined, element };
	};

	render() {
		switch (this.props.type) {
			case 'header': {
				return (
					<li
						ref={this.props.nodeRef}
						className={classNames(
							'slds-dropdown__header',
							{
								'slds-has-divider_top-space': this.props.divider === 'top',
								'slds-has-divider_bottom-space':
									this.props.divider === 'bottom',
							},
							this.props.className
						)}
						onMouseDown={this.handleMouseDown}
						role="separator"
					>
						<span>{this.props.label}</span>
					</li>
				);
			}
			case 'divider': {
				return (
					<li
						ref={this.props.nodeRef}
						className={classNames('slds-has-divider', this.props.className)}
						onMouseDown={this.handleMouseDown}
						role="separator"
					/>
				);
			}
			case 'link':
			case 'item':
			default: {
				const tooltip = this.getTooltip();

				/* eslint-disable jsx-a11y/role-supports-aria-props */
				const itemContents = (
					<a
						aria-checked={
							this.props.checkmark && this.props.isSelected ? true : undefined
						}
						aria-describedby={tooltip?.describedBy}
						aria-disabled={this.props['aria-disabled']}
						href={this.props.href}
						data-index={this.props.index}
						onBlur={tooltip ? this.handleTooltipClose : undefined}
						onClick={this.handleClick}
						onFocus={tooltip ? this.handleTooltipOpen : undefined}
						onMouseEnter={tooltip ? this.handleTooltipOpen : undefined}
						onMouseLeave={tooltip ? this.handleTooltipClose : undefined}
						ref={this.saveAnchor}
						role={this.props.checkmark ? 'menuitemcheckbox' : 'menuitem'}
						tabIndex={-1}
					>
						{this.props.groupedBy && (
							<span className="slds-assistive-text">{`-${this.props.groupedBy}`}</span>
						)}
						{this.getLabel()}
						{this.getIcon('right')}
					</a>
				);

				return (
					/* eslint-disable jsx-a11y/role-supports-aria-props */
					// disabled eslint, but using aria-selected on presentation role seems suspicious...
					<li
						ref={this.props.nodeRef}
						aria-selected={
							this.props.checkmark === null ? this.props.isSelected : undefined
						}
						className={classNames(
							'slds-dropdown__item',
							{
								'slds-is-selected': this.props.isSelected,
							},
							this.props.className
						)}
						id={this.props.id}
						onMouseDown={this.handleMouseDown}
						role="presentation"
					>
						{itemContents}
						{tooltip?.element}
					</li>
				);
			}
		}
	}
}

/**
 * A menu item. `MenuDropdown` renders one for each option.
 */
// Every prop is optional, as the class's `Partial<ListItemProps>` defaults made it in JSX.
const ListItem: ((props: Partial<ListItemProps>) => React.JSX.Element) & {
	displayName?: string;
} = ({
	// React 19 passes a consumer `ref` in `props`. Leave it out, so that a `ref`
	// doesn't get the class instance.
	ref: _ref,
	...props
}: Partial<ListItemProps> & { ref?: unknown }) => <ListItemClass {...props} />;
ListItem.displayName = LIST_ITEM;

export default ListItem;
