/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM (quasi-peak) ballistic standards:
 * - 1: DIN 45406 (10 ms attack, 1500 ms release: −20 dB in 1.5 s).
 * - 2: BBC BS 4297 / IEC 60268-10 (10 ms attack, 2800 ms release: −24 dB in 2.8 s); also M433/M434 Scale 2 and 3.
 * - 3: Nordic N9 (5 ms attack, 2000 ms release: −20 dB in 2.0 s).
 * - 4: fast digital quasi-peak (1 ms attack, 1000 ms release: −20 dB in 1.0 s).
 *
 * Why: the JavaScript PPM and the selector use the same table as assembly/standards/. Used by: ballistics/ppm.ts and
 * the XTM's src/audio/audio-engine.ts (PpmTypeInput).
 */

/** A PPM type as a number or as a preset key. */
export type PpmTypeInput = 1 | 2 | 3 | 4 | 'type1' | 'type2' | 'scale2' | 'scale3' | 'nordic' | 'fast_peak';
/** The preset keys of the PPM BALLISTICS selector. */
export type PpmPresetKey = 'type1' | 'type2' | 'scale2' | 'scale3' | 'nordic' | 'fast_peak';

/** One standard: its type number (for the WASM), its key, and its attack and decay time constants. */
export interface PpmStandard {
  num: 1 | 2 | 3 | 4;
  key: PpmPresetKey;
  /** The integration (attack) time constant, in s. */
  attack: number;
  /** The exponential release time constant, in s. */
  tauDecay: number;
}

/** Type I, DIN 45406. */
export const PPM_TYPE1_DIN: PpmStandard = { num: 1, key: 'type1', attack: 0.010, tauDecay: 1.5 / Math.LN10 };
/** Type II, BBC BS 4297. */
export const PPM_TYPE2_BBC: PpmStandard = { num: 2, key: 'type2', attack: 0.010, tauDecay: (20.0 * 2.8) / (24.0 * Math.LN10) };
/** M433/M434 Scale 2 (the Type II ballistics). */
export const PPM_SCALE2: PpmStandard = { num: 2, key: 'scale2', attack: 0.010, tauDecay: (20.0 * 2.8) / (24.0 * Math.LN10) };
/** M433/M434 Scale 3 (the Type II ballistics). */
export const PPM_SCALE3: PpmStandard = { num: 2, key: 'scale3', attack: 0.010, tauDecay: (20.0 * 2.8) / (24.0 * Math.LN10) };
/** Nordic N9. */
export const PPM_NORDIC: PpmStandard = { num: 3, key: 'nordic', attack: 0.005, tauDecay: 2.0 / Math.LN10 };
/** The fast digital quasi-peak. */
export const PPM_FAST_PEAK: PpmStandard = { num: 4, key: 'fast_peak', attack: 0.001, tauDecay: 1.0 / Math.LN10 };

/** All the standards, in the selector's order. Why: findPpmStandard searches it. */
export const PPM_STANDARDS: readonly PpmStandard[] = [PPM_TYPE1_DIN, PPM_TYPE2_BBC, PPM_SCALE2, PPM_SCALE3, PPM_NORDIC, PPM_FAST_PEAK];

/** Gives the standard of a type number or key, or null when it is not known. */
export function findPpmStandard(type: PpmTypeInput): PpmStandard | null {
  for (const std of PPM_STANDARDS) {
    if (type === std.num || type === std.key) return std;
  }
  return null;
}

/** The reference alignment offset: 0 dB PPM = −18 dBFS. Why: the same as assembly/constants.ts. */
export const PPM_REF_OFFSET_DB = 18.465;
