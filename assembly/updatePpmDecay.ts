/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Calculates the attack and decay coefficients of the PPM for the type and the sample rate.
 *
 * Why: one function per file in the meter DSP. Used by: setPpmType.ts and the XTM's assembly/core/initDsp.ts.
 */
import { sampleRate } from "../../assembly/core/state";
import { ppmType, ppmAttCoeff, ppmDecCoeff } from "./state";
import { PPM_TYPE_I, PPM_TYPE_I_ATTACK_S, PPM_TYPE_I_TAU_DEC_S } from "./standards/typeI_DIN45406";
import { PPM_TYPE_II, PPM_TYPE_II_ATTACK_S, PPM_TYPE_II_TAU_DEC_S } from "./standards/typeII_BBC_BS4297";
import { PPM_NORDIC_N9, PPM_NORDIC_N9_ATTACK_S, PPM_NORDIC_N9_TAU_DEC_S } from "./standards/nordicN9";
import { PPM_FAST_DIGITAL, PPM_FAST_DIGITAL_ATTACK_S, PPM_FAST_DIGITAL_TAU_DEC_S } from "./standards/fastDigitalQP";

/** Sets the quasi-peak attack and decay coefficients of the selected type at the current sample rate (Type II when the type is unknown). Why: each standard has its times. */
export function updatePpmDecay(): void {
  const dt: f64 = 1.0 / sampleRate;
  let attMs: f64 = PPM_TYPE_II_ATTACK_S;
  let tauDec: f64 = PPM_TYPE_II_TAU_DEC_S; // The default: Type II.

  if (ppmType === PPM_TYPE_I) {
    attMs = PPM_TYPE_I_ATTACK_S;
    tauDec = PPM_TYPE_I_TAU_DEC_S;
  } else if (ppmType === PPM_TYPE_II) {
    attMs = PPM_TYPE_II_ATTACK_S;
    tauDec = PPM_TYPE_II_TAU_DEC_S;
  } else if (ppmType === PPM_NORDIC_N9) {
    attMs = PPM_NORDIC_N9_ATTACK_S;
    tauDec = PPM_NORDIC_N9_TAU_DEC_S;
  } else if (ppmType === PPM_FAST_DIGITAL) {
    attMs = PPM_FAST_DIGITAL_ATTACK_S;
    tauDec = PPM_FAST_DIGITAL_TAU_DEC_S;
  }

  ppmAttCoeff = 1.0 - Math.exp(-dt / attMs);
  ppmDecCoeff = Math.exp(-dt / tauDec);
}
