/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * One sample of the quasi-peak PPM envelope for the two channels.
 *
 * Why: one function per file in the meter DSP. Used by: the XTM's assembly/core/processBlock.ts, for each sample.
 */
import { ppmAttCoeff, ppmDecCoeff, ppm_env_L, ppm_env_R } from "./state";

/** Moves the two quasi-peak envelopes by one sample of rectified, calibrated input: integrate up, decay down. Why: the PPM reading. */
// @ts-ignore: decorator
@inline
export function processPpmSample(rA: f64, rB: f64): void {
  if (rA > ppm_env_L) {
    ppm_env_L += (rA - ppm_env_L) * ppmAttCoeff;
  } else {
    ppm_env_L *= ppmDecCoeff;
  }

  if (rB > ppm_env_R) {
    ppm_env_R += (rB - ppm_env_R) * ppmAttCoeff;
  } else {
    ppm_env_R *= ppmDecCoeff;
  }
}
