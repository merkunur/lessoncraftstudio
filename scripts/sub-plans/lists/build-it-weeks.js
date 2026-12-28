#!/usr/bin/env node
/** The Italian substitute lessons for every school week (names it-lessons.js, pages sub-pool.it-<lane>.js) → frontend/content/sub-plans/defs/it.json.
 *  node scripts/sub-plans/lists/build-it-weeks.js [--plan] [--fresh]   How a lesson is chosen: _lesson-weeks.js */
'use strict';
require('./_lesson-weeks.js')(require('./it-lessons.js'));
