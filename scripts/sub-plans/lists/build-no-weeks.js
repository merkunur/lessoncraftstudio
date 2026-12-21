#!/usr/bin/env node
/** The Norwegian sub lessons for every school week: lists/no-lessons.js (names, ORDER) and lists/no-weeks-pools.js (the pages to
 *  choose from) → frontend/content/sub-plans/defs/no.json. How a lesson is chosen: lists/_lesson-weeks.js.
 *  node scripts/sub-plans/lists/build-no-weeks.js [--plan] [--fresh] */
'use strict';
require('./_lesson-weeks.js')(require('./no-lessons.js'));
