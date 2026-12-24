/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The shared renderer of the classic PPM (Peak Programme Meter) faces (the standards that are not the default, WBS
 * (Ward-Beck Systems) mode). The needle mapping is the same for all (−12 … +12 decibels about the alignment tone). Only the engraving is different, and an AlternatePpmFace table
 * gives it.
 *
 * Why: one renderer, a small table for each face. Used by: faces/index.ts and the XTM (Ward-Beck XTM console)
 * src/views/xtm-view.ts.
 */
import type { PolarFunction, ArcFunction } from '../../../src/views/xtm/lib/svg';
import { SCALE_RADIUS } from '../../../src/views/xtm/layout/wbs-layout';
import { ppmAngle } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** The engraving of one classic face. */
export interface AlternatePpmFace {
  /** The engraved value of the alignment tone (engraved = decibels about the tone + offset). */
  offset: number;
  /** The engraved values of the long ticks with numerals. */
  majors: number[];
  /** The engraved values of the short ticks. */
  minors: number[];
  /** The engraved value from which the ticks and the band are red. */
  redFrom: number;
  /** The caption in the face. */
  caption: string;
  /** Formats the numeral of an engraved value (held as `fmt`: the faces are in the launch script). */
  fmt: (engraved: number) => string;
}

/** The red of the classic faces. */
const RED = '#ef4444';

/** Gives the SVG (Scalable Vector Graphics) of a classic face: the red band, the ticks, the numerals and the caption. */
export function renderAlternatePpmFace(face: AlternatePpmFace, polar: PolarFunction, arc: ArcFunction, ink: string, isFisam: boolean): string {
  const angleOf = (decibelsAboutTone: number) => ppmAngle((decibelsAboutTone + 12) / 24, isFisam);
  const red = RED;
  const aboutTone = (engraved: number) => engraved - face.offset;           // The engraved value → decibels about the tone.
  let engraving = arc(angleOf(aboutTone(face.redFrom)), angleOf(12), SCALE_RADIUS + 8, 16, red);
  for (const engraved of face.minors) {
    const decibels = aboutTone(engraved); if (decibels < -12 || decibels > 12) continue;
    engraving += tickLine(polar, angleOf(decibels), SCALE_RADIUS, SCALE_RADIUS + 14, engraved >= face.redFrom ? red : ink, 4);
  }
  for (const engraved of face.majors) {
    const decibels = aboutTone(engraved); if (decibels < -12 || decibels > 12) continue;
    const colour = engraved >= face.redFrom ? red : ink;
    engraving += tickLine(polar, angleOf(decibels), SCALE_RADIUS, SCALE_RADIUS + 24, colour, 4);
    const [figureHorizontal, figureVertical] = polar(angleOf(decibels), SCALE_RADIUS + 48);
    engraving += `<text x="${figureHorizontal.toFixed(1)}" y="${(figureVertical + 8).toFixed(1)}" font-size="${face.fmt(engraved).length > 3 ? 22 : 26}" font-weight="700" text-anchor="middle" fill="${colour}">${face.fmt(engraved)}</text>`;
  }
  const [captionHorizontal, captionVertical] = polar(0, SCALE_RADIUS - 70);
  engraving += `<text x="${captionHorizontal.toFixed(1)}" y="${captionVertical.toFixed(1)}" font-size="18" font-weight="800" letter-spacing="2" text-anchor="middle" fill="${ink}" opacity="0.8">${face.caption}</text>`;
  return engraving;
}
