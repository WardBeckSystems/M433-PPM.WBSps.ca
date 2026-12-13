/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The display alignment of the PPM in the meter DSP (broadcast alignment: 0 dB PPM = −18 dBFS reference level).
 *
 * Why: one place for the alignment offset. Used by: ppmEnvToDb.ts.
 */

/** The offset from envelope dB to PPM dB, so that the reference level reads 0 dB PPM. */
export const PPM_REF_OFFSET_DB: f64 = 18.465;
