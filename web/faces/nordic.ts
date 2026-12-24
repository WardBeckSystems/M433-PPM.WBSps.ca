/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM (Peak Programme Meter) face of ppmStandard 'nordic': Nordic N9, −12 … TEST … +12, red above +9 (the
 * permitted maximum level).
 *
 * Why: one file for each face. Used by: faces/index.ts.
 */
import type { AlternatePpmFace } from './alt-face';

/** The engraving table of the Nordic face. */
export const NORDIC_FACE: AlternatePpmFace = {
  offset: 0, majors: [-12, -6, 0, 6, 9, 12], minors: [-9, -3, 3], redFrom: 9,
  caption: 'NORDIC', fmt: (engraved) => (engraved === 0 ? 'TEST' : engraved > 0 ? '+' + engraved : String(engraved))
};
