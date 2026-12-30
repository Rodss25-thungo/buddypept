// node n01/render.mjs stills|video
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const mode = process.argv[2];
const serveUrl = await bundle({entryPoint: path.resolve('src/n01-index.ts')});
const dir = path.resolve('out', 'n01');
fs.mkdirSync(dir, {recursive: true});
const timing = JSON.parse(fs.readFileSync('n01/timing.json', 'utf8'));
for (const lang of ['en', 'es', 'pt']) {
  const composition = await selectComposition({serveUrl, id: `N01-${lang}`});
  if (mode === 'stills') {
    const c = timing[lang].cues;
    // One frame late in each scene, then the end card.
    const times = [c[1] - 0.15, c[2] - 0.15, c[4] - 0.15, c[5] - 0.15, c[6] - 0.15, c[7] - 0.2, timing[lang].end];
    for (let i = 0; i < times.length; i++) {
      await renderStill({composition, serveUrl, frame: Math.round(times[i] * 30), logLevel: 'error', output: path.join(dir, `${lang}_${i}.png`)});
    }
  } else {
    await renderMedia({composition, serveUrl, codec: 'h264', logLevel: 'error', outputLocation: path.join(dir, `${lang}_raw.mp4`)});
  }
  console.log(lang, mode, 'done');
}
