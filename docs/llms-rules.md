## Quick start

The components don't ship CSS or icons. Load an SLDS 2 stylesheet, set a color scheme, and serve the SLDS icon sprites: copy `node_modules/@salesforce-ux/design-system/assets/icons` to `public/assets/icons`.

```tsx
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IconSettings, Settings } from '@salesforce/design-system-react';
import '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css';
import App from './App';

document.body.classList.add('slds-color-scheme--system');
// Modal hides the rest of the app from screen readers while it is open.
Settings.setAppElement('#root');

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<IconSettings iconPath="/assets/icons">
			<App />
		</IconSettings>
	</StrictMode>
);
```

## Rules

- **Callbacks are `(event, data)`.** Read the new value from `data`, for example `onChange={(event, { checked }) => setChecked(checked)}`. The props tables list the fields of `data`.
- **Data props are controlled.** Pass `value`, `checked` or `selection`, and update it in the callback. Without the update, the component does not change. On most popups (Combobox, MenuDropdown, Popover, Tooltip) `isOpen` can be uncontrolled: leave it out, or set `defaultIsOpen`. `Modal` requires `isOpen`: keep it in state and set it to `false` in `onRequestClose`.
- **Some components take an `events` object** instead of `on*` props: Combobox, ColorPicker, PillContainer, SplitView, BuilderHeader and DockedComposer. For example, `events={{ onSelect: (event, { selection }) => setSelection(selection) }}`.
- **Every control needs a label.** Use `labels.label` (or `label`) for a visible label, or `assistiveText.label` when the label is visually hidden. Icon-only buttons need `assistiveText.icon`.
- **Use SLDS utility classes for layout**, for example `slds-grid`, `slds-col`, `slds-gutters`, `slds-p-around_medium` and `slds-m-bottom_small`. Don't write CSS for layout that a utility class covers.
- **Don't override component internals** (SLDS class names inside a component). Use SLDS 2 styling hooks (`--slds-g-*` and `--slds-c-*` custom properties) for color, spacing and typography.
- **For a right-to-left app, set `dir="rtl"` on `<html>` and wrap the app in `<DirectionSettings direction="rtl">`.** `DirectionSettings` sets the arrow keys, the popup placement and the icon sprite. Layout mirroring needs a right-to-left build of the SLDS stylesheet.
- **Don't use a deprecated prop.** The props tables mark each one and name its replacement. Use the replacement.
- **Import types from the component entry point**, for example `import type { ComboboxProps } from '@salesforce/design-system-react/components/combobox';`.
- **Ignore the `SLDS<Name>` exports** (`SLDSButton`). They are older names for the same components.
