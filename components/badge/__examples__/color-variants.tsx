import Badge from '@salesforce/design-system-react/components/badge';
import Icon from '@salesforce/design-system-react/components/icon';

// On a dark badge (inverse, info, success, error), give the icon
// `colorVariant="base"` so it stays visible.
const badges = [
	{ id: 'default', color: undefined, iconColor: undefined },
	{ id: 'light', color: 'light', iconColor: undefined },
	{ id: 'inverse', color: 'inverse', iconColor: 'base' },
	{ id: 'info', color: 'info', iconColor: 'base' },
	{ id: 'success', color: 'success', iconColor: 'base' },
	{ id: 'warning', color: 'warning', iconColor: undefined },
	{ id: 'error', color: 'error', iconColor: 'base' },
] as const;

const ColorVariants = () => (
	<>
		{badges.map(({ id, color, iconColor }) => (
			<Badge
				key={id}
				id={`badge-base-example-${id}`}
				color={color}
				content="423 Credits Available"
				icon={
					<Icon
						category="utility"
						name="moneybag"
						size="xx-small"
						colorVariant={iconColor}
					/>
				}
			/>
		))}
	</>
);

export default ColorVariants;
