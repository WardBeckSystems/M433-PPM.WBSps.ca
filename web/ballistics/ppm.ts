/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM peak ballistics in JavaScript (IEC 60268-10 quasi-peak): the coefficients, the envelope follower for each
 * sample, and the conversion to the scale.
 *
 * Why: the PPM when the WASM is not loaded, and the setting that changes the standard in the JS and in the WASM.
 * Used by: the XTM's src/audio/audio-engine.ts, src/audio/engine/coefficients.ts and js-levels.ts.
 */

import type { XtmAudioEngine } from '../../../src/audio/audio-engine';
import type { PpmStateChannel } from '../../../src/audio/engine/types';
import {
  PPM_REF_OFFSET_DB,
  PPM_TYPE2_BBC,
  findPpmStandard,
  type PpmStandard,
  type PpmTypeInput
} from './ppm-standards';

/**
 * Sets the JS coefficients and the WASM type of one standard.
 * Why: calculateCoefficients and the PPM BALLISTICS selector use the same code, so a sample rate change or a VU
 * change keeps Nordic and fast peak (PPM#1).
 */
function applyStandard(engine: XtmAudioEngine, std: PpmStandard, fs: number): void {
  engine.ppmType = std.num;
  engine.ppmAttack = std.attack;
  engine.ppmAttCoeff = 1.0 - Math.exp(-1.0 / (std.attack * fs));
  engine.ppmDecCoeff = Math.exp(-1.0 / (std.tauDecay * fs));
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setPpmType(std.num);
  }
}

/** Sets the PPM coefficients of the selected preset again for calculateCoefficients. Why: a sample rate change, a VU style or a VU ballistics change. */
export function computeDefaultPpmCoefficients(engine: XtmAudioEngine, fs: number): void {
  const std = findPpmStandard(engine.ppmBallisticPreset as PpmTypeInput) ?? PPM_TYPE2_BBC;
  applyStandard(engine, std, fs);
}

/** Sets the PPM ballistics of a standard (see ppm-standards.ts for the four standards) in the JS and in the WASM. Why: the PPM BALLISTICS selector. */
export function setPpmType(engine: XtmAudioEngine, type: PpmTypeInput): void {
  const std = findPpmStandard(type) ?? PPM_TYPE2_BBC;
  engine.ppmBallisticPreset = std.key;
  const fs = engine.ctx ? engine.ctx.sampleRate : 48000;
  applyStandard(engine, std, fs);
}

/** Moves the quasi-peak envelope by one rectified sample: integrate up, decay down. */
export function ppmStep(engine: XtmAudioEngine, st: PpmStateChannel, r: number): void {
  if (r > st.env) {
    st.env += (r - st.env) * engine.ppmAttCoeff;
  } else {
    st.env *= engine.ppmDecCoeff;
  }
}

/** Gives the calibrated PPM dB of an envelope (0 dB PPM = −18 dBFS) plus the SENS trim; −Infinity for silence. */
export function ppmEnvToDb(env: number, trim: number): number {
  return env > 1e-6 ? 20 * Math.log10(env) + PPM_REF_OFFSET_DB + trim : -Infinity;
}

/** Gives the scale fraction of a PPM dB (−12 … +12 → 0 … 1, with a compressed tail below). Why: the needle position. */
export function ppmDbToFrac(ppmDb: number): number {
  return ppmDb >= -12 ? (ppmDb + 12) / 24 : -0.12 * (1 - Math.pow(10, (ppmDb + 12) / 20));
}
