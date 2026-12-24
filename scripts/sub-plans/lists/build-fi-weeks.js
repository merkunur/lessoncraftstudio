#!/usr/bin/env node
/** The Finnish sub lessons for every school week: lists/fi-lessons.js (names, ORDER) and lists/fi-weeks-pools.js (the pages to
 *  choose from) → frontend/content/sub-plans/defs/fi.json. How a lesson is chosen: lists/_lesson-weeks.js.
 *  node scripts/sub-plans/lists/build-fi-weeks.js [--plan] [--fresh] */
'use strict';
require('./_lesson-weeks.js')(require('./fi-lessons.js'));
