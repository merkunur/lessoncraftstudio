#!/usr/bin/env node
/** The Finnish sub lessons of the three times of year: lists/fi-lessons.js (LESSONS) → frontend/content/sub-plans/defs/fi.json.
 *  node scripts/sub-plans/lists/build-fi-defs.js   (then build-fi-weeks.js) */
'use strict';
require('./_lesson-defs.js')(require('./fi-lessons.js'));
