# Post N01 "IU is not mg": voiceovers and sentence timing. Run from the project root: python n01/build.py
import json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICES = {'en': ('en-US-AndrewNeural', '-4%'), 'es': ('es-MX-JorgeNeural', '-4%'), 'pt': ('pt-BR-FranciscaNeural', '+0%')}
VO = {
    'en': "IU is not milligrams. A milligram measures weight. An International Unit measures biological activity. It is set against a reference sample, one substance at a time. So there is no single conversion from IU to milligrams. And the units on a U-100 scale are something else again: they mark volume. Check which unit is in front of you. Follow us for more.",
    'es': "UI no es miligramos. Un miligramo mide masa. Una Unidad Internacional mide actividad biológica. Se fija contra una muestra de referencia, una sustancia a la vez. Por eso no hay una conversión única de UI a miligramos. Y las unidades de una escala U-100 son otra cosa: marcan volumen. Revisa qué unidad tienes delante. Síguenos para más.",
    'pt': "UI não é miligrama. Um miligrama mede massa. Uma Unidade Internacional mede atividade biológica. Ela é definida em relação a uma amostra de referência, uma substância por vez. Por isso não existe uma conversão única de UI para miligramas. E as unidades de uma escala U-100 são outra coisa: marcam volume. Confira qual unidade está na sua frente. Siga-nos para mais.",
}

def run(*a):
    return subprocess.run(a, check=True, capture_output=True, text=True).stdout

timing = {}
for lang, (voice, rate) in VOICES.items():
    d = ROOT / 'n01' / lang
    d.mkdir(parents=True, exist_ok=True)
    (d / 'vo.txt').write_text(VO[lang], encoding='utf-8')
    run('edge-tts', '--voice', voice, f'--rate={rate}', '-f', str(d / 'vo.txt'),
        '--write-media', str(d / 'vo-raw.mp3'), '--write-subtitles', str(d / 'vo.srt'))
    out = ROOT / 'public' / f'n01-vo-{lang}.mp3'
    run('ffmpeg', '-y', '-i', str(d / 'vo-raw.mp3'), '-af', 'adelay=1000:all=1', '-b:a', '128k', str(out))
    cues = [round(int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 + 1.0, 3)
            for h, m, s, ms in re.findall(r'(\d\d):(\d\d):(\d\d),(\d{3}) -->', (d / 'vo.srt').read_text(encoding='utf-8'))]
    end = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)))
    if len(cues) != 8:
        raise SystemExit(f'{lang}: {len(cues)} sentences, expected 8')
    timing[lang] = {'cues': cues, 'end': round(end, 2)}
    print(lang, cues, round(end, 2))
(ROOT / 'n01' / 'timing.json').write_text(json.dumps(timing), encoding='utf-8')
