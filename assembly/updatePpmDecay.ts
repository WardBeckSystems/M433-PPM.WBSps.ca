/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Calculates the attack and decay coefficients of the PPM (Peak Programme Meter) for the type and the sample rate.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: setPpmType.ts and the XTM (Ward-Beck
 * XTM console) assembly/core/initDsp.ts.
 */
import { sampleRate } from "../../assembly/core/state";
import { ppmType, ppmAttackCoefficient, ppmDecayCoefficient } from "./state";
import { PPM_TYPE_ONE, PPM_TYPE_ONE_ATTACK_SECONDS, PPM_TYPE_ONE_DECAY_TIME_CONSTANT_SECONDS } from "./standards/typeI_DIN45406";
import { PPM_TYPE_TWO, PPM_TYPE_TWO_ATTACK_SECONDS, PPM_TYPE_TWO_DECAY_TIME_CONSTANT_SECONDS } from "./standards/typeII_BBC_BS4297";
import { PPM_NORDIC_N9, PPM_NORDIC_N9_ATTACK_SECONDS, PPM_NORDIC_N9_DECAY_TIME_CONSTANT_SECONDS } from "./standards/nordicN9";
import { PPM_FAST_DIGITAL, PPM_FAST_DIGITAL_ATTACK_SECONDS, PPM_FAST_DIGITAL_DECAY_TIME_CONSTANT_SECONDS } from "./standards/fastDigitalQP";

/** Sets the quasi-peak attack and decay coefficients of the selected type at the current sample rate (Type II when the type is unknown). Why: each standard has its times. */
export function updatePpmDecay(): void {
  const samplePeriod: f64 = 1.0 / sampleRate;
  let attackSeconds: f64 = PPM_TYPE_TWO_ATTACK_SECONDS;
  let decayTimeConstant: f64 = PPM_TYPE_TWO_DECAY_TIME_CONSTANT_SECONDS; // The default: Type II.

  if (ppmType === PPM_TYPE_ONE) {
    attackSeconds = PPM_TYPE_ONE_ATTACK_SECONDS;
    decayTimeConstant = PPM_TYPE_ONE_DECAY_TIME_CONSTANT_SECONDS;
  } else if (ppmType === PPM_TYPE_TWO) {
    attackSeconds = PPM_TYPE_TWO_ATTACK_SECONDS;
    decayTimeConstant = PPM_TYPE_TWO_DECAY_TIME_CONSTANT_SECONDS;
  } else if (ppmType === PPM_NORDIC_N9) {
    attackSeconds = PPM_NORDIC_N9_ATTACK_SECONDS;
    decayTimeConstant = PPM_NORDIC_N9_DECAY_TIME_CONSTANT_SECONDS;
  } else if (ppmType === PPM_FAST_DIGITAL) {
    attackSeconds = PPM_FAST_DIGITAL_ATTACK_SECONDS;
    decayTimeConstant = PPM_FAST_DIGITAL_DECAY_TIME_CONSTANT_SECONDS;
  }

  ppmAttackCoefficient = 1.0 - Math.exp(-samplePeriod / attackSeconds);
  ppmDecayCoefficient = Math.exp(-samplePeriod / decayTimeConstant);
}
