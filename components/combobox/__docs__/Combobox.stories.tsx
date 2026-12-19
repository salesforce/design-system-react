import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import Combobox from '../index';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import ComboboxBaseExample from '../__examples__/base-recipe';
import comboboxBaseSource from '../__examples__/base-recipe?raw';
import ComboboxBaseWithMenuSubheaderExample from '../__examples__/base-with-menu-subheader';
import comboboxBaseWithMenuSubheaderSource from '../__examples__/base-with-menu-subheader?raw';
import ComboboxWithMenuSeparatorExample from '../__examples__/with-menu-separator';
import comboboxWithMenuSeparatorSource from '../__examples__/with-menu-separator?raw';
import ComboboxWithInlineHelpTooltipExample from '../__examples__/with-inline-help-tooltip';
import comboboxWithInlineHelpTooltipSource from '../__examples__/with-inline-help-tooltip?raw';
import ComboboxWithInheritedMenuWidthExample from '../__examples__/with-inherited-menu-width';
import comboboxWithInheritedMenuWidthSource from '../__examples__/with-inherited-menu-width?raw';
import ComboboxWithScrollableMenuExample from '../__examples__/with-scrollable-menu';
import comboboxWithScrollableMenuSource from '../__examples__/with-scrollable-menu?raw';
import ComboboxWithCustomInputComponentExample from '../__examples__/with-custom-input-component';
import comboboxWithCustomInputComponentSource from '../__examples__/with-custom-input-component?raw';
import ComboboxInlineSingleExample from '../__examples__/inline-single-recipe';
import comboboxInlineSingleSource from '../__examples__/inline-single-recipe?raw';
import ComboboxInlineMultipleExample from '../__examples__/inline-multiple';
import comboboxInlineMultipleSource from '../__examples__/inline-multiple?raw';
import ComboboxSearchAndAddEntitiesExample from '../__examples__/search-and-add-entities';
import comboboxSearchAndAddEntitiesSource from '../__examples__/search-and-add-entities?raw';
import ComboboxControlledOpenStateExample from '../__examples__/controlled-open-state';
import comboboxControlledOpenStateSource from '../__examples__/controlled-open-state?raw';
import ComboboxInlineMultipleLoadingExample from '../__examples__/inline-multiple-loading-recipe';
import comboboxInlineMultipleLoadingSource from '../__examples__/inline-multiple-loading-recipe?raw';
import ComboboxReadonlySingleExample from '../__examples__/readonly-single-recipe';
import comboboxReadonlySingleSource from '../__examples__/readonly-single-recipe?raw';
import ComboboxReadonlySingleWithSelectionExample from '../__examples__/readonly-single-with-selection';
import comboboxReadonlySingleWithSelectionSource from '../__examples__/readonly-single-with-selection?raw';
import ComboboxReadonlyMultipleExample from '../__examples__/readonly-multiple-recipe';
import comboboxReadonlyMultipleSource from '../__examples__/readonly-multiple-recipe?raw';
import ComboboxReadonlyWithDisabledOptionExample from '../__examples__/readonly-with-disabled-option';
import comboboxReadonlyWithDisabledOptionSource from '../__examples__/readonly-with-disabled-option?raw';
import ComboboxReadonlyWithDeselectExample from '../__examples__/readonly-with-deselect';
import comboboxReadonlyWithDeselectSource from '../__examples__/readonly-with-deselect?raw';
import ComboboxReadonlyMultipleWithDeselectExample from '../__examples__/readonly-multiple-with-deselect';
import comboboxReadonlyMultipleWithDeselectSource from '../__examples__/readonly-multiple-with-deselect?raw';
import ComboboxReadonlyWithCustomMenuItemExample from '../__examples__/readonly-with-custom-menu-item';
import comboboxReadonlyWithCustomMenuItemSource from '../__examples__/readonly-with-custom-menu-item?raw';
import ComboboxReadonlyDisabledExample from '../__examples__/readonly-disabled';
import comboboxReadonlyDisabledSource from '../__examples__/readonly-disabled?raw';
import ComboboxPopoverVariantExample from '../__examples__/popover-variant';
import comboboxPopoverVariantSource from '../__examples__/popover-variant?raw';
import ComboboxWithErrorStateExample from '../__examples__/with-error-state';
import comboboxWithErrorStateSource from '../__examples__/with-error-state?raw';
import ComboboxWithLoadingSpinnerExample from '../__examples__/with-loading-spinner';
import comboboxWithLoadingSpinnerSource from '../__examples__/with-loading-spinner?raw';
import ComboboxWithMenuSpinnerExample from '../__examples__/with-menu-spinner';
import comboboxWithMenuSpinnerSource from '../__examples__/with-menu-spinner?raw';
import ComboboxWithCustomMenuItemExample from '../__examples__/with-custom-menu-item';
import comboboxWithCustomMenuItemSource from '../__examples__/with-custom-menu-item?raw';
import ComboboxWithCustomMenuItemDisabledOptionExample from '../__examples__/with-custom-menu-item-disabled-option';
import comboboxWithCustomMenuItemDisabledOptionSource from '../__examples__/with-custom-menu-item-disabled-option?raw';
import ComboboxWithDisabledOptionsExample from '../__examples__/with-disabled-options';
import comboboxWithDisabledOptionsSource from '../__examples__/with-disabled-options?raw';
import ComboboxWithDisabledOptionTooltipExample from '../__examples__/with-disabled-option-tooltip';
import comboboxWithDisabledOptionTooltipSource from '../__examples__/with-disabled-option-tooltip?raw';
import ComboboxRightToLeftExample from '../__examples__/right-to-left';
import comboboxRightToLeftSource from '../__examples__/right-to-left?raw';
import ComboboxPredefinedOptionsOnlyExample from '../__examples__/predefined-options-only';
import comboboxPredefinedOptionsOnlySource from '../__examples__/predefined-options-only?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import BaseMenuSubheaderExample from '../__examples__/base-menu-subheader';
import baseMenuSubheaderSource from '../__examples__/base-menu-subheader?raw';
import BaseInheritMenuWidthExample from '../__examples__/base-inherit-menu-width';
import baseInheritMenuWidthSource from '../__examples__/base-inherit-menu-width?raw';
import BasePredefinedOptionsOnlyExample from '../__examples__/base-predefined-options-only';
import basePredefinedOptionsOnlySource from '../__examples__/base-predefined-options-only?raw';
import BaseWithScrollExample from '../__examples__/base-with-scroll';
import baseWithScrollSource from '../__examples__/base-with-scroll?raw';
import DialogExample from '../__examples__/dialog';
import dialogSource from '../__examples__/dialog?raw';
import InlineSingleExample from '../__examples__/inline-single';
import inlineSingleSource from '../__examples__/inline-single?raw';
import InlineSingleInvalidExample from '../__examples__/inline-single-invalid';
import inlineSingleInvalidSource from '../__examples__/inline-single-invalid?raw';
import InlineSingleEntityComboboxExample from '../__examples__/inline-single-entity-combobox';
import inlineSingleEntityComboboxSource from '../__examples__/inline-single-entity-combobox?raw';
import InlineSingleSearchAddEntitiesExample from '../__examples__/inline-single-search-add-entities';
import inlineSingleSearchAddEntitiesSource from '../__examples__/inline-single-search-add-entities?raw';
import InlineMultipleLoadingExample from '../__examples__/inline-multiple-loading';
import inlineMultipleLoadingSource from '../__examples__/inline-multiple-loading?raw';
import ReadonlySingleExample from '../__examples__/readonly-single';
import readonlySingleSource from '../__examples__/readonly-single?raw';
import ReadonlyMultipleExample from '../__examples__/readonly-multiple';
import readonlyMultipleSource from '../__examples__/readonly-multiple?raw';
import RequiredInputErrorStateExample from '../__examples__/required-input-error-state';
import requiredInputErrorStateSource from '../__examples__/required-input-error-state?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<IconSettings iconPath="/assets/icons">
		<div className="slds-p-around_medium">
			<Story />
		</div>
	</IconSettings>
);

