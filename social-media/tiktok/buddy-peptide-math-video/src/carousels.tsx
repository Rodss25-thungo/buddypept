import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';
import {BG, Buddy, FPS, Flag, Glow, Logo, TEAL, TEAL_DEEP, WHITE} from './Video';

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

const RUNGS = ['SYSTEMATIC REVIEW', 'RANDOMIZED TRIAL', 'COHORT / CASE-CONTROL', 'CASE REPORT', 'ANIMAL STUDY', 'CELL DISH'];

export const DECKS: Record<string, SlideSpec[]> = {
  p02: [
    {kind: 'cover', title: 'NOT ALL EVIDENCE WEIGHS THE SAME', body: 'A common ladder, bottom to top.'},
    {kicker: 'THE BOTTOM RUNGS', title: 'A CELL DISH, THEN AN ANIMAL', body: 'They show an effect is possible. Of 76 highly cited animal studies, 28 (37%) were confirmed in human randomized trials.', visual: {kind: 'ladder', on: [4, 5]}, source: 'Hackam and Redelmeier, JAMA, 2006'},
    {kicker: 'THE MIDDLE RUNGS', title: 'A CASE REPORT, THEN GROUPS', body: 'A case report describes one person or a few. Cohort and case-control studies compare groups, but groups can differ in ways nobody measured.', visual: {kind: 'ladder', on: [2, 3]}},
    {kicker: 'THE UPPER RUNGS', title: 'A TRIAL, THEN A REVIEW', body: 'A randomized trial assigns people by chance. A systematic review pools the trials. Oxford places systematic reviews of randomized trials at Level 1 for treatment questions.', visual: {kind: 'ladder', on: [0, 1]}, source: 'Oxford CEBM, OCEBM Levels of Evidence'},
    {kicker: 'READ THE HEADLINE WORDS', title: 'MAY. LINKED TO. IN MICE.', body: '"May" means possible, not shown. "Linked to" means seen together, not shown to cause. "In mice" means not yet tested in people.'},
    {kicker: 'ONE CAVEAT', title: 'A GUIDE, NOT A VERDICT', body: 'Oxford\'s own page says hierarchies of evidence have been "somewhat inflexibly used, and criticised, for some decades."', source: 'Oxford CEBM, OCEBM Levels of Evidence'},
    {kind: 'end', title: 'SAVE THIS FOR THE NEXT HEADLINE'},
  ],
  p04: [
    {kind: 'cover', title: '98 PERCENT PURE. 98 PERCENT OF WHAT?', body: 'Three questions for any certificate of analysis.'},
    {kicker: 'PURITY COMPARES SIGNALS', title: 'IT IS A SHARE OF A SIGNAL', body: 'HPLC purity is the percentage of the requested peptide relative to the total material absorbing at 220 nm.', source: 'Bachem FAQ'},
    {kicker: 'A VIAL HOLDS MORE THAN PEPTIDE', title: 'GROSS VS NET', body: 'Gross weight includes the peptide, counter-ions and adhered water. Net peptide content is the peptide fraction of that. Example only: 80 mg of a 100 mg powder is 80%.', visual: {kind: 'ratio', peptide: 80}, source: 'Bachem FAQ'},
    {kicker: 'QUESTION 1', title: 'WHICH BATCH?', body: 'A certificate lists a lot number. Check that it matches the one in front of you.', source: 'Bachem FAQ'},
    {kicker: 'QUESTION 2', title: 'WHICH TESTS?', body: 'A peptide certificate can list mass spectrometry, purity by HPLC and an assay value. See which are present.', source: 'Bachem FAQ'},
    {kicker: 'QUESTION 3', title: 'WHAT IS LEFT OUT?', body: 'A purity figure does not say how much of the powder is peptide.'},
    {kind: 'end', title: 'SAVE THIS CHECKLIST'},
  ],
  p05: [
    {kind: 'cover', title: '20 UNITS IS 0.2 mL. HERE IS WHY.', body: 'Reading the scale.'},
    {kicker: 'WHAT U-100 MEANS', title: '100 UNITS IN 1 mL', body: 'U-100 means 100 units per milliliter.', visual: {kind: 'scale', marks: [100]}, source: 'DailyMed insulin label: "100 units/mL (U-100)"'},
    {kicker: 'SO DIVIDE BY 100', title: 'UNITS TO mL', body: '10 units is 0.1 mL. 20 units is 0.2 mL. 50 units is 0.5 mL.', visual: {kind: 'scale', marks: [10, 20, 50]}},
    {kicker: 'TWO LABELS', title: 'ONE VOLUME', body: '50 units and 0.5 mL are the same mark on the scale.', visual: {kind: 'scale', marks: [50]}},
    {kind: 'end', title: 'SAVE THE SCALE'},
  ],
  p08: [
    {kind: 'cover', title: 'IF YOU CANNOT READ THE LABEL, YOU CANNOT DO THE MATH', body: 'Six words, in plain language.'},
    {kicker: 'WORD 1', title: 'LYOPHILIZED', body: 'Freeze-dried. Water is removed from frozen material by sublimation.', source: 'PMC10383798, freeze-drying of pharmaceutical products'},
    {kicker: 'WORD 2', title: 'DILUENT', body: 'The liquid used for diluting or dissolving a drug. A label says it is "indicated only for diluting or dissolving drugs."', source: 'DailyMed, bacteriostatic water label'},
    {kicker: 'WORD 3', title: 'BACTERIOSTATIC', body: 'Sterile water with a preservative added. A label calls it "a bacteriostatic preservative."', source: 'DailyMed, bacteriostatic water label'},
    {kicker: 'WORD 4', title: 'RECONSTITUTE', body: 'To dilute or dissolve a dry drug in liquid. A label writes "reconstituted (diluted or dissolved)."', source: 'DailyMed, bacteriostatic water label'},
    {kicker: 'WORD 5', title: 'CONCENTRATION', body: 'Amount per volume. 5 mg in 2 mL is 2.5 mg/mL.'},
    {kicker: 'WORD 6', title: 'UNITS', body: 'On a U-100 scale, 100 units equal 1 mL.', source: 'DailyMed insulin label'},
    {kind: 'end', title: 'WHICH WORD SHOULD WE EXPLAIN NEXT?'},
  ],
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
      <text x={x(0) - 30} y={22} fontFamily={archivo.fontFamily} fontWeight={700} fontSize={22} fill="#9fb4bc">UNITS</text>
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
      <div style={{width: `${peptide}%`, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 36, color: '#05090c'}}>PEPTIDE {peptide}%</div>
      <div style={{width: `${100 - peptide}%`, background: '#1b2d34', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: anton.fontFamily, fontSize: 28, color: WHITE}}>{100 - peptide}%</div>
    </div>
    <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 28, color: '#9fb4bc', textAlign: 'center'}}>Not peptide: counter-ions, adhered water. Example only.</div>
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
      <Flag code="us" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 100, paddingBottom: 70}}>
        {kind === 'end' ? (
          <div style={{...frame, height: 1060, gap: 36}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 82, color: WHITE, lineHeight: 1.1}}>{spec.title}</div>
            <Buddy size={300} />
            <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '14px 44px', fontFamily: anton.fontFamily, fontSize: 48, letterSpacing: 2, color: WHITE}}>FOLLOW US FOR MORE</div>
            <div style={{background: TEAL_DEEP, borderRadius: 999, padding: '16px 48px', fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 42, color: WHITE}}>buddypept.com</div>
            <div style={{fontFamily: archivo.fontFamily, fontSize: 24, color: '#5d7078'}}>Educational content. Not medical advice. For research purposes only.</div>
          </div>
        ) : kind === 'cover' ? (
          <div style={{...frame, height: 1060, gap: 40}}>
            <div style={{fontFamily: anton.fontFamily, fontSize: 104, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 44, color: TEAL}}>{spec.body}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: 40, letterSpacing: 3, color: AMBER}}>SWIPE</div>
          </div>
        ) : (
          <div style={{...frame, height: 1060}}>
            {spec.kicker ? <div style={{background: TEAL_DEEP, border: `4px solid ${TEAL}`, borderRadius: 999, padding: '10px 34px', fontFamily: anton.fontFamily, fontSize: 36, letterSpacing: 2, color: WHITE}}>{spec.kicker}</div> : null}
            <div style={{fontFamily: anton.fontFamily, fontSize: spec.visual?.kind === 'ladder' ? 70 : 86, color: WHITE, lineHeight: 1.08}}>{spec.title}</div>
            {spec.visual?.kind === 'ladder' ? <Ladder on={spec.visual.on} /> : null}
            {spec.visual?.kind === 'scale' ? <Scale marks={spec.visual.marks} /> : null}
            {spec.visual?.kind === 'ratio' ? <Ratio peptide={spec.visual.peptide} /> : null}
            {spec.body ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: spec.visual?.kind === 'ladder' ? 35 : 40, lineHeight: 1.3, color: '#dbe7eb', maxWidth: 820}}>{spec.body}</div> : null}
            {spec.source ? <div style={{fontFamily: archivo.fontFamily, fontWeight: 700, fontSize: 26, color: '#7e96a0'}}>Source: {spec.source}</div> : null}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CarouselRoot: React.FC = () => (
  <Composition id="Slide" component={Slide} durationInFrames={60} fps={FPS} width={1080} height={1350} defaultProps={{deck: 'p02', index: 0}} />
);
