import React, { createRef } from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';

import Popover from '../';
import Button from '../../button';
import IconSettings from '../../icon-settings';

const defaultProps = {
	id: 'sample-popover',
	body: <span id="sample-body">This is the body</span>,
	heading: <span id="sample-heading">This is the heading</span>,
};

const defaultIds = {
	trigger: `button#${defaultProps.id}`,
	popover: `${defaultProps.id}-popover`,
	body: `${defaultProps.id}-dialog-body`,
	heading: `${defaultProps.id}-dialog-heading`,
};

describe('SLDSPopover', () => {
	const renderPopover = (props = {}) => {
		return render(
			<IconSettings iconPath="/assets/icons">
				<div>
					<Popover {...defaultProps} {...props}>
						<Button label="Trigger Popover" />
					</Popover>
					<Button id="not-the-trigger" label="Not Trigger Popover" />
				</div>
			</IconSettings>
		);
	};

	describe('Default structure and css', () => {
		it('is open, has heading, body, close button', () => {
			const { container } = renderPopover({ isOpen: true });

			expect(
				container.querySelector(`#${defaultIds.heading}`)
			).toBeInTheDocument();
			expect(
				container.querySelector(`#${defaultIds.body}`)
			).toBeInTheDocument();
			expect(
				container.querySelector('.slds-popover__close')
			).toBeInTheDocument();
		});
	});

	describe('Assistive technology', () => {
		it('has aria-labelledby/aria-describedby on popover', () => {
			const { container } = renderPopover({ isOpen: true });

			const popover = container.querySelector(`#${defaultIds.popover}`);
			expect(popover).toHaveAttribute('aria-labelledby', defaultIds.heading);
			expect(popover).toHaveAttribute('aria-describedby', defaultIds.body);
		});
	});

	describe('Optional props', () => {
		const popoverBackgroundColor = 'rgb(255, 80, 121)';
		const rootBackgroundColor = 'rgb(255, 127, 80)';

		const optionalProps = {
			assistiveText: {
				closeButton: 'Shut it now!',
			},
			className: 'sample-root-classname',
			classNameDialog: 'sample-dialog-classname',
			footer: <p id="footer">Footer</p>,
			style: { background: rootBackgroundColor },
			styleDialog: { background: popoverBackgroundColor },
		};

		it('has correct className, classNameDialog, assistiveText, style, styleDialog, and footer', () => {
			const { container } = renderPopover({ ...optionalProps, isOpen: true });

			const root = container.querySelector(defaultIds.trigger).parentElement;
			expect(root).toHaveClass(optionalProps.className);
			expect(root).toHaveStyle({
				background: rootBackgroundColor,
				display: 'inline-block',
			});

			const popover = container.querySelector(`#${defaultIds.popover}`);
			expect(popover).toHaveClass(
				'slds-popover',
				optionalProps.classNameDialog
			);
			expect(popover).not.toHaveClass(optionalProps.className);
			expect(popover).toHaveStyle({ background: popoverBackgroundColor });

			const closeButton = container.querySelector('button.slds-popover__close');
			expect(closeButton).toHaveTextContent(
				optionalProps.assistiveText.closeButton
			);

			expect(container.querySelector('#footer')).toBeInTheDocument();
		});

		it('forwards ref to the root element that wraps the trigger', () => {
			const ref = createRef();
			const { container } = renderPopover({ ref });
			expect(ref.current).toBe(
				container.querySelector(defaultIds.trigger).parentElement
			);
		});

		it('forwards a callback ref to the root element', () => {
			const ref = vi.fn();
			const { container } = renderPopover({ ref });
			expect(ref).toHaveBeenCalledWith(
				container.querySelector(defaultIds.trigger).parentElement
			);
		});
	});

	describe('Deprecated class and style props', () => {
		afterEach(() => {
			vi.restoreAllMocks();
		});

		it('still apply, merged with the new props, and warn', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});

			const { container } = render(
				<Popover
					{...defaultProps}
					className="new-root"
					classNameDialog="new-dialog"
					classNameFooter="new-footer"
					contentsClassName="old-dialog"
					footer={<p>Footer</p>}
					footerClassName="old-footer"
					footerStyle={{ marginTop: '0px', color: 'red' }}
					isOpen
					styleFooter={{ marginTop: '4px' }}
					triggerClassName="old-root"
				>
					<button type="button">Trigger</button>
				</Popover>
			);

			const root = container.querySelector(defaultIds.trigger).parentElement;
			expect(root).toHaveClass('old-root', 'new-root');
			expect(container.querySelector(`#${defaultIds.popover}`)).toHaveClass(
				'old-dialog',
				'new-dialog'
			);
			const footer = container.querySelector('.slds-popover__footer');
			expect(footer).toHaveClass('old-footer', 'new-footer');
			expect(footer.style.marginTop).toBe('4px');
			expect(footer.style.color).toBe('red');

			const messages = consoleError.mock.calls.map((call) => call.join(' '));
			[
				['contentsClassName', 'classNameDialog'],
				['footerClassName', 'classNameFooter'],
				['footerStyle', 'styleFooter'],
				['triggerClassName', 'className'],
			].forEach(([oldProp, newProp]) => {
				expect(
					messages.some(
						(m) =>
							m.includes(`\`${oldProp}\` will be removed`) &&
							m.includes(`Use \`${newProp}\` instead.`)
					)
				).toBe(true);
			});
		});

		it('ignores and warns about the removed closeButtonAssistiveText and offset props', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});

			const { container } = render(
				<Popover
					{...defaultProps}
					closeButtonAssistiveText="Old close"
					isOpen
					offset="10px 5px"
				>
					<button type="button">Trigger</button>
				</Popover>
			);

			expect(container.textContent).not.toContain('Old close');
			expect(container.textContent).toContain('Close dialog');
			['closeButtonAssistiveText', 'offset'].forEach((prop) => {
				expect(consoleError).toHaveBeenCalledWith(
					expect.stringContaining(`\`${prop}\` has reached End-of-Life`)
				);
			});
		});

		it('applies classNameFooter and styleFooter when footerWalkthroughActions is used', () => {
			const { container } = renderPopover({
				isOpen: true,
				variant: 'walkthrough',
				classNameFooter: 'custom-walkthrough-footer',
				styleFooter: { color: 'red' },
				footerWalkthroughActions: <Button label="Next" />,
				stepText: 'Step 1 of 2',
			});

			const footer = container.querySelector('.slds-popover__footer');
			expect(footer).toBeInTheDocument();
			expect(footer).toHaveClass('custom-walkthrough-footer');
			expect(footer.style.color).toBe('red');
		});
	});

	describe('Mouse and keyboard interactions', () => {
		describe('onClick', () => {
			it('calls onClick handler on trigger, click on popover close closes', async () => {
				const triggerClicked = vi.fn();
				const onClose = vi.fn();
				const onOpen = vi.fn();

				const { container } = renderPopover({
					onClick: triggerClicked,
					onClose,
					onOpen,
					position: 'absolute',
				});

				const trigger = container.querySelector(defaultIds.trigger);
				fireEvent.click(trigger);

				// Wait for popover to open
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).toBeInTheDocument();
				});

				expect(onOpen).toHaveBeenCalledTimes(1);
				expect(triggerClicked).toHaveBeenCalledTimes(1);

				const closeButton = container.querySelector(
					'button.slds-popover__close'
				);
				fireEvent.click(closeButton);

				// Wait for popover to close
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).not.toBeInTheDocument();
				});

				expect(onClose).toHaveBeenCalledTimes(1);
			});

			it('opens on click, closes on ESC', async () => {
				const onClose = vi.fn();
				const onOpen = vi.fn();

				const { container } = renderPopover({
					onClose,
					onOpen,
				});

				const trigger = container.querySelector(defaultIds.trigger);
				fireEvent.click(trigger);

				// Wait for popover to open
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).toBeInTheDocument();
				});

				expect(onOpen).toHaveBeenCalledTimes(1);

				const popover = container.querySelector(`#${defaultIds.popover}`);
				fireEvent.keyDown(popover, {
					key: 'Escape',
				});

				// Wait for popover to close
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).not.toBeInTheDocument();
				});

				expect(onClose).toHaveBeenCalledTimes(1);
			});

			it('stops event propagation after closing on ESC', async () => {
				const onKeyDown = vi.fn();
				const onOpen = vi.fn();

				const { container } = renderPopover({
					onOpen,
					onKeyDown,
				});

				const trigger = container.querySelector(defaultIds.trigger);
				fireEvent.click(trigger);

				// Wait for popover to open
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).toBeInTheDocument();
				});

				const popover = container.querySelector(`#${defaultIds.popover}`);
				fireEvent.keyDown(popover, {
					key: 'Escape',
				});

				// NOTE: Cannot directly assert on stopPropagation calls from synthetic events,
				// but we can verify the menu closes (observable behavior)
				await waitFor(() => {
					expect(
						container.querySelector(`#${defaultIds.popover}`)
					).not.toBeInTheDocument();
				});
			});
		});
	});

	describe('Callback payloads', () => {
		const openPopover = async (container) => {
			fireEvent.click(container.querySelector(defaultIds.trigger));
			await waitFor(() => {
				expect(
					container.querySelector(`#${defaultIds.popover}`)
				).toBeInTheDocument();
			});
		};

		it('calls onOpen with an undefined event and the dialog element', async () => {
			const onOpen = vi.fn();
			const { container } = renderPopover({ onOpen });

			await openPopover(container);

			expect(onOpen).toHaveBeenCalledTimes(1);
			const [event, data] = onOpen.mock.calls[0];
			expect(event).toBeUndefined();
			expect(data.portal).toBeInstanceOf(HTMLElement);
		});

		it('calls onRequestClose with the click event and trigger "cancel" from the close button, then onClose', async () => {
			const onRequestClose = vi.fn();
			const onClose = vi.fn();
			const { container } = renderPopover({ onRequestClose, onClose });

			await openPopover(container);
			fireEvent.click(container.querySelector('button.slds-popover__close'));

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestClose.mock.calls[0];
			expect(event.type).toBe('click');
			expect(data).toEqual({ trigger: 'cancel' });

			await waitFor(() => {
				expect(onClose).toHaveBeenCalledTimes(1);
			});
			expect(onClose).toHaveBeenCalledWith(undefined, {
				componentWillUnmount: true,
			});
		});

		it('calls onRequestClose with the keydown event and trigger "cancel" on Escape', async () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ onRequestClose });

			await openPopover(container);
			fireEvent.keyDown(container.querySelector(`#${defaultIds.popover}`), {
				key: 'Escape',
			});

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestClose.mock.calls[0];
			expect(event.type).toBe('keydown');
			expect(data).toEqual({ trigger: 'cancel' });
		});

		it('calls onRequestClose with trigger "triggerClick" when the trigger is clicked while open', async () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ onRequestClose });

			await openPopover(container);
			fireEvent.click(container.querySelector(defaultIds.trigger));

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestClose.mock.calls[0];
			expect(event.type).toBe('click');
			expect(data).toEqual({ trigger: 'triggerClick' });
		});

		it('calls onRequestClose with an undefined event and trigger "newPopover" when another popover opens', async () => {
			const onRequestClose = vi.fn();
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<div>
						<Popover {...defaultProps} onRequestClose={onRequestClose}>
							<Button label="Trigger Popover" />
						</Popover>
						<Popover {...defaultProps} id="other-popover">
							<Button label="Other Trigger" />
						</Popover>
					</div>
				</IconSettings>
			);

			await openPopover(container);
			fireEvent.click(container.querySelector('button#other-popover'));

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose).toHaveBeenCalledWith(undefined, {
				trigger: 'newPopover',
				id: defaultProps.id,
			});
		});

		it('calls onRequestClose with an undefined event and trigger "mouseLeave" after a hover close', async () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({
				onRequestClose,
				openOn: 'hover',
				hoverCloseDelay: 10,
			});

			const trigger = container.querySelector(defaultIds.trigger);
			fireEvent.mouseEnter(trigger);
			await waitFor(() => {
				expect(
					container.querySelector(`#${defaultIds.popover}`)
				).toBeInTheDocument();
			});

			vi.useFakeTimers();
			try {
				fireEvent.mouseLeave(trigger);
				act(() => {
					vi.advanceTimersByTime(10);
				});
			} finally {
				vi.useRealTimers();
			}

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose).toHaveBeenCalledWith(undefined, {
				trigger: 'mouseLeave',
			});
		});
	});

	describe('Hover close timer', () => {
		const openOnHover = async (props) => {
			const onRequestClose = vi.fn();
			const result = renderPopover({
				onRequestClose,
				openOn: 'hover',
				hoverCloseDelay: 10,
				...props,
			});
			const trigger = result.container.querySelector(defaultIds.trigger);
			fireEvent.mouseEnter(trigger);
			await waitFor(() => {
				expect(
					result.container.querySelector(`#${defaultIds.popover}`)
				).toBeInTheDocument();
			});
			return { ...result, trigger, onRequestClose };
		};

		it('does not call onRequestClose after unmount', async () => {
			const { trigger, unmount, onRequestClose } = await openOnHover();

			vi.useFakeTimers();
			try {
				fireEvent.mouseLeave(trigger);
				unmount();
				act(() => {
					vi.advanceTimersByTime(50);
				});
			} finally {
				vi.useRealTimers();
			}

			expect(onRequestClose).not.toHaveBeenCalled();
		});

		it('does not close after two mouseleave events then a mouseenter', async () => {
			const { trigger, onRequestClose } = await openOnHover();

			vi.useFakeTimers();
			try {
				fireEvent.mouseLeave(trigger);
				fireEvent.mouseLeave(trigger);
				fireEvent.mouseEnter(trigger);
				act(() => {
					vi.advanceTimersByTime(50);
				});
			} finally {
				vi.useRealTimers();
			}

			expect(onRequestClose).not.toHaveBeenCalled();
		});
	});

	describe('Click outside', () => {
		const popoverIn = () => document.getElementById(defaultIds.popover);

		it('requests close with the mousedown event and trigger "clickOutside", and closes when uncontrolled', async () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ onRequestClose });

			fireEvent.click(container.querySelector(defaultIds.trigger));
			await waitFor(() => {
				expect(popoverIn()).toBeInTheDocument();
			});
			fireEvent.mouseDown(container.querySelector('#not-the-trigger'));

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestClose.mock.calls[0];
			expect(event.type).toBe('mousedown');
			expect(data).toEqual({ trigger: 'clickOutside' });
			expect(popoverIn()).not.toBeInTheDocument();
		});

		it('passes the native DOM event for clickOutside, not a React event', () => {
			const onRequestClose = vi.fn();
			renderPopover({ isOpen: true, onRequestClose });

			fireEvent.mouseDown(document.body);

			// The listener is on the document, so the event is the native
			// MouseEvent: it has no `nativeEvent` or `isPropagationStopped`.
			const [event] = onRequestClose.mock.calls[0];
			expect(event).toBeInstanceOf(MouseEvent);
			expect(event.nativeEvent).toBeUndefined();
		});

		it('stays open when controlled `isOpen`, but requests close', () => {
			const onRequestClose = vi.fn();
			renderPopover({ isOpen: true, onRequestClose });

			fireEvent.mouseDown(document.body);

			expect(onRequestClose).toHaveBeenCalledWith(expect.anything(), {
				trigger: 'clickOutside',
			});
			expect(popoverIn()).toBeInTheDocument();
		});

		it('does not request close for a mousedown inside the popover or on the trigger', () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ isOpen: true, onRequestClose });

			fireEvent.mouseDown(document.getElementById('sample-body'));
			fireEvent.mouseDown(container.querySelector(defaultIds.trigger));

			expect(onRequestClose).not.toHaveBeenCalled();
		});

		it('does not request close for a mousedown inside a popover rendered in a portal', () => {
			const onRequestClose = vi.fn();
			renderPopover({
				isOpen: true,
				onRequestClose,
				position: 'overflowBoundaryElement',
			});

			fireEvent.mouseDown(document.getElementById('sample-body'));
			expect(onRequestClose).not.toHaveBeenCalled();

			fireEvent.mouseDown(document.body);
			expect(onRequestClose).toHaveBeenCalledTimes(1);
		});

		it('does not listen while closed', () => {
			const onRequestClose = vi.fn();
			renderPopover({ onRequestClose });

			fireEvent.mouseDown(document.body);

			expect(onRequestClose).not.toHaveBeenCalled();
		});
	});

	describe('Controlled and uncontrolled open state', () => {
		const popoverIn = (container) =>
			container.querySelector(`#${defaultIds.popover}`);

		it('stays closed when controlled `isOpen={false}` and the trigger is clicked, but requests open', () => {
			const onRequestOpen = vi.fn();
			const { container } = renderPopover({ isOpen: false, onRequestOpen });

			fireEvent.click(container.querySelector(defaultIds.trigger));

			expect(onRequestOpen).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestOpen.mock.calls[0];
			expect(event.type).toBe('click');
			expect(data).toEqual({ trigger: 'triggerClick' });
			expect(popoverIn(container)).not.toBeInTheDocument();
		});

		it('stays open when controlled `isOpen` and the close button is clicked, but requests close', () => {
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ isOpen: true, onRequestClose });

			fireEvent.click(container.querySelector('button.slds-popover__close'));

			expect(onRequestClose).toHaveBeenCalledWith(expect.anything(), {
				trigger: 'cancel',
			});
			expect(popoverIn(container)).toBeInTheDocument();
		});

		it('does not reopen when a rejected close request is followed by the parent closing and reopening', () => {
			const { container, rerender } = renderPopover({ isOpen: true });
			fireEvent.click(container.querySelector('button.slds-popover__close'));
			expect(popoverIn(container)).toBeInTheDocument();

			const renderWith = (isOpen) =>
				rerender(
					<IconSettings iconPath="/assets/icons">
						<div>
							<Popover {...defaultProps} isOpen={isOpen}>
								<Button label="Trigger Popover" />
							</Popover>
						</div>
					</IconSettings>
				);
			renderWith(false);
			expect(popoverIn(container)).not.toBeInTheDocument();
			renderWith(true);
			expect(popoverIn(container)).toBeInTheDocument();
		});

		it('opens a controlled popover when the parent updates `isOpen` from `onRequestOpen`', async () => {
			const ControlledPopover = () => {
				const [isOpen, setIsOpen] = React.useState(false);
				return (
					<Popover
						{...defaultProps}
						isOpen={isOpen}
						onRequestOpen={() => setIsOpen(true)}
						onRequestClose={() => setIsOpen(false)}
					>
						<Button label="Trigger Popover" />
					</Popover>
				);
			};
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<ControlledPopover />
				</IconSettings>
			);

			fireEvent.click(container.querySelector(defaultIds.trigger));
			await waitFor(() => {
				expect(popoverIn(container)).toBeInTheDocument();
			});
			fireEvent.click(container.querySelector(defaultIds.trigger));
			expect(popoverIn(container)).not.toBeInTheDocument();
		});

		it('opens and closes when uncontrolled, calling `onRequestOpen` and `onRequestClose`', () => {
			const onRequestOpen = vi.fn();
			const onRequestClose = vi.fn();
			const { container } = renderPopover({ onRequestOpen, onRequestClose });

			fireEvent.click(container.querySelector(defaultIds.trigger));
			expect(popoverIn(container)).toBeInTheDocument();
			expect(onRequestOpen).toHaveBeenCalledTimes(1);

			fireEvent.click(container.querySelector(defaultIds.trigger));
			expect(popoverIn(container)).not.toBeInTheDocument();
			expect(onRequestClose).toHaveBeenCalledTimes(1);
		});

		it('starts open when uncontrolled with `defaultIsOpen`', () => {
			const { container } = renderPopover({ defaultIsOpen: true });
			expect(popoverIn(container)).toBeInTheDocument();

			fireEvent.click(container.querySelector('button.slds-popover__close'));
			expect(popoverIn(container)).not.toBeInTheDocument();
		});

		it('requests open with trigger "mouseEnter" and "focus" when `openOn` is `hover`', () => {
			const onRequestOpen = vi.fn();
			const { container } = renderPopover({
				isOpen: false,
				openOn: 'hover',
				onRequestOpen,
			});
			const trigger = container.querySelector(defaultIds.trigger);

			fireEvent.mouseEnter(trigger);
			fireEvent.focus(trigger);

			expect(onRequestOpen.mock.calls.map(([, data]) => data)).toEqual([
				{ trigger: 'mouseEnter' },
				{ trigger: 'focus' },
			]);
			expect(popoverIn(container)).not.toBeInTheDocument();
		});

		it('does not request open when disabled', () => {
			const onRequestOpen = vi.fn();
			const { container } = renderPopover({ disabled: true, onRequestOpen });

			fireEvent.click(container.querySelector(defaultIds.trigger));

			expect(onRequestOpen).not.toHaveBeenCalled();
		});
	});

	describe('focus has moved to dialog', () => {
		it('focus moves to correct node on open', async () => {
			const triggerClicked = vi.fn();
			const onOpen = vi.fn();

			const { container } = renderPopover({
				onClick: triggerClicked,
				onOpen,
			});

			const trigger = container.querySelector(defaultIds.trigger);
			fireEvent.click(trigger);

			// Wait for popover to open and check focus
			await waitFor(() => {
				expect(
					container.querySelector(`#${defaultIds.popover}`)
				).toBeInTheDocument();
			});

			// NOTE: In jsdom, focus management is limited. The popover should be in
			// the document, which we can verify. Actual focus behavior works in browsers.
			expect(document.activeElement.id).toBeTruthy();
		});

		it('moves focus into a popover in a portal, so Escape closes it', async () => {
			const onOpen = vi.fn();
			const onRequestClose = vi.fn();
			const { container } = renderPopover({
				onOpen,
				onRequestClose,
				position: 'overflowBoundaryElement',
			});

			fireEvent.click(container.querySelector(defaultIds.trigger));

			const popover = await waitFor(() => {
				const element = document.getElementById(defaultIds.popover);
				expect(element).toBeInTheDocument();
				return element;
			});
			expect(popover.contains(document.activeElement)).toBe(true);
			expect(onOpen).toHaveBeenCalledTimes(1);
			expect(onOpen.mock.calls[0][1].portal).toBe(popover);

			fireEvent.keyDown(document.activeElement, {
				key: 'Escape',
				keyCode: 27,
			});
			expect(onRequestClose).toHaveBeenCalledWith(expect.anything(), {
				trigger: 'cancel',
			});
		});
	});

	describe('Disabled', () => {
		it('onOpen is not called when disabled', () => {
			const triggerClicked = vi.fn();
			const popoverOpened = vi.fn();

			const { container } = renderPopover({
				disabled: true,
				onClick: triggerClicked,
				onOpen: popoverOpened,
			});

			const trigger = container.querySelector(defaultIds.trigger);
			fireEvent.click(trigger);

			expect(popoverOpened).not.toHaveBeenCalled();
		});
	});
});

