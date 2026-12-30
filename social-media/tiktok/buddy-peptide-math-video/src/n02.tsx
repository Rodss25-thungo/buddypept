import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from './Video';
import {BuddyW as Buddy} from './l10n/BuddyW';

// N02 carousel, 1080x1350 (4:5). Script: Drive, Content Builds 2026-12, N02 Zero before none after.
const anton = loadAnton();
const archivo = loadArchivo();
const AMBER = '#f59e0b';
const PANEL = '#0b161b';

type Lang = 'en' | 'es' | 'pt';
type Copy = {
  flag: 'us' | 'mx' | 'br';
  cover: {title: string; body: string; swipe: string};
  bad1: {big: string; reads: string; write: string; fix: string; note: string};
  bad2: {big: string; reads: string; write: string; fix: string; note: string};
  math: {title: string; a: string; b: string; line: string};
  rule: {title: string; yes: string[]; no: string[]; yesL: string; noL: string; source: string};
  end: {title: string; follow: string; label: string; disclaimer: string};
};

const COPY: Record<Lang, Copy> = {
  en: {
    flag: 'us',
    cover: {title: 'ZERO BEFORE, NONE AFTER', body: 'One dot can change a number tenfold.', swipe: 'SWIPE'},
    bad1: {big: '.5', reads: 'EASY TO READ AS 5', write: 'WRITE', fix: '0.5', note: '0.5 is half. 5 is ten times more.'},
    bad2: {big: '5.0', reads: 'EASY TO READ AS 50', write: 'WRITE', fix: '5', note: '5 is five. 50 is ten times more.'},
    math: {title: 'THE MATH', a: '0.5 → 5', b: '5 → 50', line: 'The dot is small. The error is not.'},
    rule: {title: 'THE RULE', yes: ['0.5', '5'], no: ['.5', '5.0'], yesL: 'YES', noL: 'NO', source: 'Source: FDA medication-error guidance, 2024'},
    end: {title: 'SAVE THIS FOR THE NEXT NUMBER', follow: 'FOLLOW US FOR MORE', label: 'PEPTIDE MATH', disclaimer: 'Educational content. Not medical advice. For research purposes only.'},
  },
  es: {
    flag: 'mx',
    cover: {title: 'CERO ANTES, NINGUNO DESPUÉS', body: 'Un punto puede cambiar un número por diez.', swipe: 'DESLIZA'},
    bad1: {big: '.5', reads: 'FÁCIL DE LEER COMO 5', write: 'ESCRIBE', fix: '0.5', note: '0.5 es la mitad. 5 es diez veces más.'},
    bad2: {big: '5.0', reads: 'FÁCIL DE LEER COMO 50', write: 'ESCRIBE', fix: '5', note: '5 es cinco. 50 es diez veces más.'},
    math: {title: 'LA CUENTA', a: '0.5 → 5', b: '5 → 50', line: 'El punto es pequeño. El error no.'},
    rule: {title: 'LA REGLA', yes: ['0.5', '5'], no: ['.5', '5.0'], yesL: 'SÍ', noL: 'NO', source: 'Fuente: guía de la FDA sobre errores de medicación, 2024'},
    end: {title: 'GUARDA ESTO PARA EL PRÓXIMO NÚMERO', follow: 'SÍGUENOS PARA MÁS', label: 'MATEMÁTICA DE PÉPTIDOS', disclaimer: 'Contenido educativo. No es consejo médico. Solo para fines de investigación.'},
  },
  pt: {
    flag: 'br',
    cover: {title: 'ZERO ANTES, NENHUM DEPOIS', body: 'Uma vírgula pode mudar um número em dez vezes.', swipe: 'DESLIZE'},
    bad1: {big: ',5', reads: 'FÁCIL DE LER COMO 5', write: 'ESCREVA', fix: '0,5', note: '0,5 é a metade. 5 é dez vezes mais.'},
    bad2: {big: '5,0', reads: 'FÁCIL DE LER COMO 50', write: 'ESCREVA', fix: '5', note: '5 é cinco. 50 é dez vezes mais.'},
    math: {title: 'A CONTA', a: '0,5 → 5', b: '5 → 50', line: 'A vírgula é pequena. O erro não.'},
    rule: {title: 'A REGRA', yes: ['0,5', '5'], no: [',5', '5,0'], yesL: 'SIM', noL: 'NÃO', source: 'Fonte: orientação da FDA sobre erros de medicação, 2024'},
    end: {title: 'SALVE PARA O PRÓXIMO NÚMERO', follow: 'SIGA A GENTE PARA MAIS', label: 'MATEMÁTICA DE PEPTÍDEOS', disclaimer: 'Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.'},
  },
};

