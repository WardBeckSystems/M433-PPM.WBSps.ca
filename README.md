# M433-PPM.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M433 Peak Program Meter** | SHORT PEAKS OF LEFT AND RIGHT | [#loudness](https://xtm.wbsps.ca/#loudness) | [M433](https://github.com/WardBeckSystems/MODULES.METER.M433-Peak-Program-Meter) | [assembly](https://github.com/WardBeckSystems/M433-PPM.WBSps.ca/tree/main/assembly) |
<!-- /made:top -->

The **PPM** (Peak Programme Meter) of the Ward-Beck XTM is the dark needle meter. Its model is the Ward-Beck **M433**
Peak Program Meter. It shows short peaks that a VU (Volume Unit) meter is too slow to show.

This repository holds the quasi-peak ballistics: the attack, the decay and the conversion to dB. There is one file for
each standard in `assembly/standards/`: Type I (DIN 45406), Type II (BBC, BS 4297), Nordic N9 and a fast digital
quasi-peak.

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### M433 Peak Program Meter

#### What it is for

The M433 shows the peaks of the sound. Use it to keep short, loud sounds below the level that a transmitter or a recorder can take.

#### How it works

There are two dials above the buckets, one for each channel. The needle rises in 10 ms and falls slowly, 24 dB in 2.8 s, so your eye can read each peak. 0 dB on the scale is −18 dBFS. The dials read the selected input after the DR knob. The M405 beside it shows the average of the same sound.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Channel A dial** | Above the buckets, on the top part of the console. Shows the peaks of the left channel from −20 to +4 dB. |
| 2 | **Channel B dial** | Above the buckets, on the top part of the console. Shows the peaks of the right channel on the same scale. |
| 3 | **DR** | On the console, near the dials. Changes the sensitivity of the dials, not the sound. A click with Ctrl sets it to 0. |
| 4 | **SCALE** | In SETTINGS, METERS, PPM. Selects the standard, which sets the scale and how fast the needle moves. It starts at Type II. Type I falls 20 dB in 1.5 s, Nordic in 2 s, and the fast type in 1 s. |
| 5 | **PEAK TRIM** | In SETTINGS, METERS, PPM. Moves the reading by −6, −3, 0 or +3 dB. It starts at 0. |
| 6 | **LAMP, DIAL, NEEDLE and COLOUR** | In SETTINGS, METERS, PPM. Select the light, the face and the needle of the dial. |

#### How to set the peaks of a programme

1. Hold the key of INPUT 1 to open the list of inputs.
2. Pick the source that you want to see.
3. Make sure that DR is 0.
4. Play the loudest part of the programme.
5. Turn the gain until the needle stays below the limit of your station.

**Result:** Also the loudest part stays below your limit.

#### How to see how much peak a sound has

1. Select the source as the input.
2. Read the highest place of the M433 needle.
3. Read the M405 needle at the same time.
4. Compare the two readings.

**Result:** A large difference shows short, sharp peaks. A small difference shows dense sound.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The needle does not move. | No input is selected, or the source is silent. | Hold the key of INPUT 1 and pick a source that plays. |
| The reading is a fixed step away from another meter. | PEAK TRIM or DR is not 0, or the other meter has a different reference. | Set PEAK TRIM and DR to 0. Here, 0 dB is −18 dBFS. |
| The needle falls too slowly to follow the music. | The standard fall is slow, so that you can read the peaks. | Select a faster type at SCALE in SETTINGS. |

#### Good to know

- Hold the case below the needle to open the circuit board of the meter.
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M433 Peak Program Meter" width="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The meters of the XTM, above its buckets" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the case under the needle for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#loudness](https://xtm.wbsps.ca/#loudness).

1. HOLD input key 1 to open the list.
2. PICK a source with speech or music.
3. WATCH the black needles jump, then fall slowly.
<!-- /made:use -->

The steps are in [module.json](module.json). The PPM has no module of its own: it is the dark
meters at the top of the XTM. The standard is in SETTINGS → METERS → PPM:

| Standard | Attack | Fall |
|---|---|---|
| M433 / M434 Scale 2 (default), Scale 3, Type II (BBC BS 4297) | 10 ms | 24 dB in 2.8 s |
| Type I (DIN 45406) | 10 ms | 20 dB in 1.5 s |
| Nordic N9 | 5 ms | 20 dB in 2.0 s |
| Fast digital | 1 ms | 20 dB in 1.0 s |

0 dB on the PPM is −18 dBFS before the Peak Sensitivity Trim.

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## API