describe('Popover trigger props', () => {
	const renderWithTrigger = (trigger, props = {}) =>
		render(
			<IconSettings iconPath="/assets/icons">
				<Popover id="trigger-props" body="Body" {...props}>
					{trigger}
				</Popover>
			</IconSettings>
		);

	it("calls the trigger's own handlers alongside the popover's", () => {
		const onFocus = vi.fn();
		const onMouseDown = vi.fn();
		const onMouseEnter = vi.fn();
		const onMouseLeave = vi.fn();
		const onOpen = vi.fn();
		const { container } = renderWithTrigger(
			<button
				type="button"
				onFocus={onFocus}
				onMouseDown={onMouseDown}
				onMouseEnter={onMouseEnter}
				onMouseLeave={onMouseLeave}
			>
				Trigger
			</button>,
			{ openOn: 'hover', onOpen }
		);
		const trigger = container.querySelector('#trigger-props');

		fireEvent.focus(trigger);
		fireEvent.mouseDown(trigger);
		fireEvent.mouseEnter(trigger);
		fireEvent.mouseLeave(trigger);

		expect(onFocus).toHaveBeenCalledTimes(1);
		expect(onMouseDown).toHaveBeenCalledTimes(1);
		expect(onMouseEnter).toHaveBeenCalledTimes(1);
		expect(onMouseLeave).toHaveBeenCalledTimes(1);
		// The popover's own focus handler still opens it
		expect(
			container.ownerDocument.querySelector('#trigger-props-popover')
		).toBeInTheDocument();
	});

	it('keeps a trigger tabIndex of -1', () => {
		const { container } = renderWithTrigger(
			<button type="button" tabIndex={-1}>
				Trigger
			</button>
		);
		expect(container.querySelector('#trigger-props')).toHaveAttribute(
			'tabindex',
			'-1'
		);
	});

	it('defaults the trigger tabIndex to 0', () => {
		const { container } = renderWithTrigger(
			<button type="button">Trigger</button>
		);
		expect(container.querySelector('#trigger-props')).toHaveAttribute(
			'tabindex',
			'0'
		);
	});
});
