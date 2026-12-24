/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM (Peak Programme Meter) BALLISTICS selector: it sets the standard of the audio engine and the PPM face (view.ppmStandard).
 *
 * Why: the face and the ballistics change together. Used by: the XTM (Ward-Beck XTM console) src/app.ts.
 */

import { type AppContext, saveApplicationConfiguration } from '../../../src/app/app-context';
import type { DrawerControls } from '../../../src/app/dom-refs';

/** Sets the selector from the stored preset and connects its change. Why: app.ts calls it once at start. */
export function initialisePpmStandard(appContext: AppContext, controls: DrawerControls): void {
  const { audio, view } = appContext;
  const { selectPpmBallistics } = controls;
  if (!selectPpmBallistics) return;

  selectPpmBallistics.value = audio.ppmBallisticPreset || 'type2';
  // only a face drawn with another standard is drawn again (XTM#237: each launch drew the face twice)
  if (view.ppmStandard !== selectPpmBallistics.value) {
    view.ppmStandard = selectPpmBallistics.value;
    view.isBuilt = false;
  }
  selectPpmBallistics.addEventListener('change', (changeEvent: any) => {
    audio.setPpmType(changeEvent.target.value);
    view.ppmStandard = changeEvent.target.value;   // The PPM face follows the selected standard.
    view.isBuilt = false;
    saveApplicationConfiguration(appContext);
  });
}
