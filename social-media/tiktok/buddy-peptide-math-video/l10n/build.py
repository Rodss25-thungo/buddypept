# Generates ES and PT sources, voiceovers and captions from the English December builds.
# Run from the video project root: python l10n/build.py
import json, re, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from copy_text import *

ROOT = Path(__file__).resolve().parent.parent
DRIVE = Path(r'C:\Users\rodss\Google Drive\05. MARKETING CONSULTING\Client Work\BuddyPept\Content Builds 2026-12')
LANG = {'es': dict(i=1, voice='es-MX-JorgeNeural', rate='-4%', flag='mx'),
        'pt': dict(i=2, voice='pt-BR-FranciscaNeural', rate='+0%', flag='br')}
FOLDERS = {p.name[:3].lower(): p for p in DRIVE.glob('P0*')}

def sub(text, old, new, label):
    if old not in text:
        raise SystemExit(f'missing in {label}: {old!r}')
    return text.replace(old, new)

def run(*a):
    subprocess.run(a, check=True, capture_output=True)

def voice(post, lang):
    c = LANG[lang]
    d = ROOT / post / lang
    d.mkdir(parents=True, exist_ok=True)
    (d / 'vo.txt').write_text(VO[post][lang], encoding='utf-8')
    run('edge-tts', '--voice', c['voice'], f"--rate={c['rate']}", '-f', str(d / 'vo.txt'),
        '--write-media', str(d / 'vo-raw.mp3'), '--write-subtitles', str(d / 'vo.srt'))
    out = ROOT / 'public' / f'{post}-vo-{lang}.mp3'
    run('ffmpeg', '-y', '-i', str(d / 'vo-raw.mp3'), '-af', 'adelay=1000:all=1', '-b:a', '128k', str(out))
    starts = []
    for h, m, s, ms in re.findall(r'(\d\d):(\d\d):(\d\d),(\d{3}) -->', (d / 'vo.srt').read_text(encoding='utf-8')):
        starts.append(round(int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 + 1.0, 3))
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)],
                               capture_output=True, text=True, check=True).stdout)
    expected = {'p01': 12, 'p03': 10, 'p06': 9, 'p07': 8}[post]
    if len(starts) != expected:
        raise SystemExit(f'{post} {lang}: {len(starts)} sentences, expected {expected}')
    print(post, lang, 'seconds', round(dur, 2))
    return starts, round(dur, 2)

def common(text, lang):
    """Language flag, voice file and the white-gear Buddy."""
    text = text.replace('code="us"', f'code="{LANG[lang]["flag"]}"').replace('-vo-en.mp3', f'-vo-{lang}.mp3')
    text = text.replace("from './Video';", "from '../../Video';\nimport {BuddyW as Buddy} from '../BuddyW';")
    return text.replace('FPS, Flag, Glow', 'FPS, Flag, Glow').replace('BG, Buddy, ', 'BG, ')

for lang, c in LANG.items():
    i = c['i']
    out = ROOT / 'src' / 'l10n' / lang
    out.mkdir(parents=True, exist_ok=True)
    cues = {p: voice(p, lang) for p in VO}

    # Post 1
    t = (ROOT / 'src' / 'p01.tsx').read_text(encoding='utf-8')
    for row in P01:
        t = sub(t, row[0], row[i], f'p01 {lang}')
    s, dur = cues['p01']
    t = sub(t, 'const CUES = [1.1, 4.0, 11.73, 24.0, 29.58, 33.41];', f'const CUES = {[s[0], s[1], s[3], s[8], s[10], s[11]]};', 'cues')
    for name, old, k in [('T_EVERY', '9.18', 2), ('T_CONFIRM', '13.73', 4), ('T_PCT', '16.96', 5), ('T_CONTRA', '18.82', 6), ('T_UNTEST', '20.66', 7), ('T_MORE', '25.61', 9), ]:
        t = sub(t, f'const {name} = {old};', f'const {name} = {s[k]};', name)
    t = sub(t, 'const VO_END = 34.94;', f'const VO_END = {dur};', 'end')
    (out / 'p01.tsx').write_text(common(t, lang), encoding='utf-8')

    # Posts 3, 6, 7
    t = (ROOT / 'src' / 'reels.tsx').read_text(encoding='utf-8')
    for row in REELS:
        t = sub(t, row[0], row[i], f'reels {lang}')
    if lang == 'pt':
        for old, new in PT_DECIMALS:
            t = sub(t, old, new, 'decimals')
    s, dur = cues['p03']
    t = sub(t, '[1.1, 3.95, 13.875, 18.302, 24.721, 29.005]', str([s[0], s[1], s[4], s[6], s[8], s[9]]), 'p03 cues')
    t = sub(t, 'fade(t, 9.9)', f'fade(t, {s[3]})', 'p03 t')
    t = sub(t, 'P03_END = 30.55', f'P03_END = {dur}', 'p03 end')
    s, dur = cues['p06']
    t = sub(t, '[1.1, 3.72, 6.675, 9.305, 11.297, 13.276, 15.815, 17.833, 20.451]', str(s), 'p06 cues')
    t = sub(t, 'P06_END = 21.95', f'P06_END = {dur}', 'p06 end')
    s, dur = cues['p07']
    t = sub(t, '[1.1, 3.341, 5.49, 10.294, 13.302, 15.268, 18.471, 19.943]', str(s), 'p07 cues')
    t = sub(t, 'P07_END = 21.47', f'P07_END = {dur}', 'p07 end')
    (out / 'reels.tsx').write_text(common(t, lang), encoding='utf-8')

    # Carousels
    t = (ROOT / 'src' / 'carousels.tsx').read_text(encoding='utf-8')
    for row in CAROUSEL_UI:
        t = sub(t, row[0], row[i], f'carousel {lang}')
    decks = {k: [{kk: vv for kk, vv in sl.items() if vv is not None} for sl in v] for k, v in DECKS[lang].items()}
    a = t.index('export const DECKS')
    b = t.index('const Ladder:')
    t = t[:a] + 'export const DECKS: Record<string, SlideSpec[]> = ' + json.dumps(decks, ensure_ascii=False, indent=1) + ';\n\n' + t[b:]
    if lang == 'pt':
        t = sub(t, '{(i / 10).toFixed(1)}', "{(i / 10).toFixed(1).replace('.', ',')}", 'scale')
    (out / 'carousels.tsx').write_text(common(t, lang), encoding='utf-8')

    (out / 'index.ts').write_text(
        "import React from 'react';\nimport {registerRoot} from 'remotion';\n"
        "import {P01Root} from './p01';\nimport {ReelsRoot} from './reels';\nimport {CarouselRoot} from './carousels';\n"
        "registerRoot(() => React.createElement(React.Fragment, null, React.createElement(P01Root), React.createElement(ReelsRoot), React.createElement(CarouselRoot)));\n",
        encoding='utf-8')

    for post, folder in FOLDERS.items():
        d = folder / lang.upper()
        d.mkdir(exist_ok=True)
        (d / f'caption-{lang}.txt').write_text(CAPTIONS[lang][post] + (TAIL_ES if lang == 'es' else TAIL_PT), encoding='utf-8')
print('done')
