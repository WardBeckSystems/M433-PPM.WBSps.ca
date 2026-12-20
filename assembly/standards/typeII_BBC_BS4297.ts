/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the PPM (Peak Programme Meter) Type II (BBC (British Broadcasting Corporation) BS (British Standard)
 * 4297 / IEC (International Electrotechnical Commission) 60268-10): 10 milliseconds attack, −24 decibels in 2.8 seconds.
 *
 * Why: one file for each standard. Used by: updatePpmDecay.ts, and setPpmType.ts and state.ts for the type numbers.
 */
/** The type number. */
export const PPM_TYPE_TWO: i32 = 2;
/** The attack (integration) time, in seconds. */
export const PPM_TYPE_TWO_ATTACK_SECONDS: f64 = 0.010;
/** The decay time constant τ, in seconds (−20 decibels takes τ · the natural logarithm of 10). */
export const PPM_TYPE_TWO_DECAY_TIME_CONSTANT_SECONDS: f64 = (20.0 * 2.8) / (24.0 * 2.302585092994046);
