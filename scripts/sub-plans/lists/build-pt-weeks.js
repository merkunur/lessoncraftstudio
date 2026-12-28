#!/usr/bin/env node
/** The Brazilian substitute lessons for every school week (names pt-lessons.js, pages sub-pool.pt-<lane>.js) → frontend/content/sub-plans/defs/pt.json.
 *  node scripts/sub-plans/lists/build-pt-weeks.js [--plan] [--fresh]   How a lesson is chosen: _lesson-weeks.js */
'use strict';
require('./_lesson-weeks.js')(require('./pt-lessons.js'));
