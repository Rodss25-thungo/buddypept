import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from './Video';
import {BuddyW} from './l10n/BuddyW';
import timing from '../n01/timing.json';

// Post N01: IU is not mg. Sources: WHO international biological reference standards; Metcalfe et al., mAbs, 2019.

const anton = loadAnton();
const archivo = loadArchivo();

const AMBER = '#f59e0b';
const GREY = '#9fb4bc';
const PANEL = '#0b161b';

type Lang = 'en' | 'es' | 'pt';

const COPY = {
  en: {
    flag: 'us' as const,
    hook: 'IU IS NOT MG', iu: 'IU',
    weight: 'mg = weight', activity: 'IU = activity',
    sample: 'reference sample', one: 'one substance at a time',
    noConv: 'No single conversion',
    scale: 'U-100 units = volume', units: 'units',
    check: 'Check which unit\nis in front of you',
    science: 'PEPTIDE SCIENCE', follow: 'FOLLOW US FOR MORE',
    disclaimer: 'Educational content. Not medical advice. For research purposes only.',
  },
  es: {
    flag: 'mx' as const,
    hook: 'UI NO ES MG', iu: 'UI',
    weight: 'mg = masa', activity: 'UI = actividad',
    sample: 'muestra de referencia', one: 'una sustancia a la vez',
    noConv: 'No hay conversión única',
    scale: 'Unidades U-100 = volumen', units: 'unidades',
    check: 'Revisa qué unidad\ntienes delante',
    science: 'CIENCIA DE PÉPTIDOS', follow: 'SÍGUENOS PARA MÁS',
    disclaimer: 'Contenido educativo. No es consejo médico. Solo para fines de investigación.',
  },
  pt: {
    flag: 'br' as const,
    hook: 'UI NÃO É MG', iu: 'UI',
    weight: 'mg = massa', activity: 'UI = atividade',
    sample: 'amostra de referência', one: 'uma substância por vez',
    noConv: 'Não há conversão única',
    scale: 'Unidades U-100 = volume', units: 'unidades',
    check: 'Confira qual unidade\nestá na sua frente',
    science: 'CIÊNCIA DOS PEPTÍDEOS', follow: 'SIGA PARA VER MAIS',
    disclaimer: 'Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.',
  },
};

const duration = (lang: Lang) => Math.ceil((timing[lang].end + 1) * FPS);

const fade = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const big: React.CSSProperties = {fontFamily: anton.fontFamily, fontSize: 72, color: WHITE, textAlign: 'center', lineHeight: 1.15, maxWidth: 800, whiteSpace: 'pre-line'};
const small: React.CSSProperties = {fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 40, color: GREY, textAlign: 'center', maxWidth: 780, lineHeight: 1.3};

const Card: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 900, height: 960, background: PANEL, border: `5px solid ${TEAL}`, borderRadius: 44, padding: 40, boxSizing: 'border-box', boxShadow: '0 0 70px rgba(42,182,201,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
    {children}
  </div>
);

const Chip: React.FC<{text: string; color?: string; size?: number; op?: number}> = ({text, color = TEAL, size = 110, op = 1}) => (
  <div style={{opacity: op, minWidth: 230, border: `6px solid ${color}`, borderRadius: 40, background: '#05090c', padding: '18px 36px', fontFamily: anton.fontFamily, fontSize: size, color: WHITE, textAlign: 'center'}}>{text}</div>
);

const Balance: React.FC = () => (
  <svg width={520} height={330} viewBox="0 0 520 330">
    <line x1={260} y1={60} x2={260} y2={280} stroke={TEAL} strokeWidth={12} />
    <line x1={90} y1={70} x2={430} y2={70} stroke={TEAL} strokeWidth={12} strokeLinecap="round" />
    <path d="M90 70 L40 190 H140 Z" fill="none" stroke={TEAL} strokeWidth={7} strokeLinejoin="round" />
    <path d="M430 70 L380 190 H480 Z" fill="none" stroke={TEAL} strokeWidth={7} strokeLinejoin="round" />
    <rect x={62} y={146} width={56} height={44} rx={8} fill={WHITE} />
    <rect x={402} y={146} width={56} height={44} rx={8} fill={WHITE} />
    <rect x={170} y={280} width={180} height={28} rx={14} fill={TEAL} />
  </svg>
);

// Three separate reference samples, each with its own IU.
const Samples: React.FC<{t: number; since: number; iu: string}> = ({since, iu}) => (
  <div style={{display: 'flex', gap: 60}}>
    {[TEAL, AMBER, GREY].map((color, i) => (
      <div key={color} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: fade(since, 0.2 + i * 0.45)}}>
        <svg width={130} height={250} viewBox="0 0 130 250">
          <rect x={38} y={8} width={54} height={34} rx={8} fill={color} />
          <rect x={14} y={42} width={102} height={198} rx={28} fill="#05090c" stroke={color} strokeWidth={7} />
          <rect x={28} y={150} width={74} height={74} rx={16} fill={color} opacity={0.75} />
        </svg>
        <div style={{fontFamily: anton.fontFamily, fontSize: 70, color}}>{iu}</div>
      </div>
    ))}
  </div>
);

