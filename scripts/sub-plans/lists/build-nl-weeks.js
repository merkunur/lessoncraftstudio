#!/usr/bin/env node
/** The Dutch sub lessons for every school week: lists/nl-lessons.js (names, ORDER) and lists/nl-weeks-pools.js (the pages to
 *  choose from) → frontend/content/sub-plans/defs/nl.json. How a lesson is chosen: lists/_lesson-weeks.js.
 *  node scripts/sub-plans/lists/build-nl-weeks.js [--plan] [--fresh] */
'use strict';
require('./_lesson-weeks.js')(require('./nl-lessons.js'));
