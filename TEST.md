# Test: PPM

The quasi-peak programme meter ballistics (Type I DIN, Type II BBC, Nordic, fast peak) and the PPM faces.

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs PPM.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| [test/check-ppm-recalc.mjs](test/check-ppm-recalc.mjs) | Each of the six presets keeps its attack, its release and its WASM type after `calculateCoefficients` (a VU style or VU ballistics change, a new sample rate) |
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` to a heading |
| The XTM, headless, on ANALYZERS → LOUDNESS | `#visualizerStage .xtm-meter-group` (2), `#visualizerStage .xt-scale` (2). No part goes out of its module. No script error |

Exit 0: each part passed or was skipped. A failure shows the reason below the summary table. The screenshot is in the
scratch folder.

`npx tsc --noEmit -p .` in the XTM checks the types. `npm run build:wasm` in the XTM compiles `assembly/`.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. In the settings, select a PPM standard (Type I, Type II, Scale 2, Scale 3, Nordic, fast). Make sure that the face
   changes.
2. Play tone bursts (TONES → REF TONES, BEEP). Make sure that the attack and the fall follow the standard (Type II falls
   slowly; the fast peak catches short bursts).
3. Select Nordic N9, then change the VU BALLISTICS preset. Stop a 1 kHz burst: the PPM falls 20 dB in 2.0 s (not
   24 dB in 2.8 s).
4. Play 1 kHz at the alignment level. Make sure that the PPM reads its alignment mark.

Last test by hand: no record.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, on each pull request
and each week (two at a time; a 429 counts as a pass). To check the links to other sites, add `--external` to the
command above.
