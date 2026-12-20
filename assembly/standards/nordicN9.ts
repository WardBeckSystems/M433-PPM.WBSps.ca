/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the Nordic N9 PPM (Peak Programme Meter) (IEC (International Electrotechnical Commission) 60268-10
 * Type I): 5 milliseconds attack, −20 decibels in 2.0 seconds.
 *
 * Why: one file for each standard. Used by: updatePpmDecay.ts, and setPpmType.ts and state.ts for the type numbers.
 */
/** The type number. */
export const PPM_NORDIC_N9: i32 = 3;
/** The attack (integration) time, in seconds. */
export const PPM_NORDIC_N9_ATTACK_SECONDS: f64 = 0.005;
/** The decay time constant τ, in seconds (−20 decibels takes τ · the natural logarithm of 10). */
export const PPM_NORDIC_N9_DECAY_TIME_CONSTANT_SECONDS: f64 = 2.0 / 2.302585092994046;
