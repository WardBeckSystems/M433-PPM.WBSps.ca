/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The display alignment of the PPM (Peak Programme Meter) in the meter DSP (Digital Signal Processing) (broadcast alignment: 0 decibels PPM = −18 dBFS (decibels relative to full
 * scale) reference level).
 *
 * Why: one place for the alignment offset. Used by: ppmEnvelopeToDecibels.ts.
 */

/** The offset from envelope decibels to PPM decibels, so that the reference level reads 0 decibels PPM. */
export const PPM_REFERENCE_OFFSET_DECIBELS: f64 = 18.465;
