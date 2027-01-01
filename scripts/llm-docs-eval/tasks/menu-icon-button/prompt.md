Build a row actions menu.

- Wrap the component's output in the library's `IconSettings` with `iconPath="/assets/icons"`.
- Use the library's MenuDropdown with an icon-only trigger button (no visible text) that screen readers announce as "More actions".
- The menu items are "Edit" and "Delete".
- When the user chooses an item, show the text `Chose: <label>` on the page, for example `Chose: Edit`.
