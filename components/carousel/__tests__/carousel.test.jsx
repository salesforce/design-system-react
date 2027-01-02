import { render, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import IconSettings from '../../icon-settings';
import Carousel from '../index';

import KEYS from '../../../utilities/key-code';

const items = [
	{
		id: '1',
		heading: 'Visit App Exchange',
		description: 'Extend Salesforce with the #1 business marketplace.',
		imageAssistiveText: 'Appy',
		src: '/assets/images/carousel/carousel-01.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '2',
		heading: 'Click to Customize',
		description:
			'Use the Object Manager to add fields, build layouts, and more.',
		imageAssistiveText: 'Apps',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '3',
		heading: 'Download Salesforce Apps',
		description: "Get the mobile app that's just for Salesforce admins.",
		imageAssistiveText: 'Salesforce Apps',
		src: '/assets/images/carousel/carousel-03.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '4',
		heading: 'Carousel Item 4',
		description: 'Description for carousel item #4',
		imageAssistiveText: 'Apps',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '5',
		heading: 'Carousel Item 5',
		description: 'Description for carousel item #5',
		imageAssistiveText: 'Appy',
		src: '/assets/images/carousel/carousel-01.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '6',
		heading: 'Carousel Item 6',
		description: 'Description for carousel item #6',
		imageAssistiveText: 'Salesforce Apps',
		src: '/assets/images/carousel/carousel-03.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '7',
		heading: 'Carousel Item 7',
		description: 'Description for carousel item #7',
		imageAssistiveText: 'Apps',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: 'https://www.salesforce.com',
	},
];

describe('SLDS Carousel', () => {
	const defaultCarouselProps = {
		hasAutoplay: true,
		hasPreviousNextPanelNavigation: true,
		id: 'test-carousel',
		isInfinite: true,
		items,
	};

	const getActivePanel = (container) =>
		[
			...container.querySelectorAll('.slds-carousel__indicator-action'),
		].findIndex(
			(indicator) => indicator.getAttribute('aria-selected') === 'true'
		);

	const getAutoplayButton = (container) =>
		container.querySelector('.slds-carousel__autoplay button');

	const renderCarousel = (props) => {
		return render(
			<IconSettings iconPath="/assets/icons">
				<Carousel {...defaultCarouselProps} {...props} />
			</IconSettings>
		);
	};

	describe('Carousel interactions - one item per panel', () => {
		let container;

		beforeEach(() => {
			const result = renderCarousel({
				itemsPerPanel: 1,
			});
			container = result.container;
		});

		it('renders carousel', () => {
			expect(container.querySelector('.slds-carousel')).toBeInTheDocument();
		});

		it('handles autoplay toggle correctly', () => {
			const autoplayButton = container.querySelector(
				'.slds-carousel__autoplay button'
			);
			expect(autoplayButton).toBeInTheDocument();

			// Initially should show pause icon (autoplay is on)
			expect(autoplayButton.innerHTML).toContain('#pause');

			// Click to stop autoplay
			fireEvent.click(autoplayButton);
			expect(autoplayButton.innerHTML).toContain('#play');

			// Click to start autoplay
			fireEvent.click(autoplayButton);
			expect(autoplayButton.innerHTML).toContain('#pause');
		});

		// jsdom has no Web Animations API, so this covers autoplay's setTimeout fallback
		it('advances through every panel during autoplay instead of stalling after one tick', () => {
			vi.useFakeTimers();
			try {
				const { container: autoplayContainer } = renderCarousel({
					itemsPerPanel: 1,
					autoplayInterval: 100,
				});

				const getActiveIndex = () => {
					for (let i = 0; i < items.length; i += 1) {
						const indicator = autoplayContainer.querySelector(
							`#indicator-id-${defaultCarouselProps.id}-${i}`
						);
						if (indicator && indicator.getAttribute('tabindex') === '0') {
							return i;
						}
					}
					return -1;
				};

				const seen = [getActiveIndex()];
				for (let i = 0; i < items.length; i += 1) {
					act(() => {
						vi.advanceTimersByTime(100);
					});
					seen.push(getActiveIndex());
				}

				// Advances through every panel in order, then loops back to the
				// start (isInfinite: true), instead of getting stuck after the
				// first tick.
				expect(seen).toEqual([0, 1, 2, 3, 4, 5, 6, 0]);
			} finally {
				vi.useRealTimers();
			}
		});

		it('handles previous button presses correctly', () => {
			const previousButton = container.querySelectorAll(
				'.slds-is-absolute button.slds-button_icon-border-filled'
			)[0];

			// Click previous (should wrap to item 7)
			fireEvent.click(previousButton);
			let activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-7 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			let activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-6`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Click previous again (should go to item 6)
			fireEvent.click(previousButton);
			activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-6 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-5`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');
		});

		it('handles next button presses correctly', () => {
			const nextButton = container.querySelectorAll(
				'.slds-is-absolute button.slds-button_icon-border-filled'
			)[1];

			// Click next (should go to item 2)
			fireEvent.click(nextButton);
			let activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-2 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			let activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-1`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Click next again (should go to item 3)
			fireEvent.click(nextButton);
			activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-3 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-2`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');
		});

		it('handles keyboard navigation correctly', () => {
			const carousel = container.querySelector('.slds-carousel');

			// Navigate right (next item)
			fireEvent.keyDown(carousel, { key: KEYS.RIGHT });
			let activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-2 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			let activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-1`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Navigate left (previous item)
			fireEvent.keyDown(carousel, { key: KEYS.LEFT });
			activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-1 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-0`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');
		});

		it('handles indicator button presses correctly', () => {
			// Click indicator 2 (item 3)
			const indicator2 = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-2`
			);
			fireEvent.click(indicator2);
			let activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-3 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			expect(indicator2).toHaveAttribute('tabindex', '0');

			// Click indicator 6 (item 7)
			const indicator6 = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-6`
			);
			fireEvent.click(indicator6);
			activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-7 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');
			expect(indicator6).toHaveAttribute('tabindex', '0');
		});
	});

	describe('Carousel interactions - three items per panel', () => {
		let container;

		beforeEach(() => {
			const result = renderCarousel({
				itemsPerPanel: 3,
			});
			container = result.container;
		});

		it('points each indicator at the first item of its own panel', () => {
			const indicators = container.querySelectorAll(
				'.slds-carousel__indicator-action'
			);
			const controlledIds = [...indicators].map((indicator) =>
				indicator.getAttribute('aria-controls')
			);

			expect(controlledIds).toEqual([
				`content-id-${defaultCarouselProps.id}-1`,
				`content-id-${defaultCarouselProps.id}-4`,
				`content-id-${defaultCarouselProps.id}-7`,
			]);
			controlledIds.forEach((id) => {
				expect(container.querySelector(`#${id}`)).not.toBeNull();
			});
		});

		it('handles previous button presses correctly', () => {
			const previousButton = container.querySelectorAll(
				'.slds-is-absolute button.slds-button_icon-border-filled'
			)[0];

			// Click previous (should wrap to item 7 visible)
			fireEvent.click(previousButton);
			let activeLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-7 a`
			);
			expect(activeLink).toHaveAttribute('tabindex', '0');

			// Click previous again (should show items 4, 5, 6)
			fireEvent.click(previousButton);
			const link6 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-6 a`
			);
			const link5 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-5 a`
			);
			const link4 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-4 a`
			);
			expect(link6).toHaveAttribute('tabindex', '0');
			expect(link5).toHaveAttribute('tabindex', '0');
			expect(link4).toHaveAttribute('tabindex', '0');

			// Click previous again (should show items 1, 2, 3)
			fireEvent.click(previousButton);
			const link3 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-3 a`
			);
			const link2 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-2 a`
			);
			const link1 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-1 a`
			);
			expect(link3).toHaveAttribute('tabindex', '0');
			expect(link2).toHaveAttribute('tabindex', '0');
			expect(link1).toHaveAttribute('tabindex', '0');
		});

		it('handles next button presses correctly', () => {
			const nextButton = container.querySelectorAll(
				'.slds-is-absolute button.slds-button_icon-border-filled'
			)[1];

			// Click next (should show items 4, 5, 6)
			fireEvent.click(nextButton);
			let link4 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-4 a`
			);
			let link5 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-5 a`
			);
			let link6 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-6 a`
			);
			expect(link4).toHaveAttribute('tabindex', '0');
			expect(link5).toHaveAttribute('tabindex', '0');
			expect(link6).toHaveAttribute('tabindex', '0');

			let activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-1`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Click next again (should show item 7)
			fireEvent.click(nextButton);
			const link7 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-7 a`
			);
			expect(link7).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-2`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Click next again (should wrap to items 1, 2, 3)
			fireEvent.click(nextButton);
			const link1 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-1 a`
			);
			const link2 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-2 a`
			);
			const link3 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-3 a`
			);
			expect(link1).toHaveAttribute('tabindex', '0');
			expect(link2).toHaveAttribute('tabindex', '0');
			expect(link3).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-0`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');
		});

		it('handles keyboard navigation correctly', () => {
			const carousel = container.querySelector('.slds-carousel');

			// Navigate right (next panel - items 4, 5, 6)
			fireEvent.keyDown(carousel, { key: KEYS.RIGHT });
			const link4 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-4 a`
			);
			const link5 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-5 a`
			);
			const link6 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-6 a`
			);
			expect(link4).toHaveAttribute('tabindex', '0');
			expect(link5).toHaveAttribute('tabindex', '0');
			expect(link6).toHaveAttribute('tabindex', '0');

			let activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-1`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');

			// Navigate left (previous panel - back to items 1, 2, 3)
			fireEvent.keyDown(carousel, { key: KEYS.LEFT });
			const link1 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-1 a`
			);
			const link2 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-2 a`
			);
			const link3 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-3 a`
			);
			expect(link1).toHaveAttribute('tabindex', '0');
			expect(link2).toHaveAttribute('tabindex', '0');
			expect(link3).toHaveAttribute('tabindex', '0');
			activeIndicator = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-0`
			);
			expect(activeIndicator).toHaveAttribute('tabindex', '0');
		});

		it('handles indicator button presses correctly', () => {
			// Click indicator 2 (item 7)
			const indicator2 = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-2`
			);
			fireEvent.click(indicator2);
			const link7 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-7 a`
			);
			expect(link7).toHaveAttribute('tabindex', '0');
			expect(indicator2).toHaveAttribute('tabindex', '0');

			// Click indicator 1 (items 4, 5, 6)
			const indicator1 = container.querySelector(
				`#indicator-id-${defaultCarouselProps.id}-1`
			);
			fireEvent.click(indicator1);
			const link4 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-4 a`
			);
			const link5 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-5 a`
			);
			const link6 = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-6 a`
			);
			expect(link4).toHaveAttribute('tabindex', '0');
			expect(link5).toHaveAttribute('tabindex', '0');
			expect(link6).toHaveAttribute('tabindex', '0');
			expect(indicator1).toHaveAttribute('tabindex', '0');
		});
	});

	describe('Carousel events', () => {
		it('calls onRequestAutoplayToggle with the requested (off) state when autoplay is on', () => {
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
			});

			const autoplayButton = container.querySelector(
				'.slds-carousel__autoplay button'
			);
			fireEvent.click(autoplayButton);

			expect(onRequestAutoplayToggle).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestAutoplayToggle.mock.calls[0];
			expect(event.type).toBe('click');
			expect(data).toEqual({ isAutoplayOn: false });
		});

		it('calls onRequestAutoplayToggle with the requested (on) state when autoplay is off', () => {
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				isAutoplayOn: false,
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
			});

			const autoplayButton = container.querySelector(
				'.slds-carousel__autoplay button'
			);
			fireEvent.click(autoplayButton);

			expect(onRequestAutoplayToggle).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestAutoplayToggle.mock.calls[0];
			expect(event.type).toBe('click');
			expect(data).toEqual({ isAutoplayOn: true });
		});

		it('calls onRequestAutoplayToggle with the focus event and requested off state when an item is focused', () => {
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
			});

			fireEvent.focus(
				container.querySelector(`#content-id-${defaultCarouselProps.id}-1 a`)
			);

			expect(onRequestAutoplayToggle).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestAutoplayToggle.mock.calls[0];
			expect(event.type).toBe('focus');
			expect(data).toEqual({ isAutoplayOn: false });
		});

		it('calls onRequestPanelChange correctly', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			const carousel = container.querySelector('.slds-carousel');
			fireEvent.keyDown(carousel, { key: KEYS.RIGHT });

			expect(onRequestPanelChange).toHaveBeenCalledTimes(1);
			const [event, data] = onRequestPanelChange.mock.calls[0];
			expect(event.type).toBe('keydown');
			expect(data).toEqual({ currentPanel: 0, requestedPanel: 1 });
		});

		it('passes the keydown event to both callbacks when a key stops autoplay', () => {
			const onRequestPanelChange = vi.fn();
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestPanelChange,
				onRequestAutoplayToggle,
			});

			fireEvent.keyDown(container.querySelector('.slds-carousel'), {
				key: KEYS.RIGHT,
			});

			// The same real event, never a stale or empty `{}` placeholder
			const [panelEvent] = onRequestPanelChange.mock.calls[0];
			const [autoplayEvent, autoplayData] =
				onRequestAutoplayToggle.mock.calls[0];
			expect(panelEvent.type).toBe('keydown');
			expect(panelEvent.key).toBe(KEYS.RIGHT);
			expect(autoplayEvent).toBe(panelEvent);
			expect(autoplayData).toEqual({ isAutoplayOn: false });
		});

		it('calls onItemClick correctly', () => {
			// jsdom cannot follow the item's href
			const onItemClick = vi.fn((event) => event.preventDefault());
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onItemClick,
			});

			const itemLink = container.querySelector(
				`#content-id-${defaultCarouselProps.id}-1 a`
			);
			fireEvent.click(itemLink);

			expect(onItemClick).toHaveBeenCalledTimes(1);
			const callArgs = onItemClick.mock.calls[0];
			expect(callArgs[0]).toBeTruthy(); // event object
			expect(callArgs[1]).toBeTruthy(); // data object
			expect(callArgs[1].item).toBeTruthy();
			expect(callArgs[1].item.id).toBe('1');
		});

		it('calls renderItem with an { item } object', () => {
			const renderItem = vi.fn(({ item }) => (
				<span className="custom-item">{item.heading}</span>
			));
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				renderItem,
			});

			expect(container.querySelectorAll('.custom-item')).toHaveLength(
				items.length
			);
			const [data] = renderItem.mock.calls[0];
			expect(data.item).toEqual(
				expect.objectContaining({
					carouselId: defaultCarouselProps.id,
					heading: items[0].heading,
					id: items[0].id,
					isInCurrentPanel: true,
					panelIndex: 0,
					src: items[0].src,
				})
			);
		});

		it('still calls the deprecated onRenderItem and warns', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			const onRenderItem = vi.fn(({ item }) => (
				<span className="custom-item">{item.heading}</span>
			));
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRenderItem,
			});

			expect(container.querySelectorAll('.custom-item')).toHaveLength(
				items.length
			);
			const messages = consoleError.mock.calls.map((args) => args.join(' '));
			expect(
				messages.some(
					(m) => m.includes('`onRenderItem`') && m.includes('`renderItem`')
				)
			).toBe(true);
			consoleError.mockRestore();
		});

		it('prefers renderItem over onRenderItem', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			const onRenderItem = vi.fn(() => <span className="old-item" />);
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRenderItem,
				renderItem: () => <span className="new-item" />,
			});

			expect(container.querySelectorAll('.new-item')).toHaveLength(
				items.length
			);
			expect(onRenderItem).not.toHaveBeenCalled();
			consoleError.mockRestore();
		});
	});

	describe('Carousel autoplay timer events', () => {
		beforeEach(() => {
			vi.useFakeTimers();
		});

		afterEach(() => {
			vi.useRealTimers();
		});

		it('calls onRequestPanelChange with an undefined event when autoplay advances', () => {
			const onRequestPanelChange = vi.fn();
			renderCarousel({
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			act(() => {
				vi.advanceTimersByTime(4000);
			});

			expect(onRequestPanelChange).toHaveBeenCalledTimes(1);
			expect(onRequestPanelChange).toHaveBeenCalledWith(undefined, {
				currentPanel: 0,
				requestedPanel: 1,
			});
		});

		it('calls onRequestAutoplayToggle with an undefined event and requested off state when autoplay reaches the end', () => {
			const onRequestAutoplayToggle = vi.fn();
			renderCarousel({
				currentPanel: items.length - 1,
				isInfinite: false,
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
				onRequestPanelChange: () => {},
			});

			act(() => {
				vi.advanceTimersByTime(4000);
			});

			expect(onRequestAutoplayToggle).toHaveBeenCalledTimes(1);
			expect(onRequestAutoplayToggle).toHaveBeenCalledWith(undefined, {
				isAutoplayOn: false,
			});
		});

		it('keeps advancing across autoplay ticks', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			act(() => {
				vi.advanceTimersByTime(4000);
			});
			act(() => {
				vi.advanceTimersByTime(4000);
			});
			act(() => {
				vi.advanceTimersByTime(4000);
			});

			expect(onRequestPanelChange.mock.calls.map(([, data]) => data)).toEqual([
				{ currentPanel: 0, requestedPanel: 1 },
				{ currentPanel: 1, requestedPanel: 2 },
				{ currentPanel: 2, requestedPanel: 3 },
			]);
			expect(getActivePanel(container)).toBe(3);
		});

		it('does not autoplay when defaultIsAutoplayOn is false', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				defaultIsAutoplayOn: false,
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			expect(getAutoplayButton(container).innerHTML).toContain('#play');
			act(() => {
				vi.advanceTimersByTime(8000);
			});
			expect(onRequestPanelChange).not.toHaveBeenCalled();
			expect(getActivePanel(container)).toBe(0);
		});

		it('does not autoplay when isAutoplayOn is set without hasAutoplay', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				hasAutoplay: false,
				isAutoplayOn: true,
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			expect(getAutoplayButton(container)).toBeNull();
			act(() => {
				vi.advanceTimersByTime(8000);
			});
			expect(onRequestPanelChange).not.toHaveBeenCalled();
		});

		it('does not advance a controlled currentPanel the parent ignores', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				currentPanel: 0,
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			act(() => {
				vi.advanceTimersByTime(4000);
			});
			act(() => {
				vi.advanceTimersByTime(4000);
			});

			expect(onRequestPanelChange).toHaveBeenCalledTimes(2);
			expect(onRequestPanelChange).toHaveBeenLastCalledWith(undefined, {
				currentPanel: 0,
				requestedPanel: 1,
			});
			expect(getActivePanel(container)).toBe(0);
		});
	});

	describe('Controlled and uncontrolled state', () => {
		const nextButton = (container) =>
			container.querySelectorAll(
				'.slds-is-absolute button.slds-button_icon-border-filled'
			)[1];

		it('moves an uncontrolled carousel that has onRequestPanelChange', () => {
			const onRequestPanelChange = vi.fn();
			const { container } = renderCarousel({
				hasAutoplay: false,
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			fireEvent.click(nextButton(container));
			fireEvent.click(nextButton(container));

			expect(getActivePanel(container)).toBe(2);
			expect(onRequestPanelChange).toHaveBeenLastCalledWith(
				expect.objectContaining({ type: 'click' }),
				{ currentPanel: 1, requestedPanel: 2 }
			);
		});

		it('starts on defaultCurrentPanel', () => {
			const { container } = renderCarousel({
				defaultCurrentPanel: 2,
				hasAutoplay: false,
				itemsPerPanel: 1,
			});

			expect(getActivePanel(container)).toBe(2);
			fireEvent.click(nextButton(container));
			expect(getActivePanel(container)).toBe(3);
		});

		it('honors a controlled currentPanel', () => {
			const onRequestPanelChange = vi.fn();
			const { container, rerender } = renderCarousel({
				currentPanel: 1,
				hasAutoplay: false,
				itemsPerPanel: 1,
				onRequestPanelChange,
			});

			fireEvent.click(nextButton(container));
			expect(onRequestPanelChange).toHaveBeenCalledWith(
				expect.objectContaining({ type: 'click' }),
				{ currentPanel: 1, requestedPanel: 2 }
			);
			expect(getActivePanel(container)).toBe(1);

			rerender(
				<IconSettings iconPath="/assets/icons">
					<Carousel
						{...defaultCarouselProps}
						currentPanel={4}
						hasAutoplay={false}
						itemsPerPanel={1}
						onRequestPanelChange={onRequestPanelChange}
					/>
				</IconSettings>
			);
			expect(getActivePanel(container)).toBe(4);
		});

		it('honors a controlled isAutoplayOn', () => {
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				isAutoplayOn: true,
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
			});

			fireEvent.click(getAutoplayButton(container));
			expect(onRequestAutoplayToggle).toHaveBeenCalledWith(
				expect.objectContaining({ type: 'click' }),
				{ isAutoplayOn: false }
			);
			expect(getAutoplayButton(container).innerHTML).toContain('#pause');
		});

		it('toggles an uncontrolled autoplay that has onRequestAutoplayToggle', () => {
			const onRequestAutoplayToggle = vi.fn();
			const { container } = renderCarousel({
				itemsPerPanel: 1,
				onRequestAutoplayToggle,
			});

			fireEvent.click(getAutoplayButton(container));
			expect(getAutoplayButton(container).innerHTML).toContain('#play');
			fireEvent.click(getAutoplayButton(container));
			expect(getAutoplayButton(container).innerHTML).toContain('#pause');
			expect(
				onRequestAutoplayToggle.mock.calls.map(([, data]) => data)
			).toEqual([{ isAutoplayOn: false }, { isAutoplayOn: true }]);
		});
	});

	describe('itemsPerPanel validation', () => {
		it.each([0, -2, 1.5, NaN])('falls back to 1 for %s', (itemsPerPanel) => {
			const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Carousel id="c" items={items} itemsPerPanel={itemsPerPanel} />
				</IconSettings>
			);
			expect(container.querySelectorAll('[role="tab"]')).toHaveLength(
				items.length
			);
			spy.mockRestore();
		});
	});
});

