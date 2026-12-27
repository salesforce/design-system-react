# Utility Components

This folder contains shared child components used by official SLDS components. Components in this folder are not official SLDS components in their own right.

The package `exports` map blocks this whole folder (`./components/utilities/*`), so consumers cannot import from it. A module here is public only when a public entry point re-exports it, such as the root `UNSAFE_DirectionSettings`, `Highlighter`, `TextTruncate` and `truncateByLength`. A type that a public export uses must be declared in a public file (such as `types/utilities.ts`), not here.
