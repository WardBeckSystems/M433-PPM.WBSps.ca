/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Sets the PPM (Peak Programme Meter) standard of the meter DSP.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: assembly/index.ts in the XTM (Ward-Beck
 * XTM console) (exported to the page, which
 * calls it from web/ballistics/ppm.ts).
 */
import { ppmType } from "./state";
import { updatePpmDecay } from "./updatePpmDecay";
import { PPM_TYPE_ONE } from "./standards/typeI_DIN45406";
import { PPM_TYPE_TWO } from "./standards/typeII_BBC_BS4297";
import { PPM_FAST_DIGITAL } from "./standards/fastDigitalQP";

/** Sets the PPM type (1 … 4; any other value: Type II) and calculates its coefficients. Why: the PPM BALLISTICS selector. */
export function setPpmType(type: i32): void {
  ppmType = (type >= PPM_TYPE_ONE && type <= PPM_FAST_DIGITAL) ? type : PPM_TYPE_TWO;
  updatePpmDecay();
}
