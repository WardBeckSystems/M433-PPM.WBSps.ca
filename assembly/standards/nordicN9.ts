/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the Nordic N9 PPM (IEC 60268-10 Type I): 5 ms attack, −20 dB in 2.0 s.
 *
 * Why: one file for each standard. Used by: updatePpmDecay.ts, and setPpmType.ts and state.ts for the type numbers.
 */
/** The type number. */
export const PPM_NORDIC_N9: i32 = 3;
/** The attack (integration) time, in s. */
export const PPM_NORDIC_N9_ATTACK_S: f64 = 0.005;
/** The decay time constant τ, in s (−20 dB takes τ · ln 10). */
export const PPM_NORDIC_N9_TAU_DEC_S: f64 = 2.0 / 2.302585092994046;
