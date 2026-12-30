import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from '../../Video';
import {BuddyW as Buddy} from '../BuddyW';

// Reels for posts 3, 6 and 7. Copy and sources: Drive, Strategy and Reports, BuddyPept_Posts2-8_Copy_DRAFT_2026-12-01.md
// Scene cues come from each p0X/vo-raw.srt plus the 1.0 s pre-roll in public/p0X-vo-es.mp3.

const anton = loadAnton();
const archivo = loadArchivo();

const AMBER = '#f59e0b';
const PANEL = '#0b161b';

const fade = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Card: React.FC<{children: React.ReactNode; height?: number}> = ({children, height = 1000}) => (
  <div style={{width: 900, height, background: PANEL, border: `5px solid ${TEAL}`, borderRadius: 44, padding: 40, boxSizing: 'border-box', boxShadow: '0 0 70px rgba(42,182,201,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}>
    {children}
  </div>
);

const big: React.CSSProperties = {fontFamily: anton.fontFamily, fontSize: 64, color: WHITE, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.1};
const note: React.CSSProperties = {fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 28, color: '#7e96a0', textAlign: 'center'};

type ShellProps = {
  voFile: string;
  cues: number[]; // scene start times; the last cue starts the end card
  labels: string[];
  endTitle: React.ReactNode;
  body: (scene: number, since: number, t: number) => React.ReactNode;
};

const Shell: React.FC<ShellProps> = ({voFile, cues, labels, endTitle, body}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const last = cues.length - 1;
  let scene = 0;
  cues.forEach((c, i) => {
    if (t >= c) scene = i;
  });
  const since = t - cues[scene];
  const enter = Math.max(0, Math.min(1, since / 0.4));
  const endOp = fade(t, cues[last] - 0.1, 0.5);
  const label = labels[Math.min(scene, labels.length - 1)];
  return (
    <AbsoluteFill style={{background: BG}}>
      <Audio src={staticFile(voFile)} />
      <Audio src={staticFile('music.wav')} volume={0.4} />
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 90}}>
        <Logo small />
      </AbsoluteFill>
      <Flag code="mx" />

      <AbsoluteFill style={{opacity: 1 - endOp}}>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 205}}>
          <div style={{transform: enter >= 1 ? 'none' : `scale(${interpolate(enter, [0, 1], [0.85, 1])})`, opacity: enter, background: TEAL_DEEP, border: `5px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 52, letterSpacing: 2, color: WHITE, textAlign: 'center', whiteSpace: 'nowrap'}}>{label}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 320}}>
          <div style={{transform: enter >= 1 ? 'none' : `scale(${interpolate(enter, [0, 1], [0.94, 1])})`, opacity: enter}}>{scene < last ? body(scene, since, t) : null}</div>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 6}}>
          <Buddy size={380} />
        </AbsoluteFill>
      </AbsoluteFill>

      {endOp > 0 ? (
        <AbsoluteFill style={{opacity: endOp, background: BG}}>
          <Glow />
          <Flag code="mx" />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 44}}>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 50px', fontFamily: anton.fontFamily, fontSize: 46, color: WHITE, letterSpacing: 3}}>CIENCIA DE PÉPTIDOS</div>
            <Buddy size={420} />
            <div style={{background: TEAL_DEEP, border: `6px solid ${TEAL}`, borderRadius: 40, padding: '26px 56px', fontFamily: anton.fontFamily, fontSize: 62, color: WHITE, textAlign: 'center', maxWidth: 980, lineHeight: 1.1}}>{endTitle}</div>
            <Logo />
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '24px 60px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 52, color: WHITE, opacity: fade(t, cues[last] + 0.6)}}>buddypept.com</div>
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 44, letterSpacing: 2, color: WHITE, opacity: fade(t, cues[last] + 1.0)}}>SÍGUENOS PARA MÁS</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 28, color: '#5d7078', opacity: fade(t, cues[last] + 1.4)}}>Contenido educativo. No es consejo médico. Solo para fines de investigación.</div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Post 3: check any claim in one minute
const P03_CUES = [1.1, 4.645, 17.419, 24.138, 32.445, 37.992];
const P03_END = 40.22;
export const P03_DURATION = Math.ceil(P03_END + 1);
const SITES = ['PUBMED', 'CLINICALTRIALS.GOV', 'DAILYMED'];
const SITE_NOTE = ['ÍNDICE DE ESTUDIOS PUBLICADOS', 'ESTUDIOS REGISTRADOS', 'ETIQUETAS OFICIALES ANTE LA FDA'];

const SiteList: React.FC<{active: number}> = ({active}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 780}}>
    {SITES.map((s, i) => {
      const hot = active === i;
      const all = active === -1;
      return (
        <div key={s} style={{display: 'flex', alignItems: 'center', gap: 24, border: `5px solid ${hot || all ? TEAL : '#27414a'}`, background: hot ? TEAL_DEEP : '#05090c', borderRadius: 28, padding: '22px 30px'}}>
          <div style={{fontFamily: anton.fontFamily, fontSize: 64, color: hot || all ? AMBER : '#4a6a75', minWidth: 56}}>{i + 1}</div>
          <div style={{fontFamily: anton.fontFamily, fontSize: 50, letterSpacing: 2, color: hot || all ? WHITE : '#4a6a75'}}>{s}</div>
        </div>
      );
    })}
  </div>
);

export const P03: React.FC = () => (
  <Shell
    voFile="p03-vo-es.mp3"
    cues={P03_CUES}
    labels={['REVISA TRES LUGARES', 'LUGAR 1', 'LUGAR 2', 'LUGAR 3', '¿TODAVÍA NADA?']}
    endTitle={<>PREGUNTA DE<br />DÓNDE SALIÓ</>}
    body={(scene, since, t) => {
      if (scene === 0) {
        return (
          <Card>
            <div style={{...big, fontSize: 62, color: AMBER}}>ANTES DE CREERLO</div>
            <SiteList active={-1} />
          </Card>
        );
      }
      if (scene >= 1 && scene <= 3) {
        const a = scene - 1;
        return (
          <Card>
            <SiteList active={a} />
            <div style={{...big, fontSize: 46, color: TEAL, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 0.3)}}>{SITE_NOTE[a]}</div>
            {scene === 1 ? <div style={{...big, fontSize: 44, whiteSpace: 'normal', maxWidth: 780, opacity: fade(t, 12.822)}}>QUÉ SE ESTUDIÓ. EN QUIÉN.</div> : null}
          </Card>
        );
      }
      return (
        <Card>
          <div style={{...big, fontSize: 62, whiteSpace: 'normal', maxWidth: 780}}>¿NO APARECE EN NINGUNO DE LOS TRES?</div>
          <div style={{...big, fontSize: 130, color: AMBER, opacity: fade(since, 1.0)}}>?</div>
          <div style={{...big, fontSize: 60, color: TEAL, opacity: fade(since, 1.8)}}>PREGUNTA DE DÓNDE SALIÓ</div>
        </Card>
      );
    }}
  />
);

// ---------------------------------------------------------------- Post 6: half-life is a clock, not a countdown
const P06_CUES = [1.1, 5.088, 9.346, 12.888, 15.583, 18.434, 21.585, 24.111, 28.395];
const P06_END = 30.62;
export const P06_DURATION = Math.ceil(P06_END + 1);
const HALF_STEPS = [1, 0.5, 0.25, 0.125];

const Blocks: React.FC<{remaining: number; fillT: number}> = ({remaining, fillT}) => (
  <div style={{display: 'flex', gap: 14}}>
    {Array.from({length: 8}).map((_, i) => {
      const on = i < Math.round(remaining * 8);
      return <div key={i} style={{width: 78, height: 230, borderRadius: 14, background: on ? TEAL : 'transparent', border: `5px solid ${on ? TEAL : '#27414a'}`, opacity: on ? 1 : 0.7}} />;
    })}
  </div>
);

export const P06: React.FC = () => (
  <Shell
    voFile="p06-vo-es.mp3"
    cues={P06_CUES}
    labels={['UN RELOJ', 'QUÉ ES LA VIDA MEDIA', 'UNA VIDA MEDIA', 'DOS VIDAS MEDIAS', 'TRES VIDAS MEDIAS', 'QUÉ TAN RÁPIDO BAJA', 'NO ES UN HORARIO', 'SOBRE LOS TIEMPOS']}
    endTitle={<>UN RELOJ, NO UNA<br />CUENTA REGRESIVA</>}
    body={(scene, since) => {
      const remaining = scene <= 1 ? 1 : scene === 2 ? 0.5 : scene === 3 ? 0.25 : scene === 4 ? 0.125 : 0.125;
      const stepText = ['', '', 'QUEDA 1/2', 'QUEDA 1/4', 'QUEDA 1/8'][scene] ?? '';
      return (
        <Card>
          {scene === 0 ? (
            <>
              <div style={{...big, fontSize: 70, color: TEAL}}>VIDA MEDIA</div>
              <div style={{...big, fontSize: 56, color: AMBER, opacity: fade(since, 0.5)}}>UN RELOJ,</div>
              <div style={{...big, fontSize: 56, color: AMBER, opacity: fade(since, 1.0)}}>NO UNA CUENTA REGRESIVA</div>
            </>
          ) : scene <= 4 ? (
            <>
              <Blocks remaining={remaining} fillT={since} />
              {scene === 1 ? <div style={{...big, fontSize: 52, whiteSpace: 'normal', maxWidth: 780}}>EL TIEMPO EN QUE UNA CONCENTRACIÓN BAJA A LA MITAD</div> : <div style={{...big, fontSize: 110, color: AMBER}}>{stepText}</div>}
            </>
          ) : scene === 5 ? (
            <>
              <Blocks remaining={0.125} fillT={since} />
              <div style={{...big, fontSize: 56, whiteSpace: 'normal', maxWidth: 780}}>QUÉ TAN RÁPIDO BAJA UN NIVEL</div>
            </>
          ) : scene === 6 ? (
            <div style={{...big, fontSize: 80, color: AMBER, whiteSpace: 'normal', maxWidth: 780}}>NO ES UN HORARIO PARA NADIE</div>
          ) : (
            <>
              <div style={{...big, fontSize: 60, whiteSpace: 'normal', maxWidth: 780}}>LAS PREGUNTAS SOBRE TIEMPOS SON PARA UN PROFESIONAL CLÍNICO</div>
              <div style={note}>Fuente: StatPearls, Elimination Half-Life of Drugs, 2025</div>
            </>
          )}
        </Card>
      );
    }}
  />
);

// ---------------------------------------------------------------- Post 7: what a calculator cannot tell you
const P07_CUES = [1.1, 4.138, 6.859, 13.07, 17.328, 20.257, 25.023, 27.679];
const P07_END = 29.92;
export const P07_DURATION = Math.ceil(P07_END + 1);

const Row: React.FC<{left: string; mid?: string; right: string; color?: string; op?: number}> = ({left, mid, right, color = TEAL, op = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: op}}>
    <div style={{border: `4px solid ${color}`, borderRadius: 22, padding: '14px 26px', fontFamily: anton.fontFamily, fontSize: 44, color: WHITE, background: '#05090c', whiteSpace: 'nowrap'}}>{left}</div>
    {mid ? <div style={{fontFamily: anton.fontFamily, fontSize: 40, color: '#9fb4bc'}}>{mid}</div> : null}
    <div style={{fontFamily: anton.fontFamily, fontSize: 50, color: AMBER}}>{'→'}</div>
    <div style={{borderRadius: 22, padding: '14px 26px', fontFamily: anton.fontFamily, fontSize: 44, color: '#05090c', background: color, whiteSpace: 'nowrap'}}>{right}</div>
  </div>
);

export const P07: React.FC = () => (
  <Shell
    voFile="p07-vo-es.mp3"
    cues={P07_CUES}
    labels={['LA ARITMÉTICA', 'NO PUEDE DECIDIR', 'POLVO + LÍQUIDO', 'CANTIDAD OBJETIVO', 'ESO ES TODO', 'LO QUE SIGNIFICAN', 'LOS NÚMEROS NO MIENTEN']}
    endTitle={<>LAS MATEMÁTICAS<br />NO MIENTEN</>}
    body={(scene, since) => (
      <Card>
        {scene === 0 ? (
          <>
            <div style={{...big, fontSize: 64}}>UNA CALCULADORA HACE</div>
            <div style={{...big, fontSize: 110, color: TEAL, opacity: fade(since, 0.6)}}>LA ARITMÉTICA</div>
          </>
        ) : scene === 1 ? (
          <>
            <div style={{...big, fontSize: 64}}>NO PUEDE DECIDIR</div>
            <div style={{...big, fontSize: 90, color: AMBER, opacity: fade(since, 0.6)}}>NADA POR TI</div>
          </>
        ) : scene === 2 ? (
          <>
            <Row left="5 mg" mid="+ 2 mL" right="2.5 mg/mL" op={fade(since, 0.8)} />
            <div style={{...big, fontSize: 48, color: TEAL, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 2.6)}}>POLVO Y LÍQUIDO DAN UNA CONCENTRACIÓN</div>
            <div style={note}>Solo un ejemplo.</div>
          </>
        ) : scene === 3 ? (
          <>
            <Row left="1 mg" mid={'÷ 2.5 mg/mL'} right="0.4 mL" op={fade(since, 0.6)} />
            <div style={{...big, fontSize: 48, color: TEAL, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 1.8)}}>UNA CANTIDAD OBJETIVO DA UN VOLUMEN</div>
            <div style={note}>Solo un ejemplo.</div>
          </>
        ) : scene === 4 ? (
          <div style={{...big, fontSize: 110, color: TEAL}}>SOLO MATEMÁTICAS</div>
        ) : scene === 5 ? (
          <>
            <div style={{...big, fontSize: 56}}>LO QUE SIGNIFICAN LOS NÚMEROS</div>
            <div style={{...big, fontSize: 52, color: AMBER, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 0.9)}}>LE CORRESPONDE A UN PROFESIONAL DE LA SALUD</div>
          </>
        ) : (
          <div style={{...big, fontSize: 84, color: TEAL, whiteSpace: 'normal', maxWidth: 780}}>LAS MATEMÁTICAS NO MIENTEN</div>
        )}
      </Card>
    )}
  />
);

export const ReelsRoot: React.FC = () => (
  <>
    <Composition id="P03" component={P03} durationInFrames={FPS * P03_DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="P06" component={P06} durationInFrames={FPS * P06_DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="P07" component={P07} durationInFrames={FPS * P07_DURATION} fps={FPS} width={1080} height={1920} />
  </>
);
