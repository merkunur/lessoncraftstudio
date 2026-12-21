#!/usr/bin/env node
/** The Dutch sub lessons of the three times of year: lists/nl-lessons.js (LESSONS) → frontend/content/sub-plans/defs/nl.json.
 *  node scripts/sub-plans/lists/build-nl-defs.js   (then build-nl-weeks.js) */
'use strict';
require('./_lesson-defs.js')(require('./nl-lessons.js'));
