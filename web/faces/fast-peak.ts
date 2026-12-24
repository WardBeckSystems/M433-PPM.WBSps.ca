/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM (Peak Programme Meter) face of ppmStandard 'fast_peak': a digital quasi-peak in dBFS (decibels relative to
 * full scale), alignment −18 dBFS, red above −9 dBFS.
 *
 * Why: one file for each face. Used by: faces/index.ts.
 */
import type { AlternatePpmFace } from './alt-face';

/** The engraving table of the fast peak face. */
export const FAST_PEAK_FACE: AlternatePpmFace = {
  offset: -18, majors: [-30, -24, -18, -12, -6], minors: [-27, -21, -15, -9], redFrom: -9,
  caption: 'dBFS', fmt: (engraved) => String(engraved)
};
