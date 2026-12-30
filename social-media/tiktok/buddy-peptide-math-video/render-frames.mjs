// Renders still frames of one composition at the given times (seconds), for review.
// Usage: node render-frames.mjs <entry> <compId> <outDir> <sec> [sec ...]
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const [entry, id, outDir, ...secs] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve(entry)});
const comp = await selectComposition({serveUrl, id});
for (const s of secs) {
  const output = path.join(outDir, `${id}_${s}.png`);
  await renderStill({composition: comp, serveUrl, output, frame: Math.round(Number(s) * comp.fps), logLevel: 'error'});
  console.log('wrote', output);
}
