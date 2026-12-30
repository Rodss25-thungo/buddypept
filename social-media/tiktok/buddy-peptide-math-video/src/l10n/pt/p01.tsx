import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from '../../Video';
import {BuddyW as Buddy} from '../BuddyW';

// Post 1: what a mouse study can and cannot tell you.
// Source: Hackam DG, Redelmeier DA. JAMA. 2006;296(14):1731. 76 studies: 28 replicated (37%), 14 contradicted (18%), 34 untested (45%).

const anton = loadAnton();
const archivo = loadArchivo();

const AMBER = '#f59e0b';
const GREY = '#6b7f88';
const PANEL = '#0b161b';

// Scene start times (from p01/vo-raw.srt plus the 1.0 s pre-roll in p01-vo-pt.mp3).
const CUES = [1.1, 4.625, 13.287, 27.5, 33.712, 38.087];
const T_EVERY = 10.737; // "Every one reported a positive result."
const T_CONFIRM = 16.137; // "Twenty-eight were confirmed"
const T_PCT = 20.175; // "That is thirty-seven percent."
const T_CONTRA = 22.062; // "Fourteen were contradicted."
const T_UNTEST = 24.062; // "thirty-four had never been tested"
const T_MORE = 29.25; // "Studies that tested more than one amount"
const VO_END = 40.67;
export const P01_DURATION = Math.ceil(VO_END + 1);

const LABELS = ['UM ESTUDO EM CAMUNDONGOS', '76 ESTUDOS MUITO CITADOS', 'DEPOIS EM PESSOAS', 'UM DETALHE SE DESTACOU', 'OS AUTORES ACONSELHAM'];

const fade = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Card: React.FC<{children: React.ReactNode; height?: number}> = ({children, height = 1000}) => (
  <div style={{width: 900, height, background: PANEL, border: `5px solid ${TEAL}`, borderRadius: 44, padding: 40, boxSizing: 'border-box', boxShadow: '0 0 70px rgba(42,182,201,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}>
    {children}
  </div>
);

const Mouse: React.FC<{size?: number}> = ({size = 300}) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 300 240">
    <circle cx={75} cy={62} r={52} fill="#05090c" stroke={TEAL} strokeWidth={7} />
    <circle cx={225} cy={62} r={52} fill="#05090c" stroke={TEAL} strokeWidth={7} />
    <ellipse cx={150} cy={140} rx={104} ry={88} fill="#05090c" stroke={TEAL} strokeWidth={7} />
    <circle cx={112} cy={122} r={9} fill={WHITE} />
    <circle cx={188} cy={122} r={9} fill={WHITE} />
    <ellipse cx={150} cy={160} rx={13} ry={10} fill={TEAL} />
    <line x1={92} y1={162} x2={30} y2={150} stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
    <line x1={92} y1={174} x2={34} y2={186} stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
    <line x1={208} y1={162} x2={270} y2={150} stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
    <line x1={208} y1={174} x2={266} y2={186} stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

// 76 dots, 10 per row. Order: 0-27 replicated, 28-41 contradicted, 42-75 untested.
const Dots: React.FC<{since: number; t: number}> = ({since, t}) => {
  const SIZE = 50;
  const GAP = 16;
  return (
    <div style={{display: 'grid', gridTemplateColumns: `repeat(10, ${SIZE}px)`, gap: GAP}}>
      {Array.from({length: 76}).map((_, i) => {
        const appear = fade(since, 0.1 + i * 0.045, 0.2);
        let color = TEAL;
        let fill = true;
        if (t >= T_UNTEST && i >= 42) {
          color = GREY;
          fill = false;
        } else if (t >= T_CONTRA && i >= 28 && i < 42) {
          color = AMBER;
        } else if (t < T_CONFIRM) {
          color = TEAL;
        } else if (i >= 28) {
          color = TEAL; // not yet sorted
        }
        const sorted = t >= T_CONFIRM && i < 28;
        const pulse = sorted ? 1 + 0.06 * Math.sin((t - T_CONFIRM) * 6) : 1;
        // After the first group is confirmed, the rest dim until their own group is revealed.
        const unsortedDim = t >= T_CONFIRM && i >= 28 && !(t >= T_CONTRA && i < 42) && !(t >= T_UNTEST && i >= 42);
        return <div key={i} style={{width: SIZE, height: SIZE, borderRadius: SIZE, background: fill ? color : 'transparent', border: `5px solid ${color}`, opacity: appear * (unsortedDim ? 0.25 : 1), boxSizing: 'border-box', transform: `scale(${pulse})`}} />;
      })}
    </div>
  );
};

const Pill: React.FC<{text: string; color: string; op: number; big?: string; tag?: string; tagOp?: number}> = ({text, color, op, big, tag, tagOp = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: op}}>
    <div style={{fontFamily: anton.fontFamily, fontSize: 64, color, minWidth: 80, textAlign: 'right'}}>{big}</div>
    <div style={{border: `4px solid ${color}`, background: '#05090c', borderRadius: 999, padding: '8px 28px', fontFamily: anton.fontFamily, fontSize: 38, letterSpacing: 2, color: WHITE, whiteSpace: 'nowrap'}}>{text}</div>
    <div style={{fontFamily: anton.fontFamily, fontSize: 50, color, minWidth: 100, opacity: tagOp}}>{tag}</div>
  </div>
);

const Bars: React.FC<{counts: number[]; color: string; op: number}> = ({counts, color, op}) => (
  <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 190, opacity: op}}>
    {counts.map((h, i) => (
      <div key={i} style={{width: 54, height: h, background: color, borderRadius: 10}} />
    ))}
  </div>
);

