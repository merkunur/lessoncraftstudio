#!/usr/bin/env node
/** The French sub lessons of the three times of year: lists/fr-lessons.js (LESSONS) → frontend/content/sub-plans/defs/fr.json.
 *  node scripts/sub-plans/lists/build-fr-defs.js   (then build-fr-weeks.js) */
'use strict';
require('./_lesson-defs.js')(require('./fr-lessons.js'));