The PPM uses no Tap API. The XTM's audio engine and meter shell import it (see the Files table).

## Hooks and handles

<!-- made:hooks -->
### Face

<details>
<summary>25 exports</summary>

| Export | File | What it is |
|---|---|---|
| `const PPM_TYPE1_DIN` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | Type I, DIN 45406. |
| `const PPM_TYPE2_BBC` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | Type II, BBC BS 4297. |
| `const PPM_SCALE2` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | M433/M434 Scale 2 (the Type II ballistics). |
| `const PPM_SCALE3` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | M433/M434 Scale 3 (the Type II ballistics). |
| `const PPM_NORDIC` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | Nordic N9. |
| `const PPM_FAST_PEAK` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | The fast digital quasi-peak. |
| `const PPM_STANDARDS` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | All the standards, in the selector's order. |
| `findPpmStandard(type)` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | Gives the standard of a type number or key, or null when it is not known. |
| `const PPM_REFERENCE_OFFSET_DECIBELS` | [web/ballistics/ppm-standards.ts](web/ballistics/ppm-standards.ts) | The reference alignment offset: 0 decibels PPM = −18 dBFS (decibels relative to full scale). |
| `computeDefaultPpmCoefficients(engine, sampleRate)` | [web/ballistics/ppm.ts](web/ballistics/ppm.ts) | Sets the PPM coefficients of the selected preset again for calculateCoefficients. |
| `setPpmType(engine, type)` | [web/ballistics/ppm.ts](web/ballistics/ppm.ts) | Sets the PPM ballistics of a standard (see ppm-standards.ts for the four standards) in the JavaScript and in the WASM. |
| `ppmStep(engine, state, rectified)` | [web/ballistics/ppm.ts](web/ballistics/ppm.ts) | Moves the quasi-peak envelope by one rectified sample: integrate up, decay down. |
| `ppmEnvelopeToDecibels(envelope, trim)` | [web/ballistics/ppm.ts](web/ballistics/ppm.ts) | Gives the calibrated PPM decibels of an envelope (0 decibels PPM = −18 dBFS (decibels relative to full scale)) plus the SENS trim; −Infinity for silence. |
| `ppmDecibelsToFraction(ppmDecibels)` | [web/ballistics/ppm.ts](web/ballistics/ppm.ts) | Gives the scale fraction of a PPM level in decibels (−12 … +12 → 0 … 1, with a compressed tail below). |
| `renderAlternatePpmFace(face, polar, arc, ink, isFisam)` | [web/faces/alt-face.ts](web/faces/alt-face.ts) | Gives the SVG (Scalable Vector Graphics) of a classic face: the red band, the ticks, the numerals and the caption. |
| `const DIN_TYPE1_FACE` | [web/faces/din-type1.ts](web/faces/din-type1.ts) | The engraving table of the DIN face. |
| `const FAST_PEAK_FACE` | [web/faces/fast-peak.ts](web/faces/fast-peak.ts) | The engraving table of the fast peak face. |
| `alternatePpmFace(ppmStandard)` | [web/faces/index.ts](web/faces/index.ts) | Gives the classic face table of a standard that is not type2 (Nordic when it is not known). |
| `renderPpmFace(faceContext, ppmStandard, isBlackPpm)` | [web/faces/index.ts](web/faces/index.ts) | Gives the full PPM engraving: the base arc, the WBS (Ward-Beck Systems) face of the standard, and the McCurdy programme face. |
| `renderMcCurdyProgrammeFace(faceContext)` | [web/faces/mccurdy-pgm.ts](web/faces/mccurdy-pgm.ts) | Gives the SVG (Scalable Vector Graphics) of the McCurdy programme face. |
| `const NORDIC_FACE` | [web/faces/nordic.ts](web/faces/nordic.ts) | The engraving table of the Nordic face. |
| `renderWbsScale2Face(faceContext, isBlackPpm)` | [web/faces/wbs-type2.ts](web/faces/wbs-type2.ts) | Gives the SVG (Scalable Vector Graphics) of Figure 1-2 METER SCALE 2: reference −8 with a yellow marker 0 … +6, and the `R` and `dB` legends under −8. |
| `renderWbsScale3Face(faceContext)` | [web/faces/wbs-type2.ts](web/faces/wbs-type2.ts) | Gives the SVG of Figure 1-3 METER SCALE 3: reference −8, a clean scale with no highlight, and the `dB` legend under −8. |
| `renderWbsType2Face(faceContext, isBlackPpm)` | [web/faces/wbs-type2.ts](web/faces/wbs-type2.ts) | Gives the SVG of the default WBS PPM face (Scale 2). |
| `initialisePpmStandard(appContext, controls)` | [web/settings/ppm-standard.ts](web/settings/ppm-standard.ts) | Sets the selector from the stored preset and connects its change. |

