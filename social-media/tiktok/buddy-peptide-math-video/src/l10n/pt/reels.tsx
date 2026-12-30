import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from '../../Video';
import {BuddyW as Buddy} from '../BuddyW';

// Reels for posts 3, 6 and 7. Copy and sources: Drive, Strategy and Reports, BuddyPept_Posts2-8_Copy_DRAFT_2026-12-01.md
// Scene cues come from each p0X/vo-raw.srt plus the 1.0 s pre-roll in public/p0X-vo-pt.mp3.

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
      <Flag code="br" />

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
          <Flag code="br" />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 44}}>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 50px', fontFamily: anton.fontFamily, fontSize: 46, color: WHITE, letterSpacing: 3}}>CIÊNCIA DOS PEPTÍDEOS</div>
            <Buddy size={420} />
            <div style={{background: TEAL_DEEP, border: `6px solid ${TEAL}`, borderRadius: 40, padding: '26px 56px', fontFamily: anton.fontFamily, fontSize: 62, color: WHITE, textAlign: 'center', maxWidth: 980, lineHeight: 1.1}}>{endTitle}</div>
            <Logo />
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '24px 60px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 52, color: WHITE, opacity: fade(t, cues[last] + 0.6)}}>buddypept.com</div>
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 44, letterSpacing: 2, color: WHITE, opacity: fade(t, cues[last] + 1.0)}}>SIGA PARA VER MAIS</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 28, color: '#5d7078', opacity: fade(t, cues[last] + 1.4)}}>Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.</div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Post 3: check any claim in one minute
const P03_CUES = [1.1, 3.9, 14.7, 19.875, 26.25, 30.737];
const P03_END = 33.33;
export const P03_DURATION = Math.ceil(P03_END + 1);
const SITES = ['PUBMED', 'CLINICALTRIALS.GOV', 'DAILYMED'];
const SITE_NOTE = ['ÍNDICE DE ESTUDOS PUBLICADOS', 'ESTUDOS REGISTRADOS', 'BULAS OFICIAIS ENVIADAS À FDA'];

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
    voFile="p03-vo-pt.mp3"
    cues={P03_CUES}
    labels={['CONFIRA TRÊS LUGARES', 'LUGAR 1', 'LUGAR 2', 'LUGAR 3', 'AINDA NADA?']}
    endTitle={<>PERGUNTE DE<br />ONDE VEIO</>}
    body={(scene, since, t) => {
      if (scene === 0) {
        return (
          <Card>
            <div style={{...big, fontSize: 62, color: AMBER}}>ANTES DE ACREDITAR</div>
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
            {scene === 1 ? <div style={{...big, fontSize: 44, whiteSpace: 'normal', maxWidth: 780, opacity: fade(t, 10.675)}}>O QUE FOI ESTUDADO. EM QUEM.</div> : null}
          </Card>
        );
      }
      return (
        <Card>
          <div style={{...big, fontSize: 62, whiteSpace: 'normal', maxWidth: 780}}>NÃO APARECE EM NENHUM DOS TRÊS?</div>
          <div style={{...big, fontSize: 130, color: AMBER, opacity: fade(since, 1.0)}}>?</div>
          <div style={{...big, fontSize: 60, color: TEAL, opacity: fade(since, 1.8)}}>PERGUNTE DE ONDE VEIO</div>
        </Card>
      );
    }}
  />
);

