/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the small components that were classes.
// They are function components, so a `ref` no longer gives a class instance.
// `EditDialog` takes a `ref` to its outermost `<div>`; the others take none. Checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import { createRef, type Component } from 'react';
import {
	AlertContainer,
	EditDialog,
	File,
	MoreFiles,
	PanelFilterList,
	ToastContainer,
	WelcomeMatInfoBadge,
} from '../index';
import Grid, { Column } from '../grid';
import DetailBlock from '../page-header/private/detail-block';
import DetailRow from '../page-header/private/detail-row';
import Title from '../page-header/private/title';

// Each component still renders without a `ref`.
export const valid = (
	<>
		<AlertContainer />
		<ToastContainer />
		<Grid>
			<Column>a</Column>
			<Grid.Column>b</Grid.Column>
		</Grid>
		<PanelFilterList />
		<MoreFiles />
		<WelcomeMatInfoBadge />
		<EditDialog body="Body" />
		<File labels={{ title: 'File' }} />
		<Title content="Title" />
		<DetailRow />
		<DetailBlock />
	</>
);

// The deprecated static is still there.
// eslint-disable-next-line @typescript-eslint/no-deprecated
export const injectedStyles = File.injectMoreActionsStyles();

export const refs = (
	<>
		{/* @ts-expect-error A function component takes no `ref`. */}
		<AlertContainer ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<ToastContainer ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<Grid ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<Column ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<PanelFilterList ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<MoreFiles ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<WelcomeMatInfoBadge ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<File labels={{ title: 'File' }} ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<Title content="Title" ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<DetailRow ref={createRef()} />
		{/* @ts-expect-error A function component takes no `ref`. */}
		<DetailBlock ref={createRef()} />
	</>
);

export const editDialogRefs = (
	<>
		<EditDialog body="Body" ref={createRef<HTMLDivElement>()} />
		{/* @ts-expect-error The ref is the `<div>`, not a class instance. */}
		<EditDialog body="Body" ref={createRef<Component>()} />
	</>
);

// @ts-expect-error The export is not a class, so it has no instance type.
export type EditDialogInstance = InstanceType<typeof EditDialog>;
