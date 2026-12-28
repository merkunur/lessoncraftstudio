#!/usr/bin/env node
/** The Danish substitute lessons for every school week (names da-lessons.js, pages sub-pool.da-<lane>.js) → frontend/content/sub-plans/defs/da.json.
 *  node scripts/sub-plans/lists/build-da-weeks.js [--plan] [--fresh]   How a lesson is chosen: _lesson-weeks.js */
'use strict';
require('./_lesson-weeks.js')(require('./da-lessons.js'));
