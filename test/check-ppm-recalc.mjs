/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Checks that calculateCoefficients keeps the selected PPM (Peak Programme Meter) standard (PPM#1).
 *
 * Why: computeDefaultPpmCoefficients set a 10 milliseconds attack and the Type I or Type II release only, so a VU
 * (Volume Unit) style or VU ballistics change put Nordic and fast peak back to Type II. This check selects each preset,
 * computes the coefficients again at a new sample rate, and checks the attack, the release and the type sent to the
 * WASM (WebAssembly).
 * Run: node SUB MODULE - PPM.WBSps.ca/test/check-ppm-recalc.mjs (from the XTM (Ward-Beck XTM console); module-test.mjs runs it).
 */
import { build } from 'rolldown';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..', 'web', 'ballistics');
const out = await build({ input: join(web, 'ppm.ts'), write: false, output: { format: 'esm' }, logLevel: 'silent' });
const ballistics = await import(`data:text/javascript;base64,${Buffer.from(out.output[0].code).toString('base64')}`);

// The preset key → attack (seconds), the time for −20 decibels (seconds), and the WASM type number.
const want = {
  type1: [0.010, 1.5, 1],
  type2: [0.010, 20 * 2.8 / 24, 2],
  scale2: [0.010, 20 * 2.8 / 24, 2],
  scale3: [0.010, 20 * 2.8 / 24, 2],
  nordic: [0.005, 2.0, 3],
  fast_peak: [0.001, 1.0, 4]
};
const bad = [];
for (const [key, [attack, fall20, typeNumber]] of Object.entries(want)) {
  const sent = [];
  const engine = { audioContext: { sampleRate: 48000 }, wasmDsp: { ready: true, setPpmType: (type) => sent.push(type) } };
  ballistics.setPpmType(engine, key);
  const sampleRate = 44100;
  ballistics.computeDefaultPpmCoefficients(engine, sampleRate);
  const timeConstant = fall20 / Math.LN10;
  const near = (first, second) => Math.abs(first - second) < 1e-12;
  if (engine.ppmBallisticPreset !== key) bad.push(`${key}: preset is ${engine.ppmBallisticPreset}`);
  if (engine.ppmType !== typeNumber) bad.push(`${key}: ppmType ${engine.ppmType}, not ${typeNumber}`);
  if (engine.ppmAttack !== attack) bad.push(`${key}: attack ${engine.ppmAttack}, not ${attack}`);
  if (!near(engine.ppmAttackCoefficient, 1 - Math.exp(-1 / (attack * sampleRate)))) bad.push(`${key}: attack coefficient`);
  if (!near(engine.ppmDecayCoefficient, Math.exp(-1 / (timeConstant * sampleRate)))) bad.push(`${key}: release coefficient`);
  if (sent.at(-1) !== typeNumber) bad.push(`${key}: WASM type ${sent.at(-1)}, not ${typeNumber}`);
}
if (bad.length) { console.error(`FAILED: ${bad.join('; ')}`); process.exit(1); }
console.log(`PPM standards keep their ballistics after calculateCoefficients: ${Object.keys(want).join(', ')}`);
