#!/usr/bin/env node
/** The Italian substitute lessons of the three parts of the year (sub-lessons.it-<lane>.js) → frontend/content/sub-plans/defs/it.json; then run build-it-weeks.js */
'use strict';
require('./_lesson-defs.js')(require('./it-lessons.js'));