const meta = {
	title: 'Components/Combobox',
	tags: ['controls'],
	component: Combobox,
	decorators: [iconSettingsDecorator],
	parameters: {
		docs: {
			description: {
				component:
					'A widget that provides a user with an input field that is either an autocomplete or readonly, accompanied with a listbox of pre-defined options.',
			},
		},
	},
} satisfies Meta<typeof Combobox>;

export default meta;
// The meta does not set the required props, so the recipes (which take no
// args) use this type.
type RecipeStory = StoryObj<typeof Combobox>;

// SLDS deprecated the inline listbox, so these recipes say so in the docs.
const deprecatedInline = {
	description: {
		story:
			'Deprecated: SLDS deprecated the inline listbox, and it puts the selections before the input for screen reader users. Use `variant="base"` with `multiple`, which lists them after the input.',
	},
};

const deprecatedRecipeParameters = (code: string) => {
	const parameters = recipeParameters(code);
	return {
		...parameters,
		docs: { ...parameters.docs, ...deprecatedInline },
	};
};

export const Base: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxBaseExample />,
	parameters: recipeParameters(comboboxBaseSource),
};

export const BaseWithMenuSubheader: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxBaseWithMenuSubheaderExample />,
	parameters: recipeParameters(comboboxBaseWithMenuSubheaderSource),
};

