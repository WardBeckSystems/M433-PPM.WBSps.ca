/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Converts the PPM envelope to PPM dB.
 *
 * Why: one function per file in the meter DSP. Used by: the XTM's assembly/core/processBlock.ts.
 */
import { peakSensTrim } from "../../assembly/core/state";
import { PPM_REF_OFFSET_DB } from "./constants";

/** Gives the PPM dB of an envelope (0 dB PPM = −18 dBFS reference level), with the peak trim; −120 for silence. Why: the PPM reading. */
// @ts-ignore: decorator
@inline
export function ppmEnvToDb(env: f64): f64 {
  return env > 1e-6 ? 20.0 * Math.log10(env) + PPM_REF_OFFSET_DB + peakSensTrim : -120.0;
}
