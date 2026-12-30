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

const RUNGS = ['REVISIÓN SISTEMÁTICA', 'ENSAYO ALEATORIZADO', 'COHORTE / CASOS Y CONTROLES', 'REPORTE DE CASO', 'ESTUDIO EN ANIMALES', 'CÉLULAS EN PLACA'];

export const DECKS: Record<string, SlideSpec[]> = {
 "p02": [
  {
   "kind": "cover",
   "title": "NO TODA LA EVIDENCIA PESA IGUAL",
   "body": "Una escalera común, de abajo hacia arriba."
  },
  {
   "kicker": "LOS PELDAÑOS DE ABAJO",
   "title": "CÉLULAS EN PLACA, LUEGO UN ANIMAL",
   "body": "Muestran que un efecto es posible. De 76 estudios en animales muy citados, 28 (37%) se confirmaron en ensayos aleatorizados en humanos.",
   "visual": {
    "kind": "ladder",
    "on": [
     4,
     5
    ]
   },
   "source": "Hackam y Redelmeier, JAMA, 2006"
  },
  {
   "kicker": "LOS PELDAÑOS DEL MEDIO",
   "title": "UN CASO, LUEGO GRUPOS",
   "body": "Un reporte de caso describe a una o pocas personas. Los estudios de cohorte y de casos y controles comparan grupos, pero los grupos pueden diferir en cosas que nadie midió.",
   "visual": {
    "kind": "ladder",
    "on": [
     2,
     3
    ]
   }
  },
  {
   "kicker": "LOS PELDAÑOS DE ARRIBA",
   "title": "UN ENSAYO, LUEGO UNA REVISIÓN",
   "body": "Un ensayo aleatorizado asigna a las personas al azar. Una revisión sistemática reúne los ensayos. Oxford pone las revisiones sistemáticas de ensayos aleatorizados en el Nivel 1 para preguntas de tratamiento.",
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
   "kicker": "LEE LAS PALABRAS DEL TITULAR",
   "title": "PUEDE. SE ASOCIA. EN RATONES.",
   "body": "\"Puede\" significa posible, no demostrado. \"Se asocia\" significa que se vio junto, no que lo causa. \"En ratones\" significa que aún no se probó en personas."
  },
  {
   "kicker": "UNA ADVERTENCIA",
   "title": "UNA GUÍA, NO UN VEREDICTO",
   "body": "La propia página de Oxford dice que las jerarquías de evidencia se han usado \"con cierta rigidez, y criticado, durante décadas\".",
   "source": "Oxford CEBM, OCEBM Levels of Evidence"
  },
  {
   "kind": "end",
   "title": "GUARDA ESTO PARA EL PRÓXIMO TITULAR"
  }
 ],
 "p04": [
  {
   "kind": "cover",
   "title": "98 POR CIENTO PURO. ¿98 POR CIENTO DE QUÉ?",
   "body": "Tres preguntas para cualquier certificado de análisis."
  },
  {
   "kicker": "LA PUREZA COMPARA SEÑALES",
   "title": "ES UNA PARTE DE UNA SEÑAL",
   "body": "La pureza por HPLC es el porcentaje del péptido solicitado respecto al total de material que absorbe a 220 nm.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "EL VIAL TIENE MÁS QUE PÉPTIDO",
   "title": "PESO BRUTO VS. NETO",
   "body": "El peso bruto incluye el péptido, contraiones y agua adherida. El contenido neto es la fracción que es péptido. Solo un ejemplo: 80 mg de 100 mg de polvo es 80%.",
   "visual": {
    "kind": "ratio",
    "peptide": 80
   },
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PREGUNTA 1",
   "title": "¿QUÉ LOTE?",
   "body": "El certificado indica un número de lote. Revisa que coincida con el que tienes enfrente.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PREGUNTA 2",
   "title": "¿QUÉ PRUEBAS?",
   "body": "El certificado de un péptido puede incluir espectrometría de masas, pureza por HPLC y un valor de ensayo. Mira cuáles están.",
   "source": "Bachem FAQ"
  },
  {
   "kicker": "PREGUNTA 3",
   "title": "¿QUÉ SE QUEDA FUERA?",
   "body": "Una cifra de pureza no dice cuánto del polvo es péptido."
  },
  {
   "kind": "end",
   "title": "GUARDA ESTA LISTA"
  }
 ],
 "p05": [
  {
   "kind": "cover",
   "title": "20 UNIDADES SON 0.2 mL. TE EXPLICO POR QUÉ.",
   "body": "Cómo leer la escala."
  },
  {
   "kicker": "QUÉ SIGNIFICA U-100",
   "title": "100 UNIDADES EN 1 mL",
   "body": "U-100 significa 100 unidades por mililitro.",
   "visual": {
    "kind": "scale",
    "marks": [
     100
    ]
   },
   "source": "Etiqueta de insulina en DailyMed: \"100 units/mL (U-100)\""
  },
  {
   "kicker": "DIVIDE ENTRE 100",
   "title": "DE UNIDADES A mL",
   "body": "10 unidades son 0.1 mL. 20 unidades son 0.2 mL. 50 unidades son 0.5 mL.",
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
   "kicker": "DOS ETIQUETAS",
   "title": "UN SOLO VOLUMEN",
   "body": "50 unidades y 0.5 mL son la misma marca en la escala.",
   "visual": {
    "kind": "scale",
    "marks": [
     50
    ]
   }
  },
  {
   "kind": "end",
   "title": "GUARDA LA ESCALA"
  }
 ],
 "p08": [
  {
   "kind": "cover",
   "title": "SI NO PUEDES LEER LA ETIQUETA, NO PUEDES HACER LA CUENTA",
   "body": "Seis palabras, en lenguaje claro."
  },
  {
   "kicker": "PALABRA 1",
   "title": "LIOFILIZADO",
   "body": "Secado por congelación. El agua se elimina del material congelado por sublimación.",
   "source": "PMC10383798, liofilización de productos farmacéuticos"
  },
  {
   "kicker": "PALABRA 2",
   "title": "DILUYENTE",
   "body": "El líquido que se usa para diluir o disolver un fármaco. Una etiqueta dice que está indicado solo para diluir o disolver fármacos.",
   "source": "DailyMed, etiqueta de agua bacteriostática"
  },
  {
   "kicker": "PALABRA 3",
   "title": "BACTERIOSTÁTICO",
   "body": "Agua estéril con un conservador añadido. Una etiqueta lo llama un conservador bacteriostático.",
   "source": "DailyMed, etiqueta de agua bacteriostática"
  },
  {
   "kicker": "PALABRA 4",
   "title": "RECONSTITUIR",
   "body": "Diluir o disolver en líquido un fármaco seco. Una etiqueta escribe \"reconstituido (diluido o disuelto)\".",
   "source": "DailyMed, etiqueta de agua bacteriostática"
  },
  {
   "kicker": "PALABRA 5",
   "title": "CONCENTRACIÓN",
   "body": "Cantidad por volumen. 5 mg en 2 mL son 2.5 mg/mL."
  },
  {
   "kicker": "PALABRA 6",
   "title": "UNIDADES",
   "body": "En una escala U-100, 100 unidades equivalen a 1 mL.",
   "source": "Etiqueta de insulina en DailyMed"
  },
  {
   "kind": "end",
   "title": "¿QUÉ PALABRA EXPLICAMOS AHORA?"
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
          <text x={x(i * 10)} y={146} textAnchor="middle" fontFamily={anton.fontFamily} fontSize={26} fill="#9fb4bc">{(i / 10).toFixed(1)}</text>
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
      <div style={{width: `${peptide}%`, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 36, color: '#05090c'}}>PÉPTIDO {peptide}%</div>
      <div style={{width: `${100 - peptide}%`, background: '#1b2d34', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 28, color: WHITE}}>{100 - peptide}%</div>
    </div>
    <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 28, color: '#9fb4bc', textAlign: 'center'}}>No es péptido: contraiones, agua adherida. Solo un ejemplo.</div>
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
      <Flag code="mx" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 100, paddingBottom: 70}}>
        {kind === 'end' ? (
          <div style={{...frame, height: 1060, gap: 36}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 82, color: WHITE, lineHeight: 1.1}}>{spec.title}</div>
            <Buddy size={300} />
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 48, letterSpacing: 2, color: WHITE}}>SÍGUENOS PARA MÁS</div>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 48px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 42, color: WHITE}}>buddypept.com</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 24, color: '#5d7078'}}>Contenido educativo. No es consejo médico. Solo para fines de investigación.</div>
          </div>
        ) : kind === 'cover' ? (
          <div style={{...frame, height: 1060, gap: 40}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 104, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 44, color: TEAL}}>{spec.body}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: 40, letterSpacing: 3, color: AMBER}}>DESLIZA</div>
          </div>
        ) : (
          <div style={{...frame, height: 1060}}>
            {spec.kicker ? <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '10px 34px', fontFamily: anton.fontFamily, fontSize: 36, letterSpacing: 2, color: WHITE}}>{spec.kicker}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: spec.visual?.kind === 'ladder' ? 70 : 86, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.visual?.kind === 'ladder' ? <Ladder on={spec.visual.on} /> : null}
            {spec.visual?.kind === 'scale' ? <Scale marks={spec.visual.marks} /> : null}
            {spec.visual?.kind === 'ratio' ? <Ratio peptide={spec.visual.peptide} /> : null}
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: spec.visual?.kind === 'ladder' ? 35 : 40, lineHeight: 1.3, color: '#dbe7eb', maxWidth: 820}}>{spec.body}</div> : null}
            {spec.source ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 26, color: '#7e96a0'}}>Fuente: {spec.source}</div> : null}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CarouselRoot: React.FC = () => (
  <Composition id="Slide" component={Slide} durationInFrames={60} fps={FPS} width={1080} height={1350} defaultProps={{deck: 'p02', index: 0}} />
);
