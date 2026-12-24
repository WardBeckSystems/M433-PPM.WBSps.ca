/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The Ward-Beck Systems M433/M434 peak programme meter faces (DA91001/SCALE2-3, page 3-2):
 * - Figure 1-2 METER SCALE 2: reference −8 with a yellow marker 0 … +6.
 * - Figure 1-3 METER SCALE 3: reference −8 (a clean scale, no highlight).
 * The scale is −20 … +4 decibels (major divisions each 4 decibels, intermediate ticks each 2 decibels). In Scale 2, the
 * yellow overload warning marker is 0 … +6 decibels. The scale and calibration math is in the XTM (Ward-Beck XTM
 * console) src/views/xtm/lib/scale-math.ts.
 *
 * Why: the default PPM (Peak Programme Meter) face of the WBS (Ward-Beck Systems) themes. Used by: faces/index.ts.
 */
import type { FaceContext } from '../../../src/views/xtm/faces/face-types';
import { SCALE_RADIUS } from '../../../src/views/xtm/layout/wbs-layout';
import {
  WBS_M433_MAJOR_TICKS,
  WBS_M433_MINOR_TICKS,
  WBS_M433_REFERENCE_DECIBELS,
  WBS_M433_WARNING_START_DECIBELS,
  WBS_M433_WARNING_END_DECIBELS,
  wbsPpmDialAngle,
  wbsPpmDialDecibelsToFraction,
  ppmAngle
} from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** The yellow of the warning marker. */
const WARNING_YELLOW = '#facc15';

/** Gives the SVG (Scalable Vector Graphics) of Figure 1-2 METER SCALE 2: reference −8 with a yellow marker 0 … +6, and the `R` and `dB` legends under −8. */
export function renderWbsScale2Face(faceContext: FaceContext, isBlackPpm: boolean): string {
  const { polar: polar, arc, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  let engraving = '';

  // 1. The arc extension from +4 decibels to +6 decibels.
  engraving += arc(ppmAngle(1, isFisam), wbsPpmDialAngle(WBS_M433_WARNING_END_DECIBELS, isFisam), SCALE_RADIUS, 4, ink);

  // 2. The yellow warning marker band from 0 decibels to +6 decibels.
  const warningStartAngle = wbsPpmDialAngle(WBS_M433_WARNING_START_DECIBELS, isFisam);
  const warningEndAngle = wbsPpmDialAngle(WBS_M433_WARNING_END_DECIBELS, isFisam);
  engraving += arc(warningStartAngle, warningEndAngle, SCALE_RADIUS + 8, 16, WARNING_YELLOW);

  // 3. The intermediate ticks (each 2 decibels).
  WBS_M433_MINOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    if (dialDecibels === 2) {
      // In the yellow band: a black tick, for high contrast.
      engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 14, isBlackPpm ? '#141517' : ink, 2.8);
    } else {
      engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 14, ink, 2.8);
    }
  });

  // 4. The major ticks.
  WBS_M433_MAJOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    if (dialDecibels === WBS_M433_REFERENCE_DECIBELS) {
      // A longer reference tick that points down to `R` and `dB`.
      engraving += tickLine(polar, angle, SCALE_RADIUS - 14, SCALE_RADIUS + 24, ink, 4);
    } else if (dialDecibels === 0 || dialDecibels === 4) {
      // In the yellow band.
      engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 16, isBlackPpm ? '#141517' : ink, 4);
      engraving += tickLine(polar, angle, SCALE_RADIUS + 16, SCALE_RADIUS + 24, isBlackPpm ? WARNING_YELLOW : ink, 4);
    } else {
      engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 24, ink, 4);
    }
  });

  // The +6 decibels end tick.
  engraving += tickLine(polar, warningEndAngle, SCALE_RADIUS, SCALE_RADIUS + 16, isBlackPpm ? '#141517' : ink, 4);
  engraving += tickLine(polar, warningEndAngle, SCALE_RADIUS + 16, SCALE_RADIUS + 20, isBlackPpm ? WARNING_YELLOW : ink, 4);

  // 5. The major numerals: −20, −16, −12, −8, −4, 0, +4.
  WBS_M433_MAJOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    const [figureHorizontal, figureVertical] = polar(angle, SCALE_RADIUS + 48);
    const colour = (dialDecibels >= 0 && isBlackPpm) ? WARNING_YELLOW : ink;
    const numeral = dialDecibels > 0 ? '+' + dialDecibels : String(dialDecibels);
    engraving += `<text x="${figureHorizontal.toFixed(1)}" y="${(figureVertical + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="${colour}">${numeral}</text>`;
  });

  // 6. The `R` (reference) and `dB` legends below the −8 tick.
  const [referenceHorizontal, referenceVertical] = polar(0, SCALE_RADIUS - 34);
  engraving += `<text x="${referenceHorizontal.toFixed(1)}" y="${(referenceVertical + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="22" font-weight="700" text-anchor="middle" fill="${ink}">R</text>`;
  const [unitHorizontal, unitVertical] = polar(0, SCALE_RADIUS - 60);
  engraving += `<text x="${unitHorizontal.toFixed(1)}" y="${(unitVertical + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${ink}">dB</text>`;

  return engraving;
}

/** Gives the SVG of Figure 1-3 METER SCALE 3: reference −8, a clean scale with no highlight, and the `dB` legend under −8. */
export function renderWbsScale3Face(faceContext: FaceContext): string {
  const { polar: polar, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  let engraving = '';

  // 1. The intermediate ticks (each 2 decibels).
  WBS_M433_MINOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 14, ink, 2.8);
  });

  // 2. The major ticks.
  WBS_M433_MAJOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    if (dialDecibels === WBS_M433_REFERENCE_DECIBELS) {
      // A longer reference tick that points down to `dB`.
      engraving += tickLine(polar, angle, SCALE_RADIUS - 20, SCALE_RADIUS + 24, ink, 4);
    } else {
      engraving += tickLine(polar, angle, SCALE_RADIUS, SCALE_RADIUS + 24, ink, 4);
    }
  });

  // 3. The major numerals: −20, −16, −12, −8, −4, 0, +4.
  WBS_M433_MAJOR_TICKS.forEach((dialDecibels) => {
    const angle = wbsPpmDialAngle(dialDecibels, isFisam);
    const [figureHorizontal, figureVertical] = polar(angle, SCALE_RADIUS + 48);
    const numeral = dialDecibels > 0 ? '+' + dialDecibels : String(dialDecibels);
    engraving += `<text x="${figureHorizontal.toFixed(1)}" y="${(figureVertical + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="${ink}">${numeral}</text>`;
  });

  // 4. The `dB` legend below the −8 tick.
  const [unitHorizontal, unitVertical] = polar(0, SCALE_RADIUS - 44);
  engraving += `<text x="${unitHorizontal.toFixed(1)}" y="${(unitVertical + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${ink}">dB</text>`;

  return engraving;
}

/** Gives the SVG of the default WBS PPM face (Scale 2). Why: the same as renderWbsScale2Face; no code in the XTM calls it now. */
export function renderWbsType2Face(faceContext: FaceContext, isBlackPpm: boolean): string {
  return renderWbsScale2Face(faceContext, isBlackPpm);
}