describe('Carousel item image alt', () => {
	const renderItem = (item) =>
		render(
			<IconSettings iconPath="/assets/icons">
				<Carousel
					id="carousel-alt"
					items={[{ id: 'item-1', src: 'a.png', ...item }]}
				/>
			</IconSettings>
		).container.querySelector('.slds-carousel__image img');

	it('uses a string heading as the image alt', () => {
		expect(renderItem({ heading: 'Visit App Exchange' })).toHaveAttribute(
			'alt',
			'Visit App Exchange'
		);
	});

	it('prefers imageAssistiveText over the heading', () => {
		expect(
			renderItem({ heading: 'Visit', imageAssistiveText: 'App Exchange logo' })
		).toHaveAttribute('alt', 'App Exchange logo');
	});

	it('renders a JSX heading in the item, and its text in the indicator', () => {
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<Carousel
					id="carousel-heading"
					items={[
						{ id: 'item-1', src: 'a.png', heading: <strong>Visit</strong> },
						{ id: 'item-2', src: 'b.png', heading: 'Customize' },
					]}
				/>
			</IconSettings>
		);
		expect(
			container.querySelector('.slds-carousel__content-title strong')
		).toHaveTextContent('Visit');
		const titles = [
			...container.querySelectorAll('.slds-carousel__indicator-action'),
		].map((indicator) => indicator.getAttribute('title'));
		expect(titles).toEqual(['Visit', 'Customize']);
	});

	it('reads the indicator text from nested JSX headings on a panel', () => {
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<Carousel
					id="carousel-jsx-headings"
					itemsPerPanel={2}
					items={[
						{
							id: 'item-1',
							src: 'a.png',
							heading: (
								<>
									<strong>Visit</strong> App {3}
								</>
							),
						},
						{ id: 'item-2', src: 'b.png', heading: <em>Customize</em> },
						{ id: 'item-3', src: 'c.png', heading: <span /> },
					]}
				/>
			</IconSettings>
		);
		const indicators = [
			...container.querySelectorAll('.slds-carousel__indicator-action'),
		];
		expect(
			indicators.map((indicator) => indicator.getAttribute('title'))
		).toEqual([
			'Visit App 3, Customize',
			// A heading with no text keeps the panel number
			'1',
		]);
		expect(indicators[0]).toHaveTextContent('Visit App 3, Customize');
	});

	it('renders an empty alt for a JSX heading, which is shown as text', () => {
		expect(renderItem({ heading: <strong>Visit</strong> })).toHaveAttribute(
			'alt',
			''
		);
	});
});
