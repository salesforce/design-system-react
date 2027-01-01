# Utility Components

This folder contains shared child components used by official SLDS components. Components in this folder are not official SLDS components in their own right.

As in the other component folders, the modules at the top level are public, and the internal modules are in `private/`:

- `UNSAFE_direction` is public. Consumers can import it as `components/utilities/UNSAFE_direction`, or use `UNSAFE_DirectionSettings` and the `Direction` type from the root. Its own `private/` folder is internal.
- `private/` holds the shared child components and helpers that other components use: `deprecated-warning`, `dialog`, `highlighter`, `label`, `menu-list`, `pill`, `text-content`, `truncate` and `utility-icon`. The package `exports` map blocks this folder (`./components/utilities/private/*`), so consumers cannot import from it. A root export such as `UtilityIcon` re-exports a module from here.

A module stays at the top level only when an example of another component uses it. A type that a public export uses must be declared in a public file, not in `private/`.
