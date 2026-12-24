/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Converts the PPM (Peak Programme Meter) envelope to PPM decibels.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: the XTM (Ward-Beck XTM console) assembly/core/processBlock.ts.
 */
import { peakSensTrim } from "../../assembly/core/state";
import { PPM_REFERENCE_OFFSET_DECIBELS } from "./constants";

/** Gives the PPM decibels of an envelope (0 decibels PPM = −18 dBFS reference level), with the peak trim; −120 for silence. Why: the PPM reading. */
// @ts-ignore: decorator
@inline
export function ppmEnvelopeToDecibels(envelope: f64): f64 {
  return envelope > 1e-6 ? 20.0 * Math.log10(envelope) + PPM_REFERENCE_OFFSET_DECIBELS + peakSensTrim : -120.0;
}
