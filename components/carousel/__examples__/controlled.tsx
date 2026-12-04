import { useState } from 'react';
import Carousel, {
	type CarouselItemData,
} from '@salesforce/design-system-react/components/carousel';

const items: CarouselItemData[] = [
	{
		id: '1',
		heading: 'Visit App Exchange',
		description: 'Discover more apps and solutions for your business.',
		buttonLabel: 'Learn More',
		src: '/assets/images/carousel/carousel-01.jpg',
		href: '#',
	},
	{
		id: '2',
		heading: 'Click to Customize',
		description: 'Customize your Salesforce experience to fit your needs.',
		buttonLabel: 'Customize',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: '#',
	},
	{
		id: '3',
		heading: 'Download Salesforce Today',
		description: 'Get the Salesforce mobile app and work from anywhere.',
		buttonLabel: 'Download',
		src: '/assets/images/carousel/carousel-03.jpg',
		href: '#',
	},
	{
		id: '4',
		heading: 'Explore Lightning',
		description: 'Experience the new Lightning interface.',
		buttonLabel: 'Explore',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: '#',
	},
];

export default function CarouselControlled() {
	const [currentPanel, setCurrentPanel] = useState(0);
	const [isAutoplayOn, setIsAutoplayOn] = useState(false);

	return (
		<div>
			<div className="slds-m-bottom_medium">
				<span className="slds-m-right_small">
					Current Panel: {currentPanel}
				</span>
				<span>Autoplay: {isAutoplayOn ? 'On' : 'Off'}</span>
			</div>
			<Carousel
				items={items}
				currentPanel={currentPanel}
				isAutoplayOn={isAutoplayOn}
				hasAutoplay
				hasPreviousNextPanelNavigation
				onRequestPanelChange={(event, data) => {
					setCurrentPanel(data.requestedPanel);
				}}
				onRequestAutoplayToggle={(event, data) => {
					setIsAutoplayOn(data.isAutoplayOn);
				}}
			/>
		</div>
	);
}