export const WithMenuSeparator: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithMenuSeparatorExample />,
	parameters: recipeParameters(comboboxWithMenuSeparatorSource),
};

export const WithInlineHelpTooltip: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithInlineHelpTooltipExample />,
	parameters: recipeParameters(comboboxWithInlineHelpTooltipSource),
};

export const WithInheritedMenuWidth: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithInheritedMenuWidthExample />,
	parameters: recipeParameters(comboboxWithInheritedMenuWidthSource),
};

export const WithScrollableMenu: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithScrollableMenuExample />,
	parameters: recipeParameters(comboboxWithScrollableMenuSource),
};

export const WithCustomInputComponent: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithCustomInputComponentExample />,
	parameters: recipeParameters(comboboxWithCustomInputComponentSource),
};

export const InlineSingle: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxInlineSingleExample />,
	parameters: recipeParameters(comboboxInlineSingleSource),
};

export const InlineMultiple: RecipeStory = {
	name: 'Inline Multiple (deprecated)',
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxInlineMultipleExample />,
	parameters: deprecatedRecipeParameters(comboboxInlineMultipleSource),
};

export const SearchAndAddEntities: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxSearchAndAddEntitiesExample />,
	parameters: recipeParameters(comboboxSearchAndAddEntitiesSource),
};

export const ControlledOpenState: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxControlledOpenStateExample />,
	parameters: recipeParameters(comboboxControlledOpenStateSource),
};

export const InlineMultipleLoading: RecipeStory = {
	name: 'Inline Multiple Loading (deprecated)',
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxInlineMultipleLoadingExample />,
	parameters: deprecatedRecipeParameters(comboboxInlineMultipleLoadingSource),
};

export const ReadonlySingle: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlySingleExample />,
	parameters: recipeParameters(comboboxReadonlySingleSource),
};

export const ReadonlySingleWithSelection: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlySingleWithSelectionExample />,
	parameters: recipeParameters(comboboxReadonlySingleWithSelectionSource),
};

export const ReadonlyMultiple: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyMultipleExample />,
	parameters: recipeParameters(comboboxReadonlyMultipleSource),
};

export const ReadonlyWithDisabledOption: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyWithDisabledOptionExample />,
	parameters: recipeParameters(comboboxReadonlyWithDisabledOptionSource),
};

export const ReadonlyWithDeselect: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyWithDeselectExample />,
	parameters: recipeParameters(comboboxReadonlyWithDeselectSource),
};

export const ReadonlyMultipleWithDeselect: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyMultipleWithDeselectExample />,
	parameters: recipeParameters(comboboxReadonlyMultipleWithDeselectSource),
};

export const ReadonlyWithCustomMenuItem: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyWithCustomMenuItemExample />,
	parameters: recipeParameters(comboboxReadonlyWithCustomMenuItemSource),
};

export const ReadonlyDisabled: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxReadonlyDisabledExample />,
	parameters: recipeParameters(comboboxReadonlyDisabledSource),
};

