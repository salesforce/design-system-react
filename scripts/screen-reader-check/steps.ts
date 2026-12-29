/**
 * The VoiceOver + Safari checks that `npm run a11y:screen-reader` runs.
 *
 * Each check opens one story, does the steps, and saves what VoiceOver says.
 * `expect` is the pass rule in words, for the person or agent who reads the
 * log. `match` is the part that the tool can check: each pattern must match a
 * phrase that VoiceOver says during the step. Match roles, names and states,
 * not exact sentences: VoiceOver phrasing changes between macOS versions.
 *
 * See docs/screen-reader-checks.md.
 */

/** A Guidepup key, such as "Tab", "Shift+Tab", "Enter", "Escape" or "ArrowDown". */
export type Key = string;

export type Action =
	/** Press a key (the page gets it, not VoiceOver). */
	| { press: Key; times?: number }
	/** VO+Right: move the VoiceOver cursor to the next item. */
	| { next: number }
	/** VO+Right until a phrase matches, at most `max` times. */
	| { nextUntil: RegExp; max: number }
	/** Wait, for example for a tooltip delay, in milliseconds. */
	| { wait: number };

export interface Step {
	/** What to do, in words. */
	do: string;
	actions: Action[];
	/** What VoiceOver must say, in words. */
	expect: string;
	/** Patterns that must each match a phrase that VoiceOver says in this step. */
	match: RegExp[];
}

export interface Check {
	/** The component folder name, the key in docs/accessibility-screen-reader-checks.json. */
	component: string;
	/** The story title, as in the story file's `meta.title`. */
	title: string;
	/** The story export name. */
	story: string;
	/**
	 * `basic`: the components with an open-state axe test (PR D).
	 * `composite`: the other components that open or expand (PR E).
	 */
	group: 'basic' | 'composite';
	steps: Step[];
}

const tab = (times = 1): Action => ({ press: 'Tab', times });
const enter: Action = { press: 'Enter' };
const escape: Action = { press: 'Escape' };
const down = (times = 1): Action => ({ press: 'ArrowDown', times });

const focusReturns = (name: RegExp): Step => ({
	do: 'Press Escape.',
	actions: [escape],
	expect:
		'The popup closes. Focus goes back to the trigger, and VoiceOver says its name.',
	match: [name],
});

