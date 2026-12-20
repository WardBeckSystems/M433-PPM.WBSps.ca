/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The state of the PPM (Peak Programme Meter) ballistics (IEC (International Electrotechnical Commission) 60268-10 /
 * DIN (Deutsches Institut für Normung) 45406 / BBC (British Broadcasting Corporation) BS (British Standard) 4297): the type, the coefficients and the
 * envelope of each channel.
 *
 * Why: the DSP (Digital Signal Processing) state is in globals, separate from the functions. Used by: the other files
 * in assembly/ and the XTM (Ward-Beck XTM console) assembly/core/processBlock.ts (it reads the envelopes, so
 * `ppm_env_L` and `ppm_env_R` keep their names).
 */
import { PPM_TYPE_TWO } from "./standards/typeII_BBC_BS4297";

/** The PPM type: 1 = Type I (DIN 45406), 2 = Type II (BBC BS 4297), 3 = Nordic N9, 4 = fast digital. */
export let ppmType: i32 = PPM_TYPE_TWO;
/** The attack (integration) coefficient. */
export let ppmAttackCoefficient: f64 = 0.0;
/** The decay coefficient for each sample. */
export let ppmDecayCoefficient: f64 = 0.0;
/** The envelope of the left and right channels (the names stay: the XTM assembly reads them). */
export let ppm_env_L: f64 = 0.0;
export let ppm_env_R: f64 = 0.0;
