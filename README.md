# PPM.WBSps.ca

The **PPM** of the Ward-Beck XTM (the dark needle meters, after the Ward-Beck **M433** Peak Program Meter) shows short peaks that a VU is too slow to show. It holds the quasi-peak programme meter ballistics, one file per standard in `assembly/standards/`: Type I (DIN 45406), Type II (BBC, BS 4297), Nordic N9 and a fast digital quasi-peak; attack integration, decay and the envelope to dB.

## How to use

The steps are in [module.json](module.json). The PPM has no module of its own: it is the dark
meters at the top of the XTM. The standard is in SETTINGS → METERS → PPM:

| Standard | Attack | Fall |
|---|---|---|
| M433 / M434 Scale 2 (default), Scale 3, Type II (BBC BS 4297) | 10 ms | 24 dB in 2.8 s |
| Type I (DIN 45406) | 10 ms | 20 dB in 1.5 s |
| Nordic N9 | 5 ms | 20 dB in 2.0 s |
| Fast digital | 1 ms | 20 dB in 1.0 s |

0 dB on the PPM is −18 dBFS before the Peak Sensitivity Trim.

## API

The PPM uses no Tap API. The XTM's audio engine and meter shell import it (see the Files table).

## Files

| File | Job |
|---|---|
| `assembly/constants.ts` | The alignment offset (0 dB PPM = −18 dBFS) |
| `assembly/state.ts` | The type, the coefficients and the envelope of each channel |
| `assembly/standards/*.ts` | One file for each standard: Type I (DIN 45406), Type II (BBC BS 4297), Nordic N9, fast digital |
| `assembly/setPpmType.ts` | Sets the type |
| `assembly/updatePpmDecay.ts` | Calculates the attack and decay coefficients |
| `assembly/processPpmSample.ts` | One sample of the envelope for the two channels |
| `assembly/ppmEnvToDb.ts` | Envelope → PPM dB |
| `assembly/ppmDbToFrac.ts` | PPM dB → needle fraction |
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

## Build with it

A tone that stops: the Type II meter falls 24 dB in 2.8 s.

```ts
import { setPpmType, ppmStep, ppmEnvToDb } from './PPM.WBSps.ca/web/ballistics/ppm';

const fs = 48000, engine: any = { ctx: { sampleRate: fs } };
setPpmType(engine, 'type2');
const st: any = { env: 1 };
const before = ppmEnvToDb(st.env, 0);
for (let i = 0; i < 2.8 * fs; i++) ppmStep(engine, st, 0); // 2.8 s of silence
console.log((ppmEnvToDb(st.env, 0) - before).toFixed(1)); // -24.0
```

Build it with any TypeScript bundler, in the folder that holds this repo and the XTM's `src/`.

## Reuse it

- **The ballistics:** `web/ballistics/` (JavaScript) or `assembly/` (AssemblyScript, one file for each standard).
- **A face:** each file in `web/faces/` draws one scale as SVG about a pivot; it needs the XTM's `src/views/xtm/`.

The meter housing, needle and chamber are the XTM's (`src/views/xtm/meter/`), shared by each face.

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
