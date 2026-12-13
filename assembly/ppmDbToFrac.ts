/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Converts PPM dB to the needle fraction.
 *
 * Why: one function per file in the meter DSP. Used by: the XTM's assembly/core/processBlock.ts.
 */

/** Gives the needle fraction of a PPM dB: linear above −12 dB, a compressed tail below. Why: the needle rests just below the scale start. */
// @ts-ignore: decorator
@inline
export function ppmDbToFrac(db: f64): f64 {
  return db >= -12.0 ? (db + 12.0) / 24.0 : -0.12 * (1.0 - Math.pow(10.0, (db + 12.0) / 20.0));
}
