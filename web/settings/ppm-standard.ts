/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The PPM BALLISTICS selector: it sets the standard of the audio engine and the PPM face (view.ppmStandard).
 *
 * Why: the face and the ballistics change together. Used by: the XTM's src/app.ts.
 */

import { type AppContext, saveAppConfig } from '../../../src/app/app-context';
import type { DrawerControls } from '../../../src/app/dom-refs';

/** Sets the selector from the stored preset and connects its change. Why: app.ts calls it once at start. */
export function initPpmStandard(ctx: AppContext, refs: DrawerControls): void {
  const { audio, view } = ctx;
  const { selectPpmBallistics } = refs;
  if (!selectPpmBallistics) return;

  selectPpmBallistics.value = audio.ppmBallisticPreset || 'type2';
  view.ppmStandard = selectPpmBallistics.value;
  view.isBuilt = false;
  selectPpmBallistics.addEventListener('change', (e: any) => {
    audio.setPpmType(e.target.value);
    view.ppmStandard = e.target.value;   // The PPM face follows the selected standard.
    view.isBuilt = false;
    saveAppConfig(ctx);
  });
}
