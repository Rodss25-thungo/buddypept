import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from '../../Video';
import {BuddyW as Buddy} from '../BuddyW';

// Carousel slides, 1080x1350 (4:5). One composition, many decks. Each slide is rendered as a still.
// Deck copy and sources: Drive, Strategy and Reports, BuddyPept_Posts2-8_Copy_DRAFT_2026-12-01.md

const anton = loadAnton();
const archivo = loadArchivo();

const AMBER = '#f59e0b';
const GREY = '#6b7f88';
const PANEL = '#0b161b';

type Visual =
  | {kind: 'ladder'; on: number[]}
  | {kind: 'scale'; marks: number[]}
  | {kind: 'ratio'; peptide: number}
  | {kind: 'none'};

type SlideSpec = {
  kind?: 'cover' | 'content' | 'end';
  kicker?: string;
  title: string;
  body?: string;
  big?: string;
  visual?: Visual;
  source?: string;
};

const RUNGS = ['REVISÃO SISTEMÁTICA', 'ENSAIO RANDOMIZADO', 'COORTE / CASO-CONTROLE', 'RELATO DE CASO', 'ESTUDO EM ANIMAIS', 'CÉLULAS EM PLACA'];

export const DECKS: Record<string, SlideSpec[]> = {
 "p02": [
  {
   "kind": "cover",
   "title": "NEM TODA EVIDÊNCIA TEM O MESMO PESO",
   "body": "Uma escada comum, de baixo para cima."
  },
  {
   "kicker": "OS DEGRAUS DE BAIXO",
   "title": "CÉLULAS EM PLACA, DEPOIS UM ANIMAL",
   "body": "Mostram que um efeito é possível. De 76 estudos em animais muito citados, 28 (37%) foram confirmados em ensaios randomizados em humanos.",
   "visual": {
    "kind": "ladder",
    "on": [
     4,
     5
    ]
   },
   "source": "Hackam e Redelmeier, JAMA, 2006"
  },
  {
   "kicker": "OS DEGRAUS DO MEIO",
   "title": "UM CASO, DEPOIS GRUPOS",
   "body": "Um relato de caso descreve uma ou poucas pessoas. Estudos de coorte e de caso-controle comparam grupos, mas os grupos podem diferir em coisas que ninguém mediu.",
   "visual": {
    "kind": "ladder",
    "on": [
     2,
     3
    ]
   }
  },
  {
   "kicker": "OS DEGRAUS DE CIMA",
   "title": "UM ENSAIO, DEPOIS UMA REVISÃO",
   "body": "Um ensaio randomizado distribui as pessoas ao acaso. Uma revisão sistemática reúne os ensaios. Oxford coloca revisões sistemáticas de ensaios randomizados no Nível 1 para perguntas sobre tratamento.",
   "visual": {
    "kind": "ladder",
    "on": [
     0,
     1
    ]
   },
   "source": "Oxford CEBM, OCEBM Levels of Evidence"
  },
  {
   "kicker": "LEIA AS PALAVRAS DA MANCHETE",
   "title": "PODE. LIGADO A. EM CAMUNDONGOS.",
   "body": "\"Pode\" significa possível, não demonstrado. \"Ligado a\" significa visto junto, não que causa. \"Em camundongos\" significa ainda não testado em pessoas."
  },
  {
   "kicker": "UMA RESSALVA",
   "title": "UM GUIA, NÃO UM VEREDITO",
   "body": "A própria página de Oxford diz que as hierarquias de evidência foram \"usadas de forma um tanto inflexível, e criticadas, por décadas\".",
   "source": "Oxford CEBM, OCEBM Levels of Evidence"
  },
  {
   "kind": "end",
   "title": "SALVE PARA A PRÓXIMA MANCHETE"
  }
 ],
 "p04": [
  {
   "kind": "cover",
   "title": "98 POR CENTO PURO. 98 POR CENTO DE QUÊ?",
   "body": "Três perguntas para qualquer certificado de análise."
  },
  {
   "kicker": "PUREZA COMPARA SINAIS",
   "title": "É UMA FATIA DE UM SINAL",
   "body": "A pureza por HPLC é a porcentagem do peptídeo solicitado em relação ao total de material que absorve em 220 nm.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "O FRASCO TEM MAIS QUE PEPTÍDEO",
   "title": "PESO BRUTO VS. LÍQUIDO",
   "body": "O peso bruto inclui o peptídeo, contraíons e água aderida. O conteúdo líquido é a fração que é peptídeo. Apenas um exemplo: 80 mg em 100 mg de pó são 80%.",
   "visual": {
    "kind": "ratio",
    "peptide": 80
   },
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PERGUNTA 1",
   "title": "QUAL LOTE?",
   "body": "O certificado traz um número de lote. Confira se é o mesmo do que está na sua frente.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PERGUNTA 2",
   "title": "QUAIS TESTES?",
   "body": "O certificado de um peptídeo pode listar espectrometria de massas, pureza por HPLC e um valor de ensaio. Veja quais aparecem.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PERGUNTA 3",
   "title": "O QUE FICA DE FORA?",
   "body": "Um número de pureza não diz quanto do pó é peptídeo."
  },
  {
   "kind": "end",
   "title": "SALVE ESTA LISTA"
  }
 ],
 "p05": [
  {
   "kind": "cover",
   "title": "20 UNIDADES SÃO 0,2 mL. VEJA POR QUÊ.",
   "body": "Como ler a escala."
  },
  {
   "kicker": "O QUE É U-100",
   "title": "100 UNIDADES EM 1 mL",
   "body": "U-100 significa 100 unidades por mililitro.",
   "visual": {
    "kind": "scale",
    "marks": [
     100
    ]
   },
   "source": "Bula de insulina no DailyMed: \"100 units/mL (U-100)\""
  },
  {
   "kicker": "DIVIDA POR 100",
   "title": "DE UNIDADES PARA mL",
   "body": "10 unidades são 0,1 mL. 20 unidades são 0,2 mL. 50 unidades são 0,5 mL.",
   "visual": {
    "kind": "scale",
    "marks": [
     10,
     20,
     50
    ]
   }
  },
  {
   "kicker": "DOIS RÓTULOS",
   "title": "UM SÓ VOLUME",
   "body": "50 unidades e 0,5 mL são a mesma marca na escala.",
   "visual": {
    "kind": "scale",
    "marks": [
     50
    ]
   }
  },
  {
   "kind": "end",
   "title": "SALVE A ESCALA"
  }
 ],
 "p08": [
  {
   "kind": "cover",
   "title": "SE VOCÊ NÃO LÊ O RÓTULO, NÃO FAZ A CONTA",
   "body": "Seis palavras, em linguagem simples."
  },
  {
   "kicker": "PALAVRA 1",
   "title": "LIOFILIZADO",
   "body": "Seco por congelamento. A água é retirada do material congelado por sublimação.",
   "source": "PMC10383798, liofilização de produtos farmacêuticos"
  },
  {
   "kicker": "PALAVRA 2",
   "title": "DILUENTE",
   "body": "O líquido usado para diluir ou dissolver um medicamento. Uma bula diz que ele é indicado apenas para diluir ou dissolver medicamentos.",
   "source": "DailyMed, bula da água bacteriostática"
  },
  {
   "kicker": "PALAVRA 3",
   "title": "BACTERIOSTÁTICO",
   "body": "Água estéril com um conservante adicionado. Uma bula chama isso de conservante bacteriostático.",
   "source": "DailyMed, bula da água bacteriostática"
  },
  {
   "kicker": "PALAVRA 4",
   "title": "RECONSTITUIR",
   "body": "Diluir ou dissolver em líquido um medicamento seco. Uma bula escreve \"reconstituído (diluído ou dissolvido)\".",
   "source": "DailyMed, bula da água bacteriostática"
  },
  {
   "kicker": "PALAVRA 5",
   "title": "CONCENTRAÇÃO",
   "body": "Quantidade por volume. 5 mg em 2 mL são 2,5 mg/mL."
  },
  {
   "kicker": "PALAVRA 6",
   "title": "UNIDADES",
   "body": "Numa escala U-100, 100 unidades equivalem a 1 mL.",
   "source": "Bula de insulina no DailyMed"
  },
  {
   "kind": "end",
   "title": "QUAL PALAVRA EXPLICAMOS AGORA?"
  }
 ]
};

