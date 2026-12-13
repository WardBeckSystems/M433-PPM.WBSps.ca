/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The Ward-Beck Systems M433/M434 peak programme meter faces (DA91001/SCALE2-3, p. 3-2):
 * - Fig. 1-2 METER SCALE 2: reference −8 with a yellow marker 0 … +6.
 * - Fig. 1-3 METER SCALE 3: reference −8 (a clean scale, no highlight).
 * The scale is −20 … +4 dB (major divisions each 4 dB, intermediate ticks each 2 dB). In Scale 2, the yellow overload
 * warning marker is 0 … +6 dB. The scale and calibration math is in the XTM's src/views/xtm/lib/scale-math.ts.
 *
 * Why: the default PPM face of the WBS themes. Used by: faces/index.ts.
 */
import type { FaceCtx } from '../../../src/views/xtm/faces/face-types';
import { R } from '../../../src/views/xtm/layout/wbs-layout';
import {
  WBS_M433_MAJOR_TICKS,
  WBS_M433_MINOR_TICKS,
  WBS_M433_REF_DB,
  WBS_M433_WARN_START_DB,
  WBS_M433_WARN_END_DB,
  wbsPpmDialAngle,
  wbsPpmDialDbToFrac,
  ppmAngle
} from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** The yellow of the warning marker. */
const WARN = '#facc15';

/** Gives the SVG of Fig. 1-2 METER SCALE 2: reference −8 with a yellow marker 0 … +6, and the 'R' and 'dB' legends under −8. */
export function renderWbsScale2Face(ctx: FaceCtx, isBlackPpm: boolean): string {
  const { P, arc, ink } = ctx;
  const isFisam = ctx.isFisam ?? ctx.isSifam ?? false;
  let s = '';

  // 1. The arc extension from +4 dB to +6 dB.
  s += arc(ppmAngle(1, isFisam), wbsPpmDialAngle(WBS_M433_WARN_END_DB, isFisam), R, 4, ink);

  // 2. The yellow warning marker band from 0 dB to +6 dB.
  const a0 = wbsPpmDialAngle(WBS_M433_WARN_START_DB, isFisam);
  const a6 = wbsPpmDialAngle(WBS_M433_WARN_END_DB, isFisam);
  s += arc(a0, a6, R + 8, 16, WARN);

  // 3. The intermediate ticks (each 2 dB).
  WBS_M433_MINOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    if (d === 2) {
      // In the yellow band: a black tick, for high contrast.
      s += tickLine(P, a, R, R + 14, isBlackPpm ? '#141517' : ink, 2.8);
    } else {
      s += tickLine(P, a, R, R + 14, ink, 2.8);
    }
  });

  // 4. The major ticks.
  WBS_M433_MAJOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    if (d === WBS_M433_REF_DB) {
      // A longer reference tick that points down to 'R' and 'dB'.
      s += tickLine(P, a, R - 14, R + 24, ink, 4);
    } else if (d === 0 || d === 4) {
      // In the yellow band.
      s += tickLine(P, a, R, R + 16, isBlackPpm ? '#141517' : ink, 4);
      s += tickLine(P, a, R + 16, R + 24, isBlackPpm ? WARN : ink, 4);
    } else {
      s += tickLine(P, a, R, R + 24, ink, 4);
    }
  });

  // The +6 dB end tick.
  s += tickLine(P, a6, R, R + 16, isBlackPpm ? '#141517' : ink, 4);
  s += tickLine(P, a6, R + 16, R + 20, isBlackPpm ? WARN : ink, 4);

  // 5. The major numerals: −20, −16, −12, −8, −4, 0, +4.
  WBS_M433_MAJOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    const [tx, ty] = P(a, R + 48);
    const col = (d >= 0 && isBlackPpm) ? WARN : ink;
    const lbl = d > 0 ? '+' + d : String(d);
    s += `<text x="${tx.toFixed(1)}" y="${(ty + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="${col}">${lbl}</text>`;
  });

  // 6. The 'R' (reference) and 'dB' legends below the −8 tick.
  const [rx, ry] = P(0, R - 34);
  s += `<text x="${rx.toFixed(1)}" y="${(ry + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="22" font-weight="700" text-anchor="middle" fill="${ink}">R</text>`;
  const [dbx, dby] = P(0, R - 60);
  s += `<text x="${dbx.toFixed(1)}" y="${(dby + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${ink}">dB</text>`;

  return s;
}

/** Gives the SVG of Fig. 1-3 METER SCALE 3: reference −8, a clean scale with no highlight, and the 'dB' legend under −8. */
export function renderWbsScale3Face(ctx: FaceCtx): string {
  const { P, ink } = ctx;
  const isFisam = ctx.isFisam ?? ctx.isSifam ?? false;
  let s = '';

  // 1. The intermediate ticks (each 2 dB).
  WBS_M433_MINOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    s += tickLine(P, a, R, R + 14, ink, 2.8);
  });

  // 2. The major ticks.
  WBS_M433_MAJOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    if (d === WBS_M433_REF_DB) {
      // A longer reference tick that points down to 'dB'.
      s += tickLine(P, a, R - 20, R + 24, ink, 4);
    } else {
      s += tickLine(P, a, R, R + 24, ink, 4);
    }
  });

  // 3. The major numerals: −20, −16, −12, −8, −4, 0, +4.
  WBS_M433_MAJOR_TICKS.forEach(d => {
    const a = wbsPpmDialAngle(d, isFisam);
    const [tx, ty] = P(a, R + 48);
    const lbl = d > 0 ? '+' + d : String(d);
    s += `<text x="${tx.toFixed(1)}" y="${(ty + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="${ink}">${lbl}</text>`;
  });

  // 4. The 'dB' legend below the −8 tick.
  const [dbx, dby] = P(0, R - 44);
  s += `<text x="${dbx.toFixed(1)}" y="${(dby + 8).toFixed(1)}" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${ink}">dB</text>`;

  return s;
}

/** Gives the SVG of the default WBS PPM face (Scale 2). Why: the same as renderWbsScale2Face; no code in the XTM calls it now. */
export function renderWbsType2Face(ctx: FaceCtx, isBlackPpm: boolean): string {
  return renderWbsScale2Face(ctx, isBlackPpm);
}
