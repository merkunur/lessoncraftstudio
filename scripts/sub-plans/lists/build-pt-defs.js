#!/usr/bin/env node
/** The Brazilian substitute lessons of the three parts of the year (sub-lessons.pt-<lane>.js) → frontend/content/sub-plans/defs/pt.json; then run build-pt-weeks.js */
'use strict';
require('./_lesson-defs.js')(require('./pt-lessons.js'));
