/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The programme (`PGM`) PPM (Peak Programme Meter) face of the McCurdy ATS-100 (McCurdy skin only, class `mc-only`):
 * the outer scale in decibels from the tone, the inner scale in dBu (decibels relative to 0.775 volts) (TONE = +8), a
 * yellow +8 … +12 band.
 *
 * Why: the McCurdy console has its own PPM face. Used by: faces/index.ts.
 */
import type { FaceContext } from '../../../src/views/xtm/faces/face-types';
import { SCALE_RADIUS } from '../../../src/views/xtm/layout/wbs-layout';
import { ppmAngle } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** Gives the SVG (Scalable Vector Graphics) of the McCurdy programme face. */
export function renderMcCurdyProgrammeFace(faceContext: FaceContext): string {
  const { polar: polar, arc, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  const angleOf = (decibelsFromTone: number) => ppmAngle((decibelsFromTone + 12) / 24, isFisam);
  const yellow = '#e3c22a';
  let markup = `<g class="mc-only">`;
  markup += arc(angleOf(8), angleOf(12), SCALE_RADIUS + 9, 18, yellow);
  markup += arc(angleOf(8), angleOf(12), SCALE_RADIUS + 3, 1.6, '#1a1a1a') + arc(angleOf(8), angleOf(12), SCALE_RADIUS + 15, 1.6, '#1a1a1a');
  for (let decibels = -12; decibels <= 12; decibels += 2) {
    const major = decibels % 4 === 0;
    markup += tickLine(polar, angleOf(decibels), major ? SCALE_RADIUS - 16 : SCALE_RADIUS, major ? SCALE_RADIUS + 20 : SCALE_RADIUS + 12, ink, major ? 4 : 3);
  }
  const label = (horizontal: number, vertical: number, text: string, size = 24) =>
    `<text x="${horizontal.toFixed(1)}" y="${vertical.toFixed(1)}" font-size="${size}" font-weight="500" text-anchor="middle" dominant-baseline="central" fill="${ink}" font-family="Helvetica, Arial, sans-serif">${text}</text>`;
  [-12, -8, -4, 4, 8, 12].forEach((decibels) => { const [horizontal, vertical] = polar(angleOf(decibels), SCALE_RADIUS + 44); markup += label(horizontal, vertical, String(Math.abs(decibels))); });
  const [toneHorizontal, toneVertical] = polar(angleOf(0), SCALE_RADIUS + 30);
  markup += label(toneHorizontal, toneVertical - 34, 'TONE') + label(toneHorizontal, toneVertical - 4, '&#8722; | +', 22);
  [-12, -8, -4, 0, 4, 8, 12].forEach((decibels) => {
    const decibelsRelativeToVolts = decibels + 8;
    const [horizontal, vertical] = polar(angleOf(decibels), SCALE_RADIUS - 42);
    markup += label(horizontal, vertical, decibelsRelativeToVolts > 0 ? '+' + decibelsRelativeToVolts : String(decibelsRelativeToVolts));
  });
  const [captionHorizontal, captionVertical] = polar(ppmAngle(0.9, isFisam), SCALE_RADIUS + 92);
  markup += label(captionHorizontal, captionVertical, 'PGM');
  markup += `</g>`;
  return markup;
}
