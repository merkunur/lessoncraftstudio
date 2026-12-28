#!/usr/bin/env node
/** The Danish substitute lessons of the three parts of the year (sub-lessons.da-<lane>.js) → frontend/content/sub-plans/defs/da.json; then run build-da-weeks.js */
'use strict';
require('./_lesson-defs.js')(require('./da-lessons.js'));
