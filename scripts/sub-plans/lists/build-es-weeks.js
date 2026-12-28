#!/usr/bin/env node
/** The Mexican substitute lessons for every school week (names es-lessons.js, pages sub-pool.es-<lane>.js) → frontend/content/sub-plans/defs/es.json.
 *  node scripts/sub-plans/lists/build-es-weeks.js [--plan] [--fresh]   How a lesson is chosen: _lesson-weeks.js */
'use strict';
require('./_lesson-weeks.js')(require('./es-lessons.js'));
