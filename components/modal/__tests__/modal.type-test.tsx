/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Modal from '../index';

export const renamed = (
	<Modal
		isOpen
		heading="H"
		classNameContainer="a"
		classNameContent="b"
		styleContent={{}}
		classNameFooter="c"
		classNameHeader="d"
		classNamePortal="e"
	>
		x
	</Modal>
);

export const containerClassName = (
	// @ts-expect-error 11.0.0 removed `containerClassName`; use `classNameContainer`
	<Modal isOpen heading="H" containerClassName="a">
		x
	</Modal>
);

export const contentClassName = (
	// @ts-expect-error 11.0.0 removed `contentClassName`; use `classNameContent`
	<Modal isOpen heading="H" contentClassName="a">
		x
	</Modal>
);

export const contentStyle = (
	// @ts-expect-error 11.0.0 removed `contentStyle`; use `styleContent`
	<Modal isOpen heading="H" contentStyle={{}}>
		x
	</Modal>
);

export const footerClassName = (
	// @ts-expect-error 11.0.0 removed `footerClassName`; use `classNameFooter`
	<Modal isOpen heading="H" footerClassName="a">
		x
	</Modal>
);

export const headerClassName = (
	// @ts-expect-error 11.0.0 removed `headerClassName`; use `classNameHeader`
	<Modal isOpen heading="H" headerClassName="a">
		x
	</Modal>
);

export const portalClassName = (
	// @ts-expect-error 11.0.0 removed `portalClassName`; use `classNamePortal`
	<Modal isOpen heading="H" portalClassName="a">
		x
	</Modal>
);