const Ladder: React.FC<{on: number[]}> = ({on}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 700}}>
    {RUNGS.map((r, i) => {
      const hot = on.includes(i);
      return (
        <div key={r} style={{height: 54, borderRadius: 14, border: `4px solid ${hot ? TEAL : '#27414a'}`, background: hot ? TEAL_DEEP : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 32, letterSpacing: 2, color: hot ? WHITE : '#4a6a75'}}>{r}</div>
      );
    })}
  </div>
);

const Scale: React.FC<{marks: number[]}> = ({marks}) => {
  const W = 840;
  const x = (u: number) => 50 + (u / 100) * (W - 100);
  return (
    <svg width={W} height={190} viewBox={`0 0 ${W} 190`}>
      <line x1={x(0)} y1={90} x2={x(100)} y2={90} stroke={TEAL} strokeWidth={6} />
      {Array.from({length: 11}).map((_, i) => (
        <g key={i}>
          <line x1={x(i * 10)} y1={72} x2={x(i * 10)} y2={108} stroke={TEAL} strokeWidth={i % 5 === 0 ? 6 : 3} />
          <text x={x(i * 10)} y={52} textAnchor="middle" fontFamily={anton.fontFamily} fontSize={26} fill="#9fb4bc">{i * 10}</text>
          <text x={x(i * 10)} y={146} textAnchor="middle" fontFamily={anton.fontFamily} fontSize={26} fill="#9fb4bc">{(i / 10).toFixed(1).replace('.', ',')}</text>
        </g>
      ))}
      <text x={x(0) - 30} y={22} fontFamily={archivo.fontFamily} fontWeight={700} fontSize={22} fill="#9fb4bc">UNIDADES</text>
      <text x={x(0) - 30} y={180} fontFamily={archivo.fontFamily} fontWeight={700} fontSize={22} fill="#9fb4bc">mL</text>
      {marks.map((m) => (
        <g key={m}>
          <line x1={x(m)} y1={64} x2={x(m)} y2={116} stroke={AMBER} strokeWidth={5} />
          <circle cx={x(m)} cy={90} r={13} fill={AMBER} stroke="#05090c" strokeWidth={3} />
        </g>
      ))}
    </svg>
  );
};