export const P01: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  let scene = 0;
  CUES.forEach((c, i) => {
    if (t >= c) scene = i;
  });
  const since = t - CUES[scene];
  const enter = Math.max(0, Math.min(1, since / 0.4));
  const showEnd = scene === 5;
  const endOp = fade(t, CUES[5] - 0.1, 0.5);
  const label = LABELS[Math.min(scene, 4)];

  const big: React.CSSProperties = {fontFamily: anton.fontFamily, fontSize: 64, color: WHITE, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.1};

  const body = (() => {
    switch (scene) {
      case 0:
        return (
          <Card>
            <Mouse size={420} />
            <div style={{...big, fontSize: 72, opacity: fade(since, 0.3)}}>UMA PERGUNTA,</div>
            <div style={{...big, fontSize: 96, color: AMBER, opacity: fade(since, 1.0)}}>NÃO UMA RESPOSTA</div>
          </Card>
        );
      case 1:
        return (
          <Card>
            <div style={{...big, fontSize: 130, color: TEAL}}>76</div>
            <Dots since={since} t={t} />
            <div style={{...big, fontSize: 56, color: TEAL, opacity: fade(t, T_EVERY)}}>TODOS POSITIVOS</div>
          </Card>
        );
      case 2:
        return (
          <Card>
            <div style={{transform: 'scale(0.82)', transformOrigin: 'center top', marginBottom: -70}}>
              <Dots since={99} t={t} />
            </div>
            <Pill big="28" tag="37%" tagOp={fade(t, T_PCT)} text="CONFIRMADOS EM HUMANOS" color={TEAL} op={fade(t, T_CONFIRM)} />
            <Pill big="14" tag="18%" tagOp={fade(t, T_CONTRA + 0.3)} text="CONTRARIADOS" color={AMBER} op={fade(t, T_CONTRA)} />
            <Pill big="34" tag="45%" tagOp={fade(t, T_UNTEST + 0.3)} text="NUNCA TESTADOS EM PESSOAS" color={GREY} op={fade(t, T_UNTEST)} />
          </Card>
        );
      case 3:
        return (
          <Card>
            <div style={{display: 'flex', gap: 60, alignItems: 'flex-end'}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
                <Bars counts={[110]} color={GREY} op={fade(since, 0.2)} />
                <div style={{...big, fontSize: 36, color: GREY, opacity: fade(since, 0.2)}}>UMA QUANTIDADE</div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
                <Bars counts={[70, 120, 180]} color={TEAL} op={fade(t, T_MORE)} />
                <div style={{...big, fontSize: 36, color: TEAL, opacity: fade(t, T_MORE)}}>VÁRIAS QUANTIDADES</div>
              </div>
            </div>
            <div style={{...big, fontSize: 54, color: WHITE, opacity: fade(t, T_MORE + 1.6)}}>MAIS CHANCE DE SE REPETIR</div>
          </Card>
        );
      case 4:
        return (
          <Card>
            <div style={{...big, fontSize: 70, color: AMBER, opacity: fade(since, 0.1)}}>COM CAUTELA</div>
            <div style={{...big, fontSize: 46, opacity: fade(since, 0.6), whiteSpace: 'normal', maxWidth: 780}}>AO LEVAR ACHADOS DE ANIMAIS PARA PESSOAS</div>
            <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 34, color: '#9fb4bc', textAlign: 'center', maxWidth: 780, lineHeight: 1.3, opacity: fade(since, 1.2)}}>
              Estudos muito citados, revistas importantes.<br />Hackam e Redelmeier, JAMA, 2006.
            </div>
          </Card>
        );
      default:
        return null;
    }
  })();

  return (
    <AbsoluteFill style={{background: BG}}>
      <Audio src={staticFile('p01-vo-pt.mp3')} />
      <Audio src={staticFile('music.wav')} volume={0.4} />
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 90}}>
        <Logo small />
      </AbsoluteFill>
      <Flag code="br" />

      <AbsoluteFill style={{opacity: 1 - endOp}}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 205}}>
          <div style={{transform: enter >= 1 ? 'none' : `scale(${interpolate(enter, [0, 1], [0.85, 1])})`, opacity: enter, background: TEAL_DEEP, border: `5px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 52, letterSpacing: 2, color: WHITE, textAlign: 'center', whiteSpace: 'nowrap'}}>{label}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 320}}>
          <div style={{transform: enter >= 1 ? 'none' : `scale(${interpolate(enter, [0, 1], [0.94, 1])})`, opacity: enter}}>{body}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 6}}>
          <Buddy size={380} />
        </AbsoluteFill>
      </AbsoluteFill>

      {showEnd || endOp > 0 ? (
        <AbsoluteFill style={{opacity: endOp, background: BG}}>
          <Glow />
          <Flag code="br" />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 44}}>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 50px', fontFamily: anton.fontFamily, fontSize: 46, color: WHITE, letterSpacing: 3}}>CIÊNCIA DOS PEPTÍDEOS</div>
            <Buddy size={420} />
            <div style={{background: TEAL_DEEP, border: `6px solid ${TEAL}`, borderRadius: 40, padding: '26px 56px', fontFamily: anton.fontFamily, fontSize: 62, color: WHITE, textAlign: 'center', maxWidth: 980, lineHeight: 1.1}}>UM ESTUDO EM CAMUNDONGOS<br />É UMA PERGUNTA</div>
            <Logo />
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '24px 60px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 52, color: WHITE, opacity: fade(t, CUES[5] + 0.6)}}>buddypept.com</div>
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 44, letterSpacing: 2, color: WHITE, opacity: fade(t, CUES[5] + 1.0)}}>SIGA PARA VER MAIS</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 28, color: '#5d7078', opacity: fade(t, CUES[5] + 1.4)}}>Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.</div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const P01Root: React.FC = () => (
  <>
    <Composition id="P01" component={P01} durationInFrames={FPS * P01_DURATION} fps={FPS} width={1080} height={1920} />
  </>
);