// Plain volume scale: units on one side, mL on the other. No syringe.
const Scale: React.FC<{since: number; units: string; lang: Lang}> = ({since, units, lang}) => {
  const fill = interpolate(since, [0.3, 2.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ml = (v: number) => (lang === 'pt' ? v.toFixed(1).replace('.', ',') : v.toFixed(1));
  return (
    <div style={{width: 760, display: 'flex', flexDirection: 'column', gap: 18, fontFamily: anton.fontFamily, fontSize: 48, color: WHITE}}>
      <div style={{...small, alignSelf: 'center'}}>{units}</div>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        {[0, 50, 100].map((v) => <div key={v}>{v}</div>)}
      </div>
      <div style={{height: 90, border: `6px solid ${TEAL}`, borderRadius: 24, overflow: 'hidden', background: '#05090c'}}>
        <div style={{width: `${fill * 100}%`, height: '100%', background: TEAL}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', color: TEAL}}>
        {[0, 0.5, 1].map((v) => <div key={v}>{ml(v)} mL</div>)}
      </div>
    </div>
  );
};

const N01: React.FC<{lang: Lang}> = ({lang}) => {
  const c = COPY[lang];
  const cues = timing[lang].cues;
  const t = useCurrentFrame() / FPS;

  // Sentences 3 and 4 share one scene.
  const starts = [cues[0], cues[1], cues[2], cues[4], cues[5], cues[6]];
  let scene = 0;
  starts.forEach((s, i) => {
    if (t >= s) scene = i;
  });
  const since = t - starts[scene];
  const enter = Math.max(0, Math.min(1, since / 0.4));
  const endOp = fade(t, cues[7] - 0.1, 0.5);

  const body = [
    <Card key="hook">
      <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
        <Chip text={c.iu} color={AMBER} />
        <div style={{fontFamily: anton.fontFamily, fontSize: 130, color: WHITE}}>≠</div>
        <Chip text="mg" />
      </div>
      <div style={{...big, fontSize: 110}}>{c.hook}</div>
    </Card>,
    <Card key="weight">
      <Balance />
      <div style={{...big, fontSize: 96, color: TEAL}}>{c.weight}</div>
    </Card>,
    <Card key="activity">
      <div style={{...big, fontSize: 90, color: AMBER}}>{c.activity}</div>
      <Samples t={t} since={since} iu={c.iu} />
      <div style={{...small, color: WHITE, opacity: fade(t, cues[3])}}>{c.sample}</div>
      <div style={{...small, opacity: fade(t, cues[3] + 1.2)}}>{c.one}</div>
      <div style={{...small, fontSize: 28}}>Metcalfe et al., mAbs, 2019. WHO.</div>
    </Card>,
    <Card key="conversion">
      <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
        <Chip text={c.iu} color={AMBER} />
        <div style={{position: 'relative', fontFamily: anton.fontFamily, fontSize: 120, color: GREY}}>
          →
          <div style={{position: 'absolute', left: -6, top: 4, color: AMBER, fontSize: 130, opacity: fade(since, 0.8, 0.2)}}>✕</div>
        </div>
        <Chip text="mg" />
      </div>
      <div style={big}>{c.noConv}</div>
    </Card>,
    <Card key="scale">
      <Scale since={since} units={c.units} lang={lang} />
      <div style={{...big, fontSize: 66, color: TEAL}}>{c.scale}</div>
    </Card>,
    <Card key="check">
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Chip text="mg" op={fade(since, 0.1)} size={80} />
        <Chip text={c.iu} color={AMBER} op={fade(since, 0.35)} size={80} />
        <Chip text={c.units} color={GREY} op={fade(since, 0.6)} size={80} />
      </div>
      <div style={{...big, fontSize: 68}}>{c.check}</div>
    </Card>,
  ][scene];

  return (
    <AbsoluteFill style={{background: BG}}>
      <Audio src={staticFile(`n01-vo-${lang}.mp3`)} />
      <Audio src={staticFile('music.wav')} volume={0.4} />
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 90}}>
        <Logo small />
      </AbsoluteFill>
      <Flag code={c.flag} />

      <AbsoluteFill style={{opacity: 1 - endOp}}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 300}}>
          <div style={{transform: enter >= 1 ? 'none' : `scale(${interpolate(enter, [0, 1], [0.94, 1])})`, opacity: scene === 0 ? 1 : enter}}>{body}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 130}}>
          <BuddyW size={400} />
        </AbsoluteFill>
      </AbsoluteFill>

      {endOp > 0 ? (
        <AbsoluteFill style={{opacity: endOp, background: BG}}>
          <Glow />
          <Flag code={c.flag} />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 44}}>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 50px', fontFamily: anton.fontFamily, fontSize: 46, color: WHITE, letterSpacing: 3}}>{c.science}</div>
            <BuddyW size={420} />
            <div style={{background: TEAL_DEEP, border: `6px solid ${TEAL}`, borderRadius: 40, padding: '26px 56px', fontFamily: anton.fontFamily, fontSize: 72, color: WHITE, textAlign: 'center'}}>{c.hook}</div>
            <Logo />
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '24px 60px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 52, color: WHITE}}>buddypept.com</div>
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 44, letterSpacing: 2, color: WHITE}}>{c.follow}</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 28, color: '#5d7078', textAlign: 'center', maxWidth: 940}}>{c.disclaimer}</div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const N01Root: React.FC = () => (
  <>
    {(['en', 'es', 'pt'] as Lang[]).map((lang) => (
      <Composition key={lang} id={`N01-${lang}`} component={N01} defaultProps={{lang}} durationInFrames={duration(lang)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