</details>
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// A tone that stops: the Type II meter falls 24 decibels in 2.8 seconds.
import { setPpmType, ppmStep, ppmEnvelopeToDecibels } from '../web/ballistics/ppm';

const sampleRate = 48000, engine: any = { audioContext: { sampleRate } };
setPpmType(engine, 'type2');
const state: any = { env: 1 };
const before = ppmEnvelopeToDecibels(state.env, 0);
for (let sampleIndex = 0; sampleIndex < 2.8 * sampleRate; sampleIndex++) ppmStep(engine, state, 0); // 2.8 seconds of silence
console.log((ppmEnvelopeToDecibels(state.env, 0) - before).toFixed(1)); // -24.0
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

Build it with any TypeScript bundler, in the folder that holds this repo and the XTM's `src/`.

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `PPM.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  import { initialisePpmStandard } from '../PPM.WBSps.ca/web/settings/ppm-standard';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

- **The ballistics:** `web/ballistics/` (JavaScript) or `assembly/` (AssemblyScript, one file for each standard).
- **A face:** each file in `web/faces/` draws one scale as SVG about a pivot; it needs the XTM's `src/views/xtm/`.

The meter housing, needle and chamber are the XTM's (`src/views/xtm/meter/`), shared by each face.

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs PPM.WBSps.ca
```
<!-- /made:test -->

## MIDI 2.0

The draft profile is in [midi/README.md](midi/README.md) and [midi/profile.json](midi/profile.json). `tools/midi2_profiles.py` writes these files. Do not edit them.

The PPM has no Tap plugin. Thus it is not a MIDI 2.0 device, and its profile has no devices.

## Install and deploy

The PPM needs no Tap and no separate installation. It is part of the XTM.

- **Build:** in the XTM folder, run `npm run build:wasm` for the AssemblyScript. Run `npm run build` for the full site.
- **Face:** this repository is a submodule of [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca). Commit here first. Then update the submodule pointer in the XTM.
- **Check:** in the XTM folder, run `node tools/module-test.mjs PPM.WBSps.ca`.
- **Publish (maintainer only):** in the XTM folder, run `tools/deploy-window.sh "<short description>"`. This command builds the site, uploads it, commits and pushes.

## Files

| File | Job |
|---|---|
| `assembly/constants.ts` | The alignment offset (0 dB PPM = −18 dBFS) |
| `assembly/state.ts` | The type, the coefficients and the envelope of each channel |
| `assembly/standards/*.ts` | One file for each standard: Type I (DIN 45406), Type II (BBC BS 4297), Nordic N9, fast digital |
| `assembly/setPpmType.ts` | Sets the type |
| `assembly/updatePpmDecay.ts` | Calculates the attack and decay coefficients |
| `assembly/processPpmSample.ts` | One sample of the envelope for the two channels |
| `assembly/ppmEnvelopeToDecibels.ts` | Envelope → PPM dB |
| `assembly/ppmDecibelsToFraction.ts` | PPM dB → needle fraction |
| `web/ballistics/ppm.ts` | The JavaScript PPM (when the WASM is not loaded) and the standard setting |
| `web/ballistics/ppm-standards.ts` | The standards table of the JavaScript PPM |
| `web/faces/index.ts` | The list of the faces: ppmStandard → engraving |
| `web/faces/wbs-type2.ts` | The Ward-Beck M433/M434 Scale 2 and Scale 3 faces |
| `web/faces/alt-face.ts` | The renderer of the classic faces |
| `web/faces/din-type1.ts`, `nordic.ts`, `fast-peak.ts` | The tables of the classic faces |
| `web/faces/mccurdy-pgm.ts` | The McCurdy ATS-100 PGM face |
| `web/settings/ppm-standard.ts` | The PPM BALLISTICS selector |
| `module.json` | The card of the meter: its model number, its archive module, its core code and its guide |
| `test/module-test.json` | The checks for `tools/module-test.mjs` (see [TEST.md](TEST.md)) |

The AssemblyScript in `assembly/` compiles with the rest of the meter DSP into one WebAssembly module
(`public/meter-dsp.wasm`) in [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where
this repo is mounted as `PPM.WBSps.ca/`. One function per file. The engine's shared parts (buffers, sample rate,
calibration, `processBlock`) stay in the XTM's `assembly/core/`.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
