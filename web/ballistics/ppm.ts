/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM (Peak Programme Meter) peak ballistics in JavaScript (IEC (International Electrotechnical Commission) 60268-10
 * quasi-peak): the coefficients, the envelope follower for each sample, and the conversion to the scale.
 *
 * Why: the PPM when the WASM (WebAssembly) is not loaded, and the setting that changes the standard in the JavaScript
 * and in the WASM. Used by: the XTM (Ward-Beck XTM console) src/audio/audio-engine.ts, src/audio/engine/coefficients.ts
 * and js-levels.ts.
 */

import type { XtmAudioEngine } from '../../../src/audio/audio-engine';
import type { PpmStateChannel } from '../../../src/audio/engine/types';
import {
  PPM_REFERENCE_OFFSET_DECIBELS,
  PPM_TYPE2_BBC,
  findPpmStandard,
  type PpmStandard,
  type PpmTypeInput
} from './ppm-standards';

/**
 * Sets the JavaScript coefficients and the WASM type of one standard.
 * Why: calculateCoefficients and the PPM BALLISTICS selector use the same code, so a sample rate change or a VU (Volume
 * Unit) change keeps Nordic and fast peak (PPM#1).
 */
function applyStandard(engine: XtmAudioEngine, standard: PpmStandard, sampleRate: number): void {
  engine.ppmType = standard.typeNumber;
  engine.ppmAttack = standard.attack;
  engine.ppmAttackCoefficient = 1.0 - Math.exp(-1.0 / (standard.attack * sampleRate));
  engine.ppmDecayCoefficient = Math.exp(-1.0 / (standard.decayTimeConstant * sampleRate));
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setPpmType(standard.typeNumber);
  }
}

/** Sets the PPM coefficients of the selected preset again for calculateCoefficients. Why: a sample rate change, a VU style or a VU ballistics change. */
export function computeDefaultPpmCoefficients(engine: XtmAudioEngine, sampleRate: number): void {
  const standard = findPpmStandard(engine.ppmBallisticPreset as PpmTypeInput) ?? PPM_TYPE2_BBC;
  applyStandard(engine, standard, sampleRate);
}

/** Sets the PPM ballistics of a standard (see ppm-standards.ts for the four standards) in the JavaScript and in the WASM. Why: the PPM BALLISTICS selector. */
export function setPpmType(engine: XtmAudioEngine, type: PpmTypeInput): void {
  const standard = findPpmStandard(type) ?? PPM_TYPE2_BBC;
  engine.ppmBallisticPreset = standard.key;
  const sampleRate = engine.audioContext ? engine.audioContext.sampleRate : 48000;
  applyStandard(engine, standard, sampleRate);
}

/** Moves the quasi-peak envelope by one rectified sample: integrate up, decay down. */
export function ppmStep(engine: XtmAudioEngine, state: PpmStateChannel, rectified: number): void {
  if (rectified > state.envelope) {
    state.envelope += (rectified - state.envelope) * engine.ppmAttackCoefficient;
  } else {
    state.envelope *= engine.ppmDecayCoefficient;
  }
}

/** Gives the calibrated PPM decibels of an envelope (0 decibels PPM = −18 dBFS (decibels relative to full scale)) plus the SENS trim; −Infinity for silence. */
export function ppmEnvelopeToDecibels(envelope: number, trim: number): number {
  return envelope > 1e-6 ? 20 * Math.log10(envelope) + PPM_REFERENCE_OFFSET_DECIBELS + trim : -Infinity;
}

/** Gives the scale fraction of a PPM level in decibels (−12 … +12 → 0 … 1, with a compressed tail below). Why: the needle position. */
export function ppmDecibelsToFraction(ppmDecibels: number): number {
  return ppmDecibels >= -12 ? (ppmDecibels + 12) / 24 : -0.12 * (1 - Math.pow(10, (ppmDecibels + 12) / 20));
}