export const CHECKS: Check[] = [
	{
		component: 'combobox',
		title: 'Components/Combobox',
		story: 'Base',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the input.',
				actions: [tab()],
				expect: 'The label, "combo box", collapsed.',
				match: [/combo ?box/i, /collapsed/i],
			},
			{
				do: 'Press Down Arrow.',
				actions: [down()],
				expect: 'Expanded. The first option and its position ("1 of 3").',
				match: [/expanded|\d+ of \d+/i],
			},
			{
				do: 'Press Down Arrow two times.',
				actions: [down(2)],
				expect: 'Each option. A disabled option says "dimmed".',
				match: [/\d+ of \d+/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'The selection.',
				match: [/./],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'Collapsed. Focus stays on the input.',
				match: [/combo ?box|collapsed|edit text/i],
			},
		],
	},
	{
		component: 'combobox',
		title: 'Components/Combobox',
		story: 'ReadonlySingle',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the trigger.',
				actions: [tab()],
				expect:
					'The label, "combo box" or "pop-up button", collapsed. It is not editable.',
				match: [/combo ?box|pop-?up button/i],
			},
			{
				do: 'Press Enter, then Down Arrow.',
				actions: [enter, down()],
				expect: 'Expanded. An option and its position.',
				match: [/\d+ of \d+|expanded/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'The selection. The listbox closes.',
				match: [/./],
			},
		],
	},
	{
		component: 'menu-dropdown',
		title: 'Components/MenuDropdown',
		story: 'Base',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the button.',
				actions: [tab()],
				expect: '"Dropdown Click", "menu pop-up button" or "pop-up button".',
				match: [/Dropdown Click/i, /pop-?up button|menu/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A menu. The first item and its position.',
				match: [/menu/i],
			},
			{
				do: 'Press Down Arrow.',
				actions: [down()],
				expect: 'The next item.',
				match: [/./],
			},
			focusReturns(/Dropdown Click/i),
		],
	},
	{
		component: 'menu-dropdown',
		title: 'Components/MenuDropdown',
		story: 'WithCheckmark',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the button. Press Enter.',
				actions: [tab(), enter],
				expect: 'A menu opens.',
				match: [/menu/i],
			},
			{
				do: 'Press Down Arrow until VoiceOver says "checked" (at most 6 times).',
				actions: [down(6)],
				expect: 'The checked item says "checked" or "selected".',
				match: [/checked|selected/i],
			},
		],
	},
	{
		component: 'popover',
		title: 'Components/Popover',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the trigger.',
				actions: [tab()],
				expect: '"Click to open", "button".',
				match: [/Click to open/i, /button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: '"dialog" with "Popover Title" as its name.',
				match: [/dialog/i, /Popover Title/i],
			},
			{
				do: 'Press Tab three times.',
				actions: [tab(3)],
				expect: 'Focus stays inside the popover (the close button).',
				match: [/close/i],
			},
			focusReturns(/Click to open/i),
		],
	},
	{
		component: 'tooltip',
		title: 'Components/Tooltip',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the trigger. Wait 1 second.',
				actions: [tab(), { wait: 1000 }],
				expect: '"Hover Me", "button", then the tooltip text as a description.',
				match: [/Hover Me/i],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'The tooltip hides. Focus stays on the trigger.',
				match: [],
			},
		],
	},
	{
		component: 'modal',
		title: 'Components/Modal',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the open button.',
				actions: [tab()],
				expect: '"Open Modal", "button".',
				match: [/Open Modal/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: '"dialog" or "web dialog", with "New Opportunity" as its name.',
				match: [/dialog/i, /New Opportunity/i],
			},
			{
				do: 'Press VO+Right 15 times.',
				actions: [{ next: 15 }],
				expect: 'The VoiceOver cursor does not leave the dialog into the page.',
				match: [/Save|Cancel/i],
			},
			focusReturns(/Open Modal/i),
		],
	},
	{
		component: 'date-picker',
		title: 'Components/DatePicker',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the input.',
				actions: [tab()],
				expect: 'The label, "edit text".',
				match: [/edit text|text field/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab()],
				expect:
					'The calendar button is in the Tab order (#3425), with a name such as "Select a date".',
				match: [/date|calendar/i, /button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A dialog, the month and the year.',
				match: [/dialog|\b(19|20)\d\d\b/i],
			},
			{
				do: 'Press Right Arrow, then Down Arrow.',
				actions: [{ press: 'ArrowRight' }, down()],
				expect: 'Full dates. Today and the selected date say so.',
				match: [/\b(19|20)\d\d\b|\d{1,2}/],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'The calendar closes. The input says the new value.',
				match: [/\d/],
			},
		],
	},
	{
		component: 'color-picker',
		title: 'Components/ColorPicker',
		story: 'DefaultStory',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the picker button.',
				actions: [tab()],
				expect: 'The button name and the current color.',
				match: [/button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A dialog opens.',
				match: [/dialog|tab/i],
			},
			{
				do: 'Press Tab two times.',
				actions: [tab(2)],
				expect:
					'Tabs say "tab, 1 of 2". The swatch listbox has a name (#3390). The selected swatch says "selected".',
				match: [/tab|list ?box|selected/i],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'Focus goes back to the picker button.',
				match: [/button/i],
			},
		],
	},
	{
		component: 'accordion',
		title: 'Components/Accordion',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the first section button.',
				actions: [tab()],
				expect: 'The section title, "button", collapsed or expanded.',
				match: [/collapsed|expanded/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'The state changes, and VoiceOver says it.',
				match: [/collapsed|expanded/i],
			},
			{
				do: 'Press Down Arrow.',
				actions: [down()],
				expect: 'Focus moves to the next section header.',
				match: [/collapsed|expanded/i],
			},
		],
	},
	{
		component: 'expandable-section',
		title: 'Components/ExpandableSection',
		story: 'Default',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the section button.',
				actions: [tab()],
				expect: 'The title, "button", expanded.',
				match: [/expanded/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'Collapsed.',
				match: [/collapsed/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'Expanded.',
				match: [/expanded/i],
			},
		],
	},
	{
		component: 'tree',
		title: 'Components/Tree',
		story: 'Base',
		group: 'basic',
		steps: [
			{
				do: 'Tab into the tree.',
				actions: [tab()],
				expect:
					'"tree" and its heading name. The item: name, collapsed or expanded, "level 1".',
				match: [/tree/i],
			},
			{
				do: 'Press Down Arrow.',
				actions: [down()],
				expect: 'The next item.',
				match: [/./],
			},
			{
				do: 'Press Right Arrow.',
				actions: [{ press: 'ArrowRight' }],
				expect: 'Expanded.',
				match: [/expanded/i],
			},
			{
				do: 'Press Down Arrow.',
				actions: [down()],
				expect: 'A child item, "level 2".',
				match: [/level 2/i],
			},
		],
	},
	{
		component: 'input',
		title: 'Components/Input',
		story: 'FieldLevelHelp',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the help button. Wait 1 second.',
				actions: [tab(), { wait: 1000 }],
				expect:
					'The help button has a name (not only "button"), then the help text.',
				match: [/button/i, /API Keys|Settings/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab()],
				expect: 'The input says its label, "API Key".',
				match: [/API Key/i],
			},
		],
	},
	{
		component: 'filter',
		title: 'Components/Filter',
		story: 'Base',
		group: 'basic',
		steps: [
			{
				do: 'Tab to the filter button.',
				actions: [tab()],
				expect: 'The filter button name has the property and the value.',
				match: [/button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A dialog with a name.',
				match: [/dialog/i],
			},
			{
				do: 'Press Tab three times.',
				actions: [tab(3)],
				expect: 'The form controls have labels.',
				match: [/./],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'Focus goes back to the filter button.',
				match: [/button/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab()],
				expect: 'The remove button name says which filter it removes (#3427).',
				match: [/remove/i],
			},
		],
	},
	{
		component: 'button-group',
		title: 'Components/ButtonGroup',
		story: 'WithMoreIcon',
		group: 'basic',
		steps: [
			{
				do: 'Press Tab four times.',
				actions: [tab(4)],
				expect:
					'Each button has a name. The last button: "More" and "pop-up button".',
				match: [/pop-?up button|more/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A menu opens.',
				match: [/menu/i],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'Focus goes back to the last button.',
				match: [/pop-?up button|more/i],
			},
		],
	},
	{
		component: 'simple-data-table',
		title: 'Components/SimpleDataTable',
		story: 'AdvancedFixedLayout',
		group: 'basic',
		steps: [
			{
				do: 'Press VO+Right until VoiceOver says "table" (at most 20 times).',
				actions: [{ nextUntil: /table/i, max: 20 }],
				expect: '"table", with the row and column counts.',
				match: [/table/i],
			},
			{
				do: 'Press Tab until a row-actions button (at most 12 times).',
				actions: [tab(12)],
				expect:
					'The row-actions button has a name. The column headers are said with the cells.',
				match: [/actions|pop-?up button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A menu with items.',
				match: [/menu/i],
			},
			focusReturns(/actions|pop-?up button/i),
		],
	},
	{
		component: 'breadcrumb',
		title: 'Components/Breadcrumb',
		story: 'WithOverflowMenu',
		group: 'basic',
		steps: [
			{
				do: 'Press VO+Right until VoiceOver says "navigation" (at most 10 times).',
				actions: [{ nextUntil: /navigation/i, max: 10 }],
				expect: '"navigation" with a name, then "list" with the item count.',
				match: [/navigation/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab()],
				expect: 'The overflow button: a name and "pop-up button".',
				match: [/pop-?up button|menu/i],
			},
			{
				do: 'Press Enter, then Down Arrow.',
				actions: [enter, down()],
				expect: 'A menu with the hidden links.',
				match: [/menu|link/i],
			},
			focusReturns(/pop-?up button|button/i),
		],
	},
	{
		component: 'popover',
		title: 'Components/Popover',
		story: 'EditDialog',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the edit trigger.',
				actions: [tab()],
				expect: 'The trigger name says what it edits.',
				match: [/edit/i, /button/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'A dialog with a name.',
				match: [/dialog/i],
			},
			{
				do: 'Press Tab three times.',
				actions: [tab(3)],
				expect: 'The fields have labels. Cancel and Save are buttons.',
				match: [/button|edit text/i],
			},
			focusReturns(/edit/i),
		],
	},
	{
		component: 'welcome-mat',
		title: 'Components/WelcomeMat',
		story: 'Default2',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the open button. Press Enter.',
				actions: [tab(), enter],
				expect: 'A dialog with a name.',
				match: [/dialog/i],
			},
			{
				do: 'Press VO+Right 10 times.',
				actions: [{ next: 10 }],
				expect:
					'Steps are links or buttons with names; a complete step says so. The progress bar has a name and a value. The cursor does not leave the dialog.',
				match: [/progress|link|button/i],
			},
			{
				do: 'Press Escape.',
				actions: [escape],
				expect: 'Focus goes back to the open button.',
				match: [/button/i],
			},
		],
	},
	{
		component: 'builder-header',
		title: 'Components/BuilderHeader',
		story: 'Base',
		group: 'composite',
		steps: [
			{
				do: 'Press VO+Right until VoiceOver says "navigation" or "banner" (at most 10 times).',
				actions: [{ nextUntil: /navigation|banner|header/i, max: 10 }],
				expect: 'A landmark or a group with a name.',
				match: [/navigation|banner|header/i],
			},
			{
				do: 'Press Tab until the nav menu button (at most 4 times).',
				actions: [tab(4)],
				expect: 'The nav menu button: a name and "pop-up button".',
				match: [/pop-?up button/i],
			},
			{
				do: 'Press Enter, then Down Arrow.',
				actions: [enter, down()],
				expect: 'A menu with items.',
				match: [/menu/i],
			},
			focusReturns(/pop-?up button/i),
		],
	},
	{
		component: 'trial-bar',
		title: 'Components/TrialBar',
		story: 'DefaultStory',
		group: 'composite',
		steps: [
			{
				do: 'Press Tab until the dropdown trigger (at most 4 times).',
				actions: [tab(4)],
				expect: 'The trigger: a name and "pop-up button".',
				match: [/pop-?up button/i],
			},
			{
				do: 'Press Enter, then Down Arrow.',
				actions: [enter, down()],
				expect: 'A menu with items.',
				match: [/menu/i],
			},
			focusReturns(/pop-?up button/i),
		],
	},
	{
		component: 'files',
		title: 'Components/Files',
		story: 'WithActions',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the first file.',
				actions: [tab()],
				expect: 'The file: its title and its role (link or button).',
				match: [/link|button/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab()],
				expect: 'The actions button: a name that includes the file.',
				match: [/pop-?up button|actions/i],
			},
			{
				do: 'Press Enter, then Down Arrow.',
				actions: [enter, down()],
				expect: 'A menu with items.',
				match: [/menu/i],
			},
			focusReturns(/pop-?up button|actions/i),
		],
	},
	{
		component: 'progress-indicator',
		title: 'Components/ProgressIndicator',
		story: 'Default',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the first step. Wait 1 second.',
				actions: [tab(), { wait: 1000 }],
				expect:
					'The step: a name and its state (complete, active, error, disabled). The step tooltip text as a description.',
				match: [/step|complete|active/i],
			},
			{
				do: 'Press Tab.',
				actions: [tab(), { wait: 1000 }],
				expect: 'The next step, with a name and its state.',
				match: [/step|complete|active/i],
			},
		],
	},
	{
		component: 'setup-assistant',
		title: 'Components/SetupAssistant',
		story: 'ExpandableSteps',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the first step button.',
				actions: [tab()],
				expect: 'The step title, collapsed.',
				match: [/collapsed|expanded/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'Expanded, and the content follows.',
				match: [/expanded/i],
			},
			{
				do: 'Press Enter.',
				actions: [enter],
				expect: 'Collapsed.',
				match: [/collapsed/i],
			},
		],
	},
	{
		component: 'split-view',
		title: 'Components/SplitView',
		story: 'Default',
		group: 'composite',
		steps: [
			{
				do: 'Tab to the toggle button.',
				actions: [tab()],
				expect:
					'The toggle: a name (for example "Close split view"), expanded or collapsed.',
				match: [/split view|expanded|collapsed/i],
			},
			{
				do: 'Press Enter two times.',
				actions: [enter, enter],
				expect: 'The state changes each time, and VoiceOver says it.',
				match: [/expanded|collapsed|open|close/i],
			},
			{
				do: 'Press Tab, then Down Arrow.',
				actions: [tab(), down()],
				expect:
					'The list has a name. Items say their selected state and position.',
				match: [/list|\d+ of \d+|selected/i],
			},
		],
	},
	{
		component: 'docked-composer',
		title: 'Components/DockedComposer',
		story: 'Open',
		group: 'composite',
		steps: [
			{
				do: 'Press VO+Right until VoiceOver says "dialog" or "region" (at most 10 times).',
				actions: [{ nextUntil: /dialog|region/i, max: 10 }],
				expect: 'A region or a dialog with a name.',
				match: [/dialog|region/i],
			},
			{
				do: 'Tab to the minimize button.',
				actions: [tab()],
				expect: 'The header buttons (minimize, expand, close) have names.',
				match: [/minimi[sz]e|expand|close/i],
			},
			{
				do: 'Press Enter, then Tab.',
				actions: [enter, tab()],
				expect:
					'After minimize, focus stays on a named control, and VoiceOver says the state change.',
				match: [/button/i],
			},
		],
	},
];
