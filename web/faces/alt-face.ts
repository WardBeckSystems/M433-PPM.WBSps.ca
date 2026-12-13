/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The shared renderer of the classic PPM faces (the standards that are not the default, WBS mode). The needle mapping
 * is the same for all (−12 … +12 dB about the alignment tone). Only the engraving is different, and an AltPpmFace table
 * gives it.
 *
 * Why: one renderer, a small table for each face. Used by: faces/index.ts and the XTM's src/views/xtm-view.ts.
 */
import type { PolarFn, ArcFn } from '../../../src/views/xtm/lib/svg';
import { R } from '../../../src/views/xtm/layout/wbs-layout';
import { ppmAngle } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** The engraving of one classic face. */
export interface AltPpmFace {
  /** The engraved value of the alignment tone (engraved = dB about the tone + offset). */
  offset: number;
  /** The engraved values of the long ticks with numerals. */
  majors: number[];
  /** The engraved values of the short ticks. */
  minors: number[];
  /** The engraved value from which the ticks and the band are red. */
  redFrom: number;
  /** The caption in the face. */
  caption: string;
  /** Gives the numeral of an engraved value. */
  fmt: (L: number) => string;
}

/** The red of the classic faces. */
const RED = '#ef4444';

/** Gives the SVG of a classic face: the red band, the ticks, the numerals and the caption. */
export function renderAltPpmFace(f: AltPpmFace, P: PolarFn, arc: ArcFn, ink: string, isFisam: boolean): string {
  const q = (d: number) => ppmAngle((d + 12) / 24, isFisam);
  const red = RED;
  const dOf = (L: number) => L - f.offset;           // The engraved value → dB about the tone.
  let s = arc(q(dOf(f.redFrom)), q(12), R + 8, 16, red);
  for (const L of f.minors) {
    const d = dOf(L); if (d < -12 || d > 12) continue;
    s += tickLine(P, q(d), R, R + 14, L >= f.redFrom ? red : ink, 4);
  }
  for (const L of f.majors) {
    const d = dOf(L); if (d < -12 || d > 12) continue;
    const col = L >= f.redFrom ? red : ink;
    s += tickLine(P, q(d), R, R + 24, col, 4);
    const [tx, ty] = P(q(d), R + 48);
    s += `<text x="${tx.toFixed(1)}" y="${(ty + 8).toFixed(1)}" font-size="${f.fmt(L).length > 3 ? 22 : 26}" font-weight="700" text-anchor="middle" fill="${col}">${f.fmt(L)}</text>`;
  }
  const [cx0, cy0] = P(0, R - 70);
  s += `<text x="${cx0.toFixed(1)}" y="${cy0.toFixed(1)}" font-size="18" font-weight="800" letter-spacing="2" text-anchor="middle" fill="${ink}" opacity="0.8">${f.caption}</text>`;
  return s;
}
