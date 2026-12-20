/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The list of the PPM (Peak Programme Meter) faces (ppmStandard → engraving):
 * - type2 / scale2: Ward-Beck M433/M434 Scale 2 (the default).
 * - scale3: Ward-Beck M433/M434 Scale 3 (clean, no highlight).
 * - type1: DIN (Deutsches Institut für Normung) 45406.
 * - nordic: Nordic N9 (also for an unknown standard that is not type2).
 * - fast_peak: digital quasi-peak in dBFS (decibels relative to full scale).
 * The McCurdy ATS-100 programme (`PGM`) face is always in the SVG (Scalable Vector Graphics) too (class `mc-only`).
 *
 * Why: the meter shell finds the face of each standard here. Used by: the XTM (Ward-Beck XTM console)
 * src/views/xtm/meter/meter-shell.ts,
 * mxl-square.ts and src/views/xtm-view.ts.
 */
import type { FaceCtx } from '../../../src/views/xtm/faces/face-types';
import type { AltPpmFace } from './alt-face';
import { renderAltPpmFace } from './alt-face';
import { DIN_TYPE1_FACE } from './din-type1';
import { NORDIC_FACE } from './nordic';
import { FAST_PEAK_FACE } from './fast-peak';
import { renderWbsScale2Face, renderWbsScale3Face, renderWbsType2Face } from './wbs-type2';
import { renderMcCurdyProgrammeFace } from './mccurdy-pgm';
import { R } from '../../../src/views/xtm/layout/wbs-layout';
import { ppmAngle } from '../../../src/views/xtm/lib/scale-math';

export { renderAltPpmFace, renderWbsScale2Face, renderWbsScale3Face, renderWbsType2Face };
export type { AltPpmFace };

/** The table of each classic (alternate) face; the exported names `AltPpmFace`, `altPpmFace` and `renderAltPpmFace` stay: src/views/xtm-view.ts imports them. */
const ALTERNATE_FACES: Record<string, AltPpmFace> = {
  type1: DIN_TYPE1_FACE,
  nordic: NORDIC_FACE,
  fast_peak: FAST_PEAK_FACE
};

/** Gives the classic face table of a standard that is not type2 (Nordic when it is not known). */
export function altPpmFace(ppmStandard: string): AltPpmFace {
  return ALTERNATE_FACES[ppmStandard] ?? NORDIC_FACE;
}

/** Gives the full PPM engraving: the base arc, the WBS (Ward-Beck Systems) face of the standard, and the McCurdy programme face. Why: the CSS (Cascading Style Sheets) skin shows one of them. */
export function renderPpmFace(faceContext: FaceCtx, ppmStandard: string, isBlackPpm: boolean): string {
  const { P: polar, arc, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  let engraving = arc(ppmAngle(0, isFisam), ppmAngle(1, isFisam), R, 4, ink);
  engraving += `<g class="wbs-only">`;
  if (ppmStandard === 'scale3') {
    engraving += renderWbsScale3Face(faceContext);
  } else if (ppmStandard === 'type2' || ppmStandard === 'scale2') {
    engraving += renderWbsScale2Face(faceContext, isBlackPpm);
  } else {
    engraving += renderAltPpmFace(altPpmFace(ppmStandard), polar, arc, ink, isFisam);
  }
  engraving += `</g>`;
  engraving += renderMcCurdyProgrammeFace(faceContext);
  return engraving;
}
