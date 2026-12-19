import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';

import DatePicker from '../index';
import IconSettings from '../../icon-settings';
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';

// Simple date formatter (M/D/YYYY)
const formatDate = (date: Date | null | undefined): string => {
	if (!date) return '';
	return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
};

// Simple date parser
const parseDate = (dateString: string): Date => {
	const parts = dateString.split(/[/-]/);
	if (parts.length === 3) {
		const month = parseInt(parts[0], 10) - 1;
		const day = parseInt(parts[1], 10);
		const year = parseInt(parts[2], 10);
		return new Date(year, month, day);
	}
	return new Date(dateString);
};

// European format (D/M/YYYY)
const formatDateEuropean = (date: Date | null | undefined): string => {
	if (!date) return '';
	return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
};

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const rtlDecorator: Decorator = (Story) => (
	<UNSAFE_DirectionSettings.Provider value="rtl">
		<div dir="rtl">
			<Story />
		</div>
	</UNSAFE_DirectionSettings.Provider>
);

const rightAlignedDecorator: Decorator = (Story) => (
	<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
		<Story />
	</div>
);

const meta = {
	title: 'Components/DatePicker',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: DatePicker,
	decorators: [iconSettingsDecorator],
	args: {
		labels: { label: 'Date' },
		value: null,
		formatter: formatDate,
		parser: parseDate,
		onChange: fn(),
		onCalendarFocus: fn(),
	},
	argTypes: {
		onChange: { control: false },
		onCalendarFocus: { control: false },
		formatter: { control: false },
		parser: { control: false },
		dateDisabled: { control: false },
	},
	// `value` is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<DatePicker
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.date });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
	parameters: {
		docs: {
			description: {
				component:
					'A date picker is a non-text input form element. You can select a single date from a popup calendar.',
			},
		},
	},
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ISOWeekdays: Story = {
	name: 'ISO Weekdays (Monday First)',
	args: { isIsoWeekday: true },
};

export const RightToLeft: Story = {
	name: 'Right to Left (RTL)',
	decorators: [rtlDecorator],
};

export const InlineMenu: Story = {
	args: { menuPosition: 'relative' },
};

export const Error: Story = {
	name: 'Error State',
	args: { hasError: true },
};

export const DisabledDates: Story = {
	name: 'Disabled Dates (Weekends)',
	args: {
		labels: { label: 'Date (Weekends Disabled)' },
		// Disable weekends
		dateDisabled: ({ date }) => date.getDay() === 0 || date.getDay() === 6,
	},
};

export const CustomYearRange: Story = {
	name: 'Custom Year Range (+/- 50 years)',
	args: { relativeYearFrom: -50, relativeYearTo: 50 },
};

export const RightAligned: Story = {
	args: { align: 'right' },
	decorators: [rightAlignedDecorator],
};

export const Disabled: Story = {
	args: { labels: { label: 'Date (Disabled)' }, disabled: true },
};

export const PreselectedDate: Story = {
	args: {
		labels: { label: 'Date (Preselected)' },
		value: new Date(2024, 11, 25), // December 25, 2024
	},
};

export const Internationalized: Story = {
	name: 'Internationalized (Spanish)',
	args: {
		labels: {
			label: 'Fecha',
			placeholder: 'Selecciona una fecha',
			today: 'Hoy',
			abbreviatedWeekDays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
			weekDays: [
				'Domingo',
				'Lunes',
				'Martes',
				'Miércoles',
				'Jueves',
				'Viernes',
				'Sábado',
			],
			months: [
				'Enero',
				'Febrero',
				'Marzo',
				'Abril',
				'Mayo',
				'Junio',
				'Julio',
				'Agosto',
				'Septiembre',
				'Octubre',
				'Noviembre',
				'Diciembre',
			],
		},
		assistiveText: {
			nextMonth: 'Mes siguiente',
			previousMonth: 'Mes anterior',
			openCalendar: 'Abrir calendario',
			year: 'Año',
		},
		formatter: formatDateEuropean,
		parser: (dateString) => {
			const parts = dateString.split(/[/-]/);
			if (parts.length === 3) {
				const day = parseInt(parts[0], 10);
				const month = parseInt(parts[1], 10) - 1;
				const year = parseInt(parts[2], 10);
				return new Date(year, month, day);
			}
			return new Date(dateString);
		},
	},
};

// ============================================
// Site examples
// ============================================

export const DefaultLLM: Story = {
	name: 'Default (LLM)',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};
