/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the PPM (Peak Programme Meter) Type I (DIN (Deutsches Institut für Normung) 45406): 10 milliseconds
 * attack, −20 decibels in 1.5 seconds.
 *
 * Why: one file for each standard. Used by: updatePpmDecay.ts, and setPpmType.ts and state.ts for the type numbers.
 */
/** The type number. */
export const PPM_TYPE_ONE: i32 = 1;
/** The attack (integration) time, in seconds. */
export const PPM_TYPE_ONE_ATTACK_SECONDS: f64 = 0.010;
/** The decay time constant τ, in seconds (−20 decibels takes τ · the natural logarithm of 10). */
export const PPM_TYPE_ONE_DECAY_TIME_CONSTANT_SECONDS: f64 = 1.5 / 2.302585092994046;