const Ratio: React.FC<{peptide: number}> = ({peptide}) => (
  <div style={{width: 760, display: 'flex', flexDirection: 'column', gap: 12}}>
    <div style={{display: 'flex', height: 78, borderRadius: 20, overflow: 'hidden', border: `4px solid ${TEAL}`}}>
      <div style={{width: `${peptide}%`, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 36, color: '#05090c'}}>PEPTÍDEO {peptide}%</div>
      <div style={{width: `${100 - peptide}%`, background: '#1b2d34', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 28, color: WHITE}}>{100 - peptide}%</div>
    </div>
    <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 28, color: '#9fb4bc', textAlign: 'center'}}>Não é peptídeo: contraíons, água aderida. Apenas um exemplo.</div>
  </div>
);

export const Slide: React.FC<{deck: string; index: number}> = ({deck, index}) => {
  const spec = DECKS[deck][index];
  const kind = spec.kind ?? 'content';
  const frame: React.CSSProperties = {width: 920, boxSizing: 'border-box', background: PANEL, border: `5px solid ${TEAL}`, borderRadius: 44, padding: '44px 48px', boxShadow: '0 0 70px rgba(42,182,201,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, textAlign: 'center'};
  return (
    <AbsoluteFill style={{background: BG}}>
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 60}}>
        <Logo small />
      </AbsoluteFill>
      <Flag code="br" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 100, paddingBottom: 70}}>
        {kind === 'end' ? (
          <div style={{...frame, height: 1060, gap: 36}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 82, color: WHITE, lineHeight: 1.1}}>{spec.title}</div>
            <Buddy size={300} />
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 48, letterSpacing: 2, color: WHITE}}>SIGA PARA VER MAIS</div>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 48px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 42, color: WHITE}}>buddypept.com</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 24, color: '#5d7078'}}>Conteúdo educativo. Não é orientação médica. Apenas para fins de pesquisa.</div>
          </div>
        ) : kind === 'cover' ? (
          <div style={{...frame, height: 1060, gap: 40}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 104, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 44, color: TEAL}}>{spec.body}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: 40, letterSpacing: 3, color: AMBER}}>ARRASTE</div>
          </div>
        ) : (
          <div style={{...frame, height: 1060}}>
            {spec.kicker ? <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '10px 34px', fontFamily: anton.fontFamily, fontSize: 36, letterSpacing: 2, color: WHITE}}>{spec.kicker}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: spec.visual?.kind === 'ladder' ? 70 : 86, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.visual?.kind === 'ladder' ? <Ladder on={spec.visual.on} /> : null}
            {spec.visual?.kind === 'scale' ? <Scale marks={spec.visual.marks} /> : null}
            {spec.visual?.kind === 'ratio' ? <Ratio peptide={spec.visual.peptide} /> : null}
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: spec.visual?.kind === 'ladder' ? 35 : 40, lineHeight: 1.3, color: '#dbe7eb', maxWidth: 820}}>{spec.body}</div> : null}
            {spec.source ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 26, color: '#7e96a0'}}>Fonte: {spec.source}</div> : null}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CarouselRoot: React.FC = () => (
  <Composition id="Slide" component={Slide} durationInFrames={60} fps={FPS} width={1080} height={1350} defaultProps={{deck: 'p02', index: 0}} />
);
