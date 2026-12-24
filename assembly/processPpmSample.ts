/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * One sample of the quasi-peak PPM (Peak Programme Meter) envelope for the two channels.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: the XTM (Ward-Beck XTM console) assembly/core/processBlock.ts, for each sample.
 */
import { ppmAttackCoefficient, ppmDecayCoefficient, ppmEnvelopeLeft, ppmEnvelopeRight } from "./state";

/** Moves the two quasi-peak envelopes by one sample of rectified, calibrated input: integrate up, decay down. Why: the PPM reading. */
// @ts-ignore: decorator
@inline
export function processPpmSample(rectifiedLeft: f64, rectifiedRight: f64): void {
  if (rectifiedLeft > ppmEnvelopeLeft) {
    ppmEnvelopeLeft += (rectifiedLeft - ppmEnvelopeLeft) * ppmAttackCoefficient;
  } else {
    ppmEnvelopeLeft *= ppmDecayCoefficient;
  }

  if (rectifiedRight > ppmEnvelopeRight) {
    ppmEnvelopeRight += (rectifiedRight - ppmEnvelopeRight) * ppmAttackCoefficient;
  } else {
    ppmEnvelopeRight *= ppmDecayCoefficient;
  }
}
