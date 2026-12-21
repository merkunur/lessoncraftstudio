#!/usr/bin/env node
/** The French sub lessons for every school week: lists/fr-lessons.js (names, ORDER) and lists/fr-weeks-pools.js (the pages to
 *  choose from) → frontend/content/sub-plans/defs/fr.json. How a lesson is chosen: lists/_lesson-weeks.js.
 *  node scripts/sub-plans/lists/build-fr-weeks.js [--plan] [--fresh] */
'use strict';
require('./_lesson-weeks.js')(require('./fr-lessons.js'));
