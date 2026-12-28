#!/usr/bin/env node
/** The Mexican substitute lessons of the three parts of the year (sub-lessons.es-<lane>.js) → frontend/content/sub-plans/defs/es.json; then run build-es-weeks.js */
'use strict';
require('./_lesson-defs.js')(require('./es-lessons.js'));