export const PopoverVariant: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxPopoverVariantExample />,
	parameters: recipeParameters(comboboxPopoverVariantSource),
};

export const WithErrorState: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithErrorStateExample />,
	parameters: recipeParameters(comboboxWithErrorStateSource),
};

export const WithLoadingSpinner: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithLoadingSpinnerExample />,
	parameters: recipeParameters(comboboxWithLoadingSpinnerSource),
};

export const WithMenuSpinner: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithMenuSpinnerExample />,
	parameters: recipeParameters(comboboxWithMenuSpinnerSource),
};

export const WithCustomMenuItem: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithCustomMenuItemExample />,
	parameters: recipeParameters(comboboxWithCustomMenuItemSource),
};

export const WithCustomMenuItemDisabledOption: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithCustomMenuItemDisabledOptionExample />,
	parameters: recipeParameters(comboboxWithCustomMenuItemDisabledOptionSource),
};

export const WithDisabledOptions: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithDisabledOptionsExample />,
	parameters: recipeParameters(comboboxWithDisabledOptionsSource),
};

export const WithDisabledOptionTooltip: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxWithDisabledOptionTooltipExample />,
	parameters: recipeParameters(comboboxWithDisabledOptionTooltipSource),
};

export const RightToLeft: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxRightToLeftExample />,
	parameters: recipeParameters(comboboxRightToLeftSource),
};

export const PredefinedOptionsOnly: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <ComboboxPredefinedOptionsOnlyExample />,
	parameters: recipeParameters(comboboxPredefinedOptionsOnlySource),
};

// Site examples

export const BaseLLM: RecipeStory = {
	name: 'Base (LLM)',
	tags: ['!controls', 'recipe'],
	render: () => <BaseExample />,
	parameters: recipeParameters(baseSource),
};

export const BaseMenuSubheader: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <BaseMenuSubheaderExample />,
	parameters: recipeParameters(baseMenuSubheaderSource),
};

export const BaseInheritMenuWidth: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <BaseInheritMenuWidthExample />,
	parameters: recipeParameters(baseInheritMenuWidthSource),
};

export const BasePredefinedOptionsOnly: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <BasePredefinedOptionsOnlyExample />,
	parameters: recipeParameters(basePredefinedOptionsOnlySource),
};

export const BaseWithScroll: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <BaseWithScrollExample />,
	parameters: recipeParameters(baseWithScrollSource),
};

export const Dialog: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <DialogExample />,
	parameters: recipeParameters(dialogSource),
};

export const InlineSingleLLM: RecipeStory = {
	name: 'Inline Single (LLM)',
	tags: ['!controls', 'recipe'],
	render: () => <InlineSingleExample />,
	parameters: recipeParameters(inlineSingleSource),
};

export const InlineSingleInvalid: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <InlineSingleInvalidExample />,
	parameters: recipeParameters(inlineSingleInvalidSource),
};

export const InlineSingleEntityCombobox: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <InlineSingleEntityComboboxExample />,
	parameters: recipeParameters(inlineSingleEntityComboboxSource),
};

export const InlineSingleSearchAddEntities: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <InlineSingleSearchAddEntitiesExample />,
	parameters: recipeParameters(inlineSingleSearchAddEntitiesSource),
};

export const InlineMultipleLoadingLLM: RecipeStory = {
	name: 'Inline Multiple Loading (LLM)',
	tags: ['!controls', 'recipe'],
	render: () => <InlineMultipleLoadingExample />,
	parameters: recipeParameters(inlineMultipleLoadingSource),
};

export const ReadonlySingleLLM: RecipeStory = {
	name: 'Readonly Single (LLM)',
	tags: ['!controls', 'recipe'],
	render: () => <ReadonlySingleExample />,
	parameters: recipeParameters(readonlySingleSource),
};

export const ReadonlyMultipleLLM: RecipeStory = {
	name: 'Readonly Multiple (LLM)',
	tags: ['!controls', 'recipe'],
	render: () => <ReadonlyMultipleExample />,
	parameters: recipeParameters(readonlyMultipleSource),
};

export const RequiredInputErrorState: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <RequiredInputErrorStateExample />,
	parameters: recipeParameters(requiredInputErrorStateSource),
};
