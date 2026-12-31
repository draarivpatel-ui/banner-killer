// The extension, the paste script and the demo have to be exactly what the source builds. node test/build.mjs
import { existsSync, readFileSync } from 'node:fs'; import { files } from '../tools/build.mjs';
export const stale = () => Object.entries(files()).filter(([f, s]) => { const u = new URL('../' + f, import.meta.url); return !existsSync(u) || readFileSync(u, 'utf8') !== s; }).map(([f]) => f);
if (process.argv[1].replaceAll('\\', '/').endsWith('test/build.mjs')) { const old = stale(); console.log(old.length ? 'OLD, run node tools/build.mjs: ' + old.join(', ') : Object.keys(files()).length + ' built files are what the source builds'); process.exit(old.length ? 1 : 0); }
