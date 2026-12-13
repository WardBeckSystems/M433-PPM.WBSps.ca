/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the PPM Type I (DIN 45406): 10 ms attack, −20 dB in 1.5 s.
 *
 * Why: one file for each standard. Used by: updatePpmDecay.ts, and setPpmType.ts and state.ts for the type numbers.
 */
/** The type number. */
export const PPM_TYPE_I: i32 = 1;
/** The attack (integration) time, in s. */
export const PPM_TYPE_I_ATTACK_S: f64 = 0.010;
/** The decay time constant τ, in s (−20 dB takes τ · ln 10). */
export const PPM_TYPE_I_TAU_DEC_S: f64 = 1.5 / 2.302585092994046;
