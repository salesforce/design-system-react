import {
	Carousel,
	type CarouselItemData,
} from '@salesforce/design-system-react';

// A heading can be formatted text. The indicator assistive text reads the
// text of each heading, such as "Visit App Exchange".
const items: CarouselItemData[] = [
	{
		id: '1',
		heading: (
			<>
				Visit <strong>App Exchange</strong>
			</>
		),
		description: 'Extend Salesforce with the #1 business marketplace.',
		imageAssistiveText: 'Appy',
		src: '/assets/images/carousel/carousel-01.jpg',
		href: 'https://www.salesforce.com',
	},
	{
		id: '2',
		heading: (
			<>
				Click to <em>Customize</em>
			</>
		),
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
];

export default function CarouselFormattedHeading() {
	return (
		<div
			style={{
				margin: '0 auto',
				maxWidth: '774px',
			}}
		>
			<Carousel
				id="carousel-formatted-heading-example"
				items={items}
				onItemClick={(event) => {
					event.preventDefault();
				}}
			/>
		</div>
	);
}
