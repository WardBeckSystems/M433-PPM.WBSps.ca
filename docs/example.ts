// A tone that stops: the Type II meter falls 24 dB in 2.8 s.
import { setPpmType, ppmStep, ppmEnvToDb } from '../web/ballistics/ppm';

const fs = 48000, engine: any = { ctx: { sampleRate: fs } };
setPpmType(engine, 'type2');
const st: any = { env: 1 };
const before = ppmEnvToDb(st.env, 0);
for (let i = 0; i < 2.8 * fs; i++) ppmStep(engine, st, 0); // 2.8 s of silence
console.log((ppmEnvToDb(st.env, 0) - before).toFixed(1)); // -24.0
