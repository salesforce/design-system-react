/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { useContext } from 'react';
import { DirectionSettingsContext } from '..';
import type { Direction } from '../../../types/common';

/**
 * Returns the direction from the nearest `DirectionSettings`, or `'ltr'`.
 */
const useDirection = (): Direction => useContext(DirectionSettingsContext);

export default useDirection;