const frameStyle: React.CSSProperties = {width: 920, height: 1060, boxSizing: 'border-box', background: PANEL, border: `5px solid ${TEAL}`, borderRadius: 44, padding: '44px 48px', boxShadow: '0 0 70px rgba(42,182,201,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, textAlign: 'center'};
const pill = (bg: string, bd: string): React.CSSProperties => ({background: bg, border: `4px solid ${bd}`, borderRadius: 999, padding: '10px 40px', fontFamily: anton.fontFamily, fontSize: 40, letterSpacing: 2, color: WHITE});
const body: React.CSSProperties = {fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 42, lineHeight: 1.3, color: '#dbe7eb', maxWidth: 820};

const Bad: React.FC<{d: Copy['bad1']}> = ({d}) => (
  <>
    <div style={{fontFamily: anton.fontFamily, fontSize: 300, lineHeight: 1, color: AMBER}}>{d.big}</div>
    <div style={pill(TEAL_DEEP, TEAL)}>{d.reads}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
      <div style={{fontFamily: anton.fontFamily, fontSize: 56, letterSpacing: 2, color: WHITE}}>{d.write}</div>
      <div style={{fontFamily: anton.fontFamily, fontSize: 150, lineHeight: 1, color: TEAL}}>{d.fix}</div>
    </div>
    <div style={body}>{d.note}</div>
  </>
);

const Row: React.FC<{text: string}> = ({text}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
    <div style={{fontFamily: anton.fontFamily, fontSize: 130, color: WHITE}}>{text}</div>
    <div style={{fontFamily: anton.fontFamily, fontSize: 130, color: AMBER}}>×10</div>
  </div>
);

const Col: React.FC<{label: string; items: string[]; color: string}> = ({label, items, color}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: 380}}>
    <div style={{...pill(color === TEAL ? TEAL_DEEP : '#3a1c10', color), fontSize: 44}}>{label}</div>
    {items.map((t) => (
      <div key={t} style={{fontFamily: anton.fontFamily, fontSize: 150, lineHeight: 1.05, color: color === TEAL ? WHITE : AMBER}}>{t}</div>
    ))}
  </div>
);

export const N02: React.FC<{lang: Lang; index: number}> = ({lang, index}) => {
  const c = COPY[lang];
  return (
    <AbsoluteFill style={{background: BG}}>
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 60}}>
        <Logo small />
      </AbsoluteFill>
      <Flag code={c.flag} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 100, paddingBottom: 70}}>
        <div style={frameStyle}>
          {index === 0 ? (
            <>
              <div style={{fontFamily: anton.fontFamily, fontSize: 104, color: WHITE, lineHeight: 1.08}}>{c.cover.title}</div>
              <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 44, color: TEAL}}>{c.cover.body}</div>
              <div style={{fontFamily: anton.fontFamily, fontSize: 40, letterSpacing: 3, color: AMBER}}>{c.cover.swipe}</div>
            </>
          ) : index === 1 ? (
            <Bad d={c.bad1} />
          ) : index === 2 ? (
            <Bad d={c.bad2} />
          ) : index === 3 ? (
            <>
              <div style={pill(TEAL_DEEP, TEAL)}>{c.math.title}</div>
              <Row text={c.math.a} />
              <Row text={c.math.b} />
              <div style={body}>{c.math.line}</div>
            </>
          ) : index === 4 ? (
            <>
              <div style={pill(TEAL_DEEP, TEAL)}>{c.rule.title}</div>
              <div style={{display: 'flex', gap: 40}}>
                <Col label={c.rule.yesL} items={c.rule.yes} color={TEAL} />
                <Col label={c.rule.noL} items={c.rule.no} color={AMBER} />
              </div>
              <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 26, color: '#7e96a0'}}>{c.rule.source}</div>
            </>
          ) : (
            <>
              <div style={{fontFamily: anton.fontFamily, fontSize: 70, color: WHITE, lineHeight: 1.1}}>{c.end.title}</div>
              <Buddy size={260} />
              <div style={{fontFamily: anton.fontFamily, fontSize: 34, letterSpacing: 3, color: AMBER}}>{c.end.label}</div>
              <div style={pill(TEAL_DEEP, TEAL)}>{c.end.follow}</div>
              <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '14px 44px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 40, color: WHITE}}>buddypept.com</div>
              <div style={{fontFamily: archivo.fontFamily, fontSize: 24, color: '#5d7078'}}>{c.end.disclaimer}</div>
            </>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const N02Root: React.FC = () => (
  <Composition id="N02" component={N02} durationInFrames={60} fps={FPS} width={1080} height={1350} defaultProps={{lang: 'en' as Lang, index: 0}} />
);
