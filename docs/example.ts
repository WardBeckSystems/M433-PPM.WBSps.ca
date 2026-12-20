// A tone that stops: the Type II meter falls 24 decibels in 2.8 seconds.
import { setPpmType, ppmStep, ppmEnvToDb } from '../web/ballistics/ppm';

const sampleRate = 48000, engine: any = { ctx: { sampleRate } };
setPpmType(engine, 'type2');
const state: any = { env: 1 };
const before = ppmEnvToDb(state.env, 0);
for (let sampleIndex = 0; sampleIndex < 2.8 * sampleRate; sampleIndex++) ppmStep(engine, state, 0); // 2.8 seconds of silence
console.log((ppmEnvToDb(state.env, 0) - before).toFixed(1)); // -24.0
