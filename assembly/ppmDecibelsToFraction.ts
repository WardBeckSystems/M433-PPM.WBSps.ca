/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Converts PPM (Peak Programme Meter) decibels to the needle fraction.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: the XTM (Ward-Beck XTM console) assembly/core/processBlock.ts.
 */

/** Gives the needle fraction of a PPM level in decibels: linear above −12 decibels, a compressed tail below. Why: the needle rests just below the scale start. */
// @ts-ignore: decorator
@inline
export function ppmDecibelsToFraction(decibels: f64): f64 {
  return decibels >= -12.0 ? (decibels + 12.0) / 24.0 : -0.12 * (1.0 - Math.pow(10.0, (decibels + 12.0) / 20.0));
}
