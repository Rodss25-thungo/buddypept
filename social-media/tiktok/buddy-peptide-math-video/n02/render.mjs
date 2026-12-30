// Renders the N02 carousel slides. Usage (from project root): node n02/render.mjs
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const serveUrl = await bundle({entryPoint: path.resolve('src/n02-index.ts')});
for (const lang of ['en', 'es', 'pt']) {
  const dir = path.join('out', 'n02', lang);
  fs.mkdirSync(dir, {recursive: true});
  for (let i = 0; i < 6; i++) {
    const inputProps = {lang, index: i};
    const comp = await selectComposition({serveUrl, id: 'N02', inputProps});
    const output = path.join(dir, `slide_${String(i + 1).padStart(2, '0')}.png`);
    await renderStill({composition: comp, serveUrl, output, inputProps, frame: 30, logLevel: 'error'});
    console.log('wrote', output);
  }
}
