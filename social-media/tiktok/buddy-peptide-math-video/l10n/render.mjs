// node l10n/render.mjs stills|video|slides   (renders ES and PT)
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const mode = process.argv[2];
const names = {P01: 'P01_MouseStudy', P03: 'P03_CheckAnyClaim', P06: 'P06_HalfLife', P07: 'P07_CalculatorScope'};
const counts = {p02: 7, p04: 7, p05: 5, p08: 8};

for (const lang of ['es', 'pt']) {
  const serveUrl = await bundle({entryPoint: path.resolve(`src/l10n/${lang}/index.ts`)});
  const dir = path.resolve('out', 'l10n', lang);
  fs.mkdirSync(dir, {recursive: true});
  if (mode === 'slides') {
    for (const [deck, n] of Object.entries(counts)) {
      for (let i = 0; i < n; i++) {
        const inputProps = {deck, index: i};
        const composition = await selectComposition({serveUrl, id: 'Slide', inputProps});
        await renderStill({composition, serveUrl, inputProps, frame: 30, logLevel: 'error', output: path.join(dir, `${deck}_${String(i + 1).padStart(2, '0')}.png`)});
      }
    }
    continue;
  }
  for (const [id, name] of Object.entries(names)) {
    const composition = await selectComposition({serveUrl, id});
    if (mode === 'stills') {
      // Ten evenly spaced frames per video for review.
      for (let i = 0; i < 10; i++) {
        const frame = Math.min(composition.durationInFrames - 1, Math.round(((i + 0.8) / 10) * composition.durationInFrames));
        await renderStill({composition, serveUrl, frame, logLevel: 'error', output: path.join(dir, `${id}_${String(i).padStart(2, '0')}.png`)});
      }
    } else {
      await renderMedia({composition, serveUrl, codec: 'h264', logLevel: 'error', outputLocation: path.join(dir, `${name}_raw.mp4`)});
      console.log(lang, id, 'rendered');
    }
  }
}
console.log('done', mode);
