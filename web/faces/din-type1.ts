/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM face of ppmStandard 'type1': DIN 45406, a dB scale, alignment −9, permitted max. 0, red 0 … +3.
 *
 * Why: one file for each face. Used by: faces/index.ts.
 */
import type { AltPpmFace } from './alt-face';

/** The engraving table of the DIN face. */
export const DIN_TYPE1_FACE: AltPpmFace = {
  offset: -9, majors: [-20, -15, -10, -5, 0, 3], minors: [-17.5, -12.5, -7.5, -2.5, 1, 2], redFrom: 0,
  caption: 'DIN', fmt: (L) => (L > 0 ? '+' + L : String(L))
};
