#!/usr/bin/env node
/** The Norwegian sub lessons of the three times of year: lists/no-lessons.js (LESSONS) → frontend/content/sub-plans/defs/no.json.
 *  node scripts/sub-plans/lists/build-no-defs.js   (then build-no-weeks.js) */
'use strict';
require('./_lesson-defs.js')(require('./no-lessons.js'));
