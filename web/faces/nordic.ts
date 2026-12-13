/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM face of ppmStandard 'nordic': Nordic N9, −12 … TEST … +12, red above +9 (PML).
 *
 * Why: one file for each face. Used by: faces/index.ts.
 */
import type { AltPpmFace } from './alt-face';

/** The engraving table of the Nordic face. */
export const NORDIC_FACE: AltPpmFace = {
  offset: 0, majors: [-12, -6, 0, 6, 9, 12], minors: [-9, -3, 3], redFrom: 9,
  caption: 'NORDIC', fmt: (L) => (L === 0 ? 'TEST' : L > 0 ? '+' + L : String(L))
};