// ---------------------------------------------------------------- Post 6: half-life is a clock, not a countdown
const P06_CUES = [1.1, 4.4, 7.412, 10.125, 12.037, 14.05, 16.937, 18.937, 22.2];
const P06_END = 24.78;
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
    voFile="p06-vo-pt.mp3"
    cues={P06_CUES}
    labels={['UM RELÓGIO', 'O QUE É MEIA-VIDA', 'UMA MEIA-VIDA', 'DUAS MEIAS-VIDAS', 'TRÊS MEIAS-VIDAS', 'A VELOCIDADE DA QUEDA', 'NÃO É UM CRONOGRAMA', 'SOBRE HORÁRIOS']}
    endTitle={<>UM RELÓGIO, NÃO UMA<br />CONTAGEM REGRESSIVA</>}
    body={(scene, since) => {
      const remaining = scene <= 1 ? 1 : scene === 2 ? 0.5 : scene === 3 ? 0.25 : scene === 4 ? 0.125 : 0.125;
      const stepText = ['', '', 'RESTA 1/2', 'RESTA 1/4', 'RESTA 1/8'][scene] ?? '';
      return (
        <Card>
          {scene === 0 ? (
            <>
              <div style={{...big, fontSize: 70, color: TEAL}}>MEIA-VIDA</div>
              <div style={{...big, fontSize: 56, color: AMBER, opacity: fade(since, 0.5)}}>UM RELÓGIO,</div>
              <div style={{...big, fontSize: 56, color: AMBER, opacity: fade(since, 1.0)}}>NÃO UMA CONTAGEM REGRESSIVA</div>
            </>
          ) : scene <= 4 ? (
            <>
              <Blocks remaining={remaining} fillT={since} />
              {scene === 1 ? <div style={{...big, fontSize: 52, whiteSpace: 'normal', maxWidth: 780}}>O TEMPO PARA UMA CONCENTRAÇÃO CAIR PELA METADE</div> : <div style={{...big, fontSize: 110, color: AMBER}}>{stepText}</div>}
            </>
          ) : scene === 5 ? (
            <>
              <Blocks remaining={0.125} fillT={since} />
              <div style={{...big, fontSize: 56, whiteSpace: 'normal', maxWidth: 780}}>A VELOCIDADE COM QUE UM NÍVEL CAI</div>
            </>
          ) : scene === 6 ? (
            <div style={{...big, fontSize: 80, color: AMBER, whiteSpace: 'normal', maxWidth: 780}}>NÃO É UM CRONOGRAMA PARA NINGUÉM</div>
          ) : (
            <>
              <div style={{...big, fontSize: 60, whiteSpace: 'normal', maxWidth: 780}}>PERGUNTAS SOBRE HORÁRIOS SÃO PARA UM PROFISSIONAL DE SAÚDE</div>
              <div style={note}>Fonte: StatPearls, Elimination Half-Life of Drugs, 2025</div>
            </>
          )}
        </Card>
      );
    }}
  />
);

// ---------------------------------------------------------------- Post 7: what a calculator cannot tell you
const P07_CUES = [1.1, 3.437, 5.812, 11.1, 14.725, 16.6, 20.125, 21.875];
const P07_END = 24.45;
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
    voFile="p07-vo-pt.mp3"
    cues={P07_CUES}
    labels={['A ARITMÉTICA', 'ELA NÃO DECIDE', 'PÓ + LÍQUIDO', 'QUANTIDADE DESEJADA', 'É SÓ ISSO', 'O QUE SIGNIFICAM', 'A MATEMÁTICA NÃO MENTE']}
    endTitle={<>A MATEMÁTICA<br />NÃO MENTE</>}
    body={(scene, since) => (
      <Card>
        {scene === 0 ? (
          <>
            <div style={{...big, fontSize: 64}}>UMA CALCULADORA FAZ</div>
            <div style={{...big, fontSize: 110, color: TEAL, opacity: fade(since, 0.6)}}>A ARITMÉTICA</div>
          </>
        ) : scene === 1 ? (
          <>
            <div style={{...big, fontSize: 64}}>ELA NÃO PODE DECIDIR</div>
            <div style={{...big, fontSize: 90, color: AMBER, opacity: fade(since, 0.6)}}>NADA POR VOCÊ</div>
          </>
        ) : scene === 2 ? (
          <>
            <Row left="5 mg" mid="+ 2 mL" right="2,5 mg/mL" op={fade(since, 0.8)} />
            <div style={{...big, fontSize: 48, color: TEAL, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 2.6)}}>PÓ E LÍQUIDO DÃO UMA CONCENTRAÇÃO</div>
            <div style={note}>Apenas um exemplo.</div>
          </>
        ) : scene === 3 ? (
          <>
            <Row left="1 mg" mid={'÷ 2,5 mg/mL'} right="0,4 mL" op={fade(since, 0.6)} />
            <div style={{...big, fontSize: 48, color: TEAL, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 1.8)}}>UMA QUANTIDADE DESEJADA DÁ UM VOLUME</div>
            <div style={note}>Apenas um exemplo.</div>
          </>
        ) : scene === 4 ? (
          <div style={{...big, fontSize: 110, color: TEAL}}>SÓ MATEMÁTICA</div>
        ) : scene === 5 ? (
          <>
            <div style={{...big, fontSize: 56}}>O QUE OS NÚMEROS SIGNIFICAM</div>
            <div style={{...big, fontSize: 52, color: AMBER, whiteSpace: 'normal', maxWidth: 780, opacity: fade(since, 0.9)}}>CABE A UM PROFISSIONAL DE SAÚDE</div>
          </>
        ) : (
          <div style={{...big, fontSize: 84, color: TEAL, whiteSpace: 'normal', maxWidth: 780}}>A MATEMÁTICA NÃO MENTE</div>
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
