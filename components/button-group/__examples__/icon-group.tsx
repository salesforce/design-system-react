import { useState } from 'react';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import ButtonStateful from '@salesforce/design-system-react/components/button-stateful';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';

const options = [
	{ label: 'Bring left panel to front', value: 'A0' },
	{ label: 'Bring right panel to front', value: 'B0' },
];

// Each ButtonStateful keeps its own `isActive`, and each dropdown its `value`.
const IconGroup = () => {
	const [isActive, setIsActive] = useState<Record<string, boolean>>({});
	const [value1, setValue1] = useState('A0');
	const [value2, setValue2] = useState('A0');

	const handleClick =
		(id: string) => (_event: unknown, data: { isActive?: boolean }) => {
			setIsActive((previous) => ({ ...previous, [id]: !!data.isActive }));
		};

	return (
		<>
			<ButtonGroup id="button-group-icon-group-1">
				<ButtonStateful
					isActive={!!isActive.chart1}
					onClick={handleClick('chart1')}
					assistiveText={{ icon: 'Show Chart' }}
					iconName="chart"
					variant="icon"
				/>
				<ButtonStateful
					isActive={!!isActive.filter1}
					onClick={handleClick('filter1')}
					assistiveText={{ icon: 'Filter List' }}
					iconName="filterList"
					variant="icon"
				/>
				<Dropdown
					assistiveText={{ icon: 'Settings' }}
					checkmark
					iconCategory="utility"
					iconName="settings"
					iconVariant="more"
					id="icon-dropdown-example-1"
					onSelect={(_event, { value }) => setValue1(String(value))}
					openOn="click"
					options={options}
					value={value1}
				/>
			</ButtonGroup>
			<br />
			<br />
			<ButtonGroup id="button-group-icon-group-2" labels={{ label: 'Actions' }}>
				<ButtonStateful
					isActive={!!isActive.chart2}
					onClick={handleClick('chart2')}
					assistiveText={{ icon: 'Show Chart' }}
					iconName="chart"
					variant="icon"
				/>
				<ButtonStateful
					isActive={!!isActive.filter2}
					onClick={handleClick('filter2')}
					assistiveText={{ icon: 'Filter List' }}
					iconName="filterList"
					variant="icon"
				/>
				<Dropdown
					assistiveText={{ icon: 'Settings' }}
					checkmark
					iconCategory="utility"
					iconName="settings"
					iconVariant="more"
					id="icon-dropdown-example-2"
					onSelect={(_event, { value }) => setValue2(String(value))}
					openOn="click"
					options={options}
					value={value2}
				/>
			</ButtonGroup>
		</>
	);
};

export default IconGroup;
