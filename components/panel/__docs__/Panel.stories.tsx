import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Panel from '../index';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div
		className="slds-p-around_medium"
		style={{ maxWidth: '400px', height: '400px' }}
	>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Panel',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Panel,
	decorators: [iconSettingsDecorator],
	argTypes: {
		children: { control: false },
		variant: {
			control: { type: 'select' },
			options: ['filters'],
		},
	},
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default panel
export const Default: Story = {
	args: {
		children: (
			<div className="slds-p-around_medium">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Panel Content
				</h2>
				<p>This is a basic panel that can contain any content.</p>
			</div>
		),
	},
};

// Filters variant
export const FiltersVariant: Story = {
	args: {
		variant: 'filters',
		children: (
			<div className="slds-panel__section">
				<h3 className="slds-text-heading_small slds-m-bottom_medium">
					Filters
				</h3>
				<div className="slds-form-element slds-m-bottom_small">
					<label
						className="slds-form-element__label"
						htmlFor="panel-filter-status"
					>
						Status
					</label>
					<div className="slds-form-element__control">
						<select className="slds-select" id="panel-filter-status">
							<option>All</option>
							<option>Active</option>
							<option>Inactive</option>
						</select>
					</div>
				</div>
				<div className="slds-form-element slds-m-bottom_small">
					<label
						className="slds-form-element__label"
						htmlFor="panel-filter-type"
					>
						Type
					</label>
					<div className="slds-form-element__control">
						<select className="slds-select" id="panel-filter-type">
							<option>All Types</option>
							<option>Type A</option>
							<option>Type B</option>
						</select>
					</div>
				</div>
			</div>
		),
	},
};

// With scrollable content
export const ScrollableContent: Story = {
	args: {
		children: (
			<div className="slds-p-around_medium">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Scrollable Panel
				</h2>
				{Array.from({ length: 20 }, (_, i) => (
					<p key={i} className="slds-m-bottom_small">
						Item {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing
						elit.
					</p>
				))}
			</div>
		),
	},
};
