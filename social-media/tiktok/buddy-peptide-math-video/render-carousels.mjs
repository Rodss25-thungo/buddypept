// Renders every slide of the carousel decks defined in src/carousels.tsx as PNG stills.
// Usage: node render-carousels.mjs <outDir> [deckId ...]
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const outDir = process.argv[2];
const only = process.argv.slice(3);
const counts = {p02: 7, p04: 7, p05: 5, p08: 8};
const decks = only.length ? only : Object.keys(counts);

const serveUrl = await bundle({entryPoint: path.resolve('src/carousels-index.ts')});
for (const deck of decks) {
  const dir = path.join(outDir, deck);
  fs.mkdirSync(dir, {recursive: true});
  for (let i = 0; i < counts[deck]; i++) {
    const inputProps = {deck, index: i};
    const comp = await selectComposition({serveUrl, id: 'Slide', inputProps});
    const output = path.join(dir, `slide_${String(i + 1).padStart(2, '0')}.png`);
    // Frame 30 so the mascot's entrance spring has settled.
    await renderStill({composition: comp, serveUrl, output, inputProps, frame: 30, logLevel: 'error'});
    console.log('wrote', output);
  }
}
