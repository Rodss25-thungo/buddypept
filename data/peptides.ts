/**
 * BuddyPept peptide library
 * ─────────────────────────
 * Initial library of common peptides newcomers encounter.
 *
 * Each entry is factual, brand-aligned (no medical claims, no hype, no
 * fear-mongering), and includes placeholder slots for Phase 7 lawyer-reviewed
 * legal copy.
 *
 * Voice rules:
 *   - "Studied for X", never "treats X" or "cures X"
 *   - State regulatory status factually; never endorse "research use only"
 *     as a framing or imply users should take a peptide
 *   - Mention brand names where relevant. It helps users recognize what they
 *     have if they came in via a prescription
 *
 * To add a new peptide: append a new entry to PEPTIDES.
 * The conditional rule .claude/rules/calculator-precision.md fires on this
 * file. Verify all dose data against authoritative sources.
 */

import type { VialUnit, DoseUnit } from '@/lib/calculator';

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────

export type LegalStatus =
  /** FDA-approved for at least one indication; requires a prescription. */
  | 'prescription'
  /** Not FDA-approved for human use; sold "for research only" by vendors. */
  | 'research-chemical'
  /** Available over-the-counter as a dietary supplement. */
  | 'supplement';

export type PeptideCategory =
  | 'glp-1' // GLP-1 receptor agonists
  | 'recovery' // Tissue repair, healing, inflammation
  | 'longevity' // Anti-aging, mitochondrial support
  | 'growth-hormone' // GH analogs and secretagogues
  | 'aesthetic' // Skin, hair, pigmentation
  | 'libido' // Sexual function
  | 'other';

export interface Peptide {
  /** URL slug (lowercase, hyphen-separated). Used in `/peptides/[slug]`. */
  slug: string;

  /** Display name. */
  name: string;

  /** Alternate or brand names users might search for. */
  aliases?: string[];

  /** Broad category for library navigation and grouping. */
  category: PeptideCategory;

  /** Regulatory status. Drives UI framing per Phase 7 placement map. */
  legalStatus: LegalStatus;

  /**
   * ISO date of the last legal-status review (YYYY-MM-DD).
   * UI MUST surface this on every peptide page touching legal status,
   * per the disclaimer placement map.
   */
  legalStatusLastUpdated: string;

  /**
   * Common vial sizes in `vialUnit` (e.g., [5, 10] for 5 mg or 10 mg vials),
   * ascending. These become the calculator's quick-pick buttons.
   *
   * Include a size only if it is stocked by several independent sellers.
   * One-off and custom strengths stay out: the picker is a shortcut, not a
   * catalog, and past six or so buttons it is slower than typing. Anything
   * not listed here is still fully usable, the calculator's vial input takes
   * any number by hand. Note the sourcing in a comment on the entry, and keep
   * the sizes real rather than a tidy ladder; strengths cluster differently
   * per compound (MOTS-c jumps 10 to 40, NAD+ runs in the hundreds).
   */
  commonVialSizes: number[];

  /** Unit for vial sizes. */
  vialUnit: VialUnit;

  /** Typical single dose value, in `typicalDoseUnit`. */
  typicalDose: number;

  /** Unit for typical dose. */
  typicalDoseUnit: DoseUnit;

  /**
   * Typical number of doses per week (1 = weekly, 7 = daily,
   * 14 = 2× daily, 21 = 3× daily, etc.). Used by calculateSupply().
   */
  typicalDosesPerWeek: number;

  /** Human-readable dosing pattern for display (e.g., "1× weekly (subcutaneous)"). */
  dosingPattern: string;

  /**
   * Factual 1-2 sentence description. No claims, no hype, no fear-mongering.
   * Brand voice: calm, kind, precise.
   */
  shortDescription: string;

  /**
   * Phase 7 placeholder: medical disclaimer at top of peptide page.
   * Filled with lawyer-reviewed copy before launch.
   */
  medicalDisclaimerTop?: string;

  /**
   * Phase 7 placeholder: note about legal/regulatory status.
   * Filled with lawyer-reviewed copy before launch.
   */
  legalStatusNote?: string;
}

// ─────────────────────────────────────────────────────────────
// Library
// ─────────────────────────────────────────────────────────────

export const PEPTIDES: Peptide[] = [
  // ───────── GLP-1 receptor agonists ─────────
  {
    slug: 'semaglutide',
    name: 'Semaglutide',
    aliases: ['Ozempic', 'Wegovy', 'Rybelsus'],
    category: 'glp-1',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-18',
    // 2, 3, 5, and 10 mg are the standard compounded sizes; 15 and 20 mg show
    // up as concentrated vials from a smaller set of sellers.
    commonVialSizes: [2, 3, 5, 10, 15, 20],
    vialUnit: 'mg',
    typicalDose: 0.25,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 1,
    dosingPattern: '1× weekly (subcutaneous), titrated up over several weeks',
    shortDescription:
      'A GLP-1 receptor agonist studied for type 2 diabetes and weight management. Marketed in the US under the brand names Ozempic (diabetes), Wegovy (weight loss), and Rybelsus (oral form for diabetes).',
  },
  {
    slug: 'tirzepatide',
    name: 'Tirzepatide',
    aliases: ['Mounjaro', 'Zepbound'],
    category: 'glp-1',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-18',
    // 5, 10, 15, 30, and 60 mg are the sizes sold across most sellers. 20 and
    // 100 mg exist but are single-vendor enough to leave to hand entry.
    commonVialSizes: [5, 10, 15, 30, 60],
    vialUnit: 'mg',
    typicalDose: 2.5,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 1,
    dosingPattern: '1× weekly (subcutaneous), titrated up over several weeks',
    shortDescription:
      'A dual GLP-1 and GIP receptor agonist studied for type 2 diabetes and weight management. Marketed in the US under the brand names Mounjaro (diabetes) and Zepbound (weight loss).',
  },
  {
    slug: 'retatrutide',
    name: 'Retatrutide',
    category: 'glp-1',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-05-18',
    // Sold in a clean 5/10/15/20/30 ladder. 10, 20, and 30 mg are the volume
    // sizes; 15 mg is thinner but common enough to keep.
    commonVialSizes: [5, 10, 15, 20, 30],
    vialUnit: 'mg',
    typicalDose: 2,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 1,
    dosingPattern: '1× weekly (subcutaneous)',
    shortDescription:
      'A triple agonist of GLP-1, GIP, and glucagon receptors. Currently in clinical trials for metabolic conditions; not yet approved for any medical use in any jurisdiction.',
  },

  // ───────── Recovery & tissue repair ─────────
  {
    slug: 'bpc-157',
    name: 'BPC-157',
    aliases: ['Body Protection Compound-157'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-05-18',
    // 5 mg is the base size nearly every seller carries; 10, 15, and 20 mg are
    // widely stocked, and 2 mg appears at a handful. 1 and 50 mg exist but are
    // rare enough to leave to hand entry.
    commonVialSizes: [2, 5, 10, 15, 20],
    vialUnit: 'mg',
    typicalDose: 250,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous, often near the area of interest)',
    shortDescription:
      'A synthetic peptide fragment derived from a protein found in gastric juice. Studied in preclinical models for tissue repair and gastrointestinal effects. Not approved for human use.',
  },
  {
    slug: 'tb-500',
    name: 'TB-500',
    aliases: ['Thymosin Beta-4 fragment'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-05-18',
    // 5 and 10 mg are the standard sizes; 2 mg is carried by a minority.
    commonVialSizes: [2, 5, 10],
    vialUnit: 'mg',
    typicalDose: 2,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 2,
    dosingPattern: '2× weekly (subcutaneous)',
    shortDescription:
      'A synthetic fragment of thymosin beta-4, a naturally occurring protein. Studied in preclinical models for tissue repair, wound healing, and inflammation modulation. Not approved for human use.',
  },
  {
    // The full-length 43-amino-acid protein, separate from the TB-500 fragment
    // above. Several sellers sell the fragment under the thymosin beta-4 name,
    // so the two stay distinct entries and the description says which is which.
    slug: 'thymosin-beta-4',
    name: 'Thymosin Beta-4',
    aliases: ['TB4', 'Tβ4', 'Thymosin β4', 'Full-length thymosin beta-4'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // 5 and 10 mg are the sizes sellers list for the full-length protein; the
    // recombinant 100 mcg to 1 mg vials are reagent-catalog sizes, left to hand
    // entry. Dose and frequency are prefills matched to the TB-500 entry.
    commonVialSizes: [5, 10],
    vialUnit: 'mg',
    typicalDose: 2,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 2,
    dosingPattern: '2× weekly (subcutaneous) in commonly published protocols',
    shortDescription:
      'The full-length, 43-amino-acid form of thymosin beta-4, a protein found naturally in most human cells. Not the same compound as the shorter TB-500 fragment, though sellers sometimes use the names interchangeably. Studied for wound healing and tissue repair. Not approved for human use.',
  },

  /*
   * Blends are calculated as one vial, not per component. The vial size is the
   * TOTAL milligrams of everything in it, and the dose is milligrams (or mcg)
   * of the blend. The split below is the one most sellers use; a seller with a
   * different split still works, because the calculator takes any vial size.
   */
  {
    slug: 'glow',
    name: 'GLOW',
    aliases: ['GLOW blend', 'BPC-157 + TB-500 + GHK-Cu'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-09-30',
    // 70 mg (10 mg BPC-157, 10 mg TB-500, 50 mg GHK-Cu) is the size every
    // seller lists. A 50 mg GLOW exists at a few sellers with a different
    // split, so it is left to hand entry.
    commonVialSizes: [70],
    vialUnit: 'mg',
    typicalDose: 1,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern:
      'Dose is measured as the whole blend, not per component (subcutaneous)',
    shortDescription:
      'A pre-mixed blend of BPC-157, TB-500 and GHK-Cu, most often sold as a 70 mg vial (10 mg, 10 mg and 50 mg). Calculated as one vial of 70 mg total. Not approved for human use.',
  },
  {
    slug: 'klow',
    name: 'KLOW',
    aliases: ['KLOW blend', 'BPC-157 + TB-500 + GHK-Cu + KPV'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-09-30',
    // 80 mg (10 mg BPC-157, 10 mg TB-500, 50 mg GHK-Cu, 10 mg KPV) is GLOW
    // plus 10 mg of KPV, and the only size sellers list.
    commonVialSizes: [80],
    vialUnit: 'mg',
    typicalDose: 1,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern:
      'Dose is measured as the whole blend, not per component (subcutaneous)',
    shortDescription:
      'GLOW with KPV added: BPC-157, TB-500, GHK-Cu and KPV, most often sold as an 80 mg vial (10 mg, 10 mg, 50 mg and 10 mg). Calculated as one vial of 80 mg total. Not approved for human use.',
  },
  {
    slug: 'kpv',
    name: 'KPV',
    aliases: ['Lys-Pro-Val', 'Lys-Pro-Val, alpha-MSH fragment 11-13', 'α-MSH(11-13)'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // 10 mg is the size nearly every seller lists; 5 and 30 mg are carried by
    // several. 4 and 20 mg exist at one or two sellers and stay hand entry.
    // Dose is a prefill; there is no human dosing standard to cite.
    commonVialSizes: [5, 10, 30],
    vialUnit: 'mg',
    typicalDose: 500,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous) in commonly published protocols',
    shortDescription:
      'A three-amino-acid fragment (lysine, proline, valine) of alpha-MSH, a naturally occurring hormone. Studied in laboratory and animal models of inflammation, mostly in the gut and skin. Human data is minimal. Not approved for human use.',
  },
  {
    slug: 'll-37',
    name: 'LL-37',
    aliases: ['Human cathelicidin peptide LL-37', 'cathelicidin LL-37', 'Cathelicidin'],
    category: 'recovery',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // 5 mg is the most common retail size and 10 mg the next; 2 mg shows up at
    // a few. Reagent catalogs sell 0.1 to 1 mg, left to hand entry. Dose is a
    // prefill; published human work used a topical formulation.
    commonVialSizes: [2, 5, 10],
    vialUnit: 'mg',
    typicalDose: 100,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous) in commonly published protocols',
    shortDescription:
      'The only cathelicidin-family peptide made by humans, a 37-amino-acid part of the innate immune system. Studied for antimicrobial activity, wound healing, and immune signalling. Human trials used topical forms. Not approved for human use.',
  },

  // ───────── Aesthetic ─────────
  {
    slug: 'ghk-cu',
    name: 'GHK-Cu',
    aliases: ['Copper Tripeptide-1', 'GHK-Copper'],
    category: 'aesthetic',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-05-18',
    // 50 mg is the most common size and 100 mg the economy size. 200 mg is the
    // bulk option and 10 mg the small one; both are less widely stocked.
    commonVialSizes: [10, 50, 100, 200],
    vialUnit: 'mg',
    typicalDose: 2,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous or topical)',
    shortDescription:
      'A copper-binding tripeptide naturally present in human plasma at declining levels with age. Studied for skin remodeling, hair, and wound healing. Common in topical cosmetics and as an injectable in research contexts.',
  },
  {
    slug: 'ahk-cu',
    name: 'AHK-Cu',
    aliases: ['Copper tripeptide-3', 'AHK-Copper', 'AHK Cu'],
    category: 'aesthetic',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-28',
    // 50 and 100 mg are the sizes sellers list. The dose is a prefill matched
    // to the GHK-Cu entry: there is no published human dosing for AHK-Cu.
    commonVialSizes: [50, 100],
    vialUnit: 'mg',
    typicalDose: 2,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (topical or subcutaneous)',
    shortDescription:
      'A synthetic copper-binding tripeptide, a close relative of GHK-Cu. Studied for hair follicle growth in laboratory work. Not approved for human use.',
  },
  {
    slug: 'snap-8',
    name: 'SNAP-8',
    aliases: ['Acetyl octapeptide-3', 'Acetyl octapeptide', 'SNAP8'],
    category: 'aesthetic',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // 5 and 10 mg are the only sizes sellers list. SNAP-8 is a topical cosmetic
    // ingredient with no injectable human data, so the dose is a plain prefill
    // for the arithmetic and not a protocol.
    commonVialSizes: [5, 10],
    vialUnit: 'mg',
    typicalDose: 1,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern: 'No established injectable dosing; used topically in cosmetic formulations',
    shortDescription:
      'An eight-amino-acid synthetic peptide (acetyl octapeptide-3), an extension of the cosmetic peptide Argireline. Used in topical skincare and studied in vitro for how it interferes with the SNARE protein complex. No injectable human data. Not approved as a drug.',
  },

  // ───────── Growth hormone secretagogues ─────────
  {
    slug: 'ipamorelin',
    name: 'Ipamorelin',
    category: 'growth-hormone',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-05-18',
    commonVialSizes: [2, 5, 10],
    vialUnit: 'mg',
    typicalDose: 300,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 14,
    dosingPattern: '2× daily (subcutaneous, typically before bed and post-workout)',
    shortDescription:
      'A selective growth hormone secretagogue that stimulates the pituitary gland to release endogenous growth hormone. Often paired with CJC-1295. Not approved for human use.',
  },
  {
    /*
     * CJC-1295 is two compounds, not one with a setting.
     *
     * The DAC version carries a Drug Affinity Complex that binds serum albumin,
     * pushing its half-life to roughly 6 to 8 days. Without DAC the molecule is
     * Modified GRF (1-29), which clears in about 30 minutes. Same receptor,
     * different dosing schedule entirely, so a single shared entry could only
     * ever be right for one of them.
     */
    slug: 'cjc-1295-dac',
    name: 'CJC-1295 With DAC',
    aliases: ['CJC-1295 DAC', 'CJC1295 with DAC', 'CJC-1295 (Drug Affinity Complex)'],
    category: 'growth-hormone',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-08-16',
    commonVialSizes: [2, 5],
    vialUnit: 'mg',
    typicalDose: 1,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 1,
    dosingPattern:
      'Once or twice weekly (subcutaneous), reflecting a half-life of roughly 6 to 8 days',
    shortDescription:
      'A growth hormone releasing hormone (GHRH) analog carrying a Drug Affinity Complex, which binds serum albumin and extends its half-life to roughly 6 to 8 days. Dosed weekly rather than daily. Not approved for human use.',
  },
  {
    slug: 'cjc-1295-no-dac',
    name: 'CJC-1295 No DAC',
    aliases: [
      'Modified GRF (1-29)',
      'Modified GRF 1-29',
      'Mod GRF(1-29)',
      'Mod GRF 1-29',
      'CJC-1295 without DAC',
      'CJC-1295 no DAC',
      'tetrasubstituted GRF(1-29)',
    ],
    category: 'growth-hormone',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-08-16',
    commonVialSizes: [2, 5, 10],
    vialUnit: 'mg',
    typicalDose: 100,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern:
      'Up to daily (subcutaneous), reflecting a half-life of roughly 30 minutes',
    shortDescription:
      'Modified GRF (1-29), a growth hormone releasing hormone analog without the Drug Affinity Complex. Its half-life is roughly 30 minutes, so it is dosed far more frequently than the DAC version. Commonly paired with ipamorelin. Not approved for human use.',
  },
  {
    slug: 'sermorelin',
    name: 'Sermorelin',
    aliases: ['GRF 1-29', 'Geref'],
    category: 'growth-hormone',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-18',
    // 2 and 5 mg are the research-supplier sizes; compounding pharmacies add
    // 3, 6, 9, and 15 mg.
    commonVialSizes: [2, 3, 5, 6, 9, 15],
    vialUnit: 'mg',
    typicalDose: 200,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous, typically before bed)',
    shortDescription:
      'A growth hormone releasing hormone (GHRH) analog. FDA-approved under the brand name Geref for diagnostic testing of pituitary function. Available from compounding pharmacies by prescription for off-label anti-aging protocols.',
  },

  {
    slug: 'cjc-1295-no-dac-ipamorelin',
    name: 'CJC-1295 No DAC + Ipamorelin',
    aliases: [
      'CJC-1295/Ipamorelin',
      'CJC/Ipa',
      'Modified GRF (1-29) + Ipamorelin',
      'CJC-1295 without DAC + Ipamorelin',
    ],
    category: 'growth-hormone',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-09-30',
    // 10 mg (5 mg of each) is the standard blend vial; larger vials exist but
    // vary in split and are left to hand entry.
    commonVialSizes: [10],
    vialUnit: 'mg',
    typicalDose: 200,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern:
      'Dose is measured as the whole blend, not per component (subcutaneous)',
    shortDescription:
      'A pre-mixed blend of CJC-1295 No DAC and ipamorelin, most often sold as a 10 mg vial (5 mg of each). Calculated as one vial of 10 mg total. Not approved for human use.',
  },
  {
    slug: 'tesamorelin',
    name: 'Tesamorelin',
    aliases: ['Egrifta', 'Egrifta SV'],
    category: 'growth-hormone',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-09-30',
    // Egrifta SV is a 2 mg vial; research suppliers carry 2, 5 and 10 mg.
    commonVialSizes: [2, 5, 10],
    vialUnit: 'mg',
    typicalDose: 1.4,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1.4 mg 1× daily (subcutaneous), the labeled dose of Egrifta SV',
    shortDescription:
      'A growth hormone releasing hormone (GHRH) analog. FDA-approved under the brand name Egrifta SV to reduce excess abdominal fat in adults with HIV and lipodystrophy. Research suppliers also sell it as a powder.',
  },
  {
    slug: 'tesamorelin-ipamorelin',
    name: 'Tesamorelin + Ipamorelin',
    aliases: ['Tesa/Ipa', 'Tesamorelin/Ipamorelin'],
    category: 'growth-hormone',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-09-30',
    // 10 mg (5 mg of each) is the common blend vial; 15 mg (10 mg tesamorelin
    // and 5 mg ipamorelin) is listed by some sellers. Splits vary by seller.
    commonVialSizes: [10, 15],
    vialUnit: 'mg',
    typicalDose: 500,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern:
      'Dose is measured as the whole blend, not per component (subcutaneous)',
    shortDescription:
      'A pre-mixed blend of tesamorelin and ipamorelin, most often sold as a 10 mg vial (5 mg of each). The split varies by seller. Calculated as one vial of the total milligrams. Not approved for human use.',
  },

  // ───────── Longevity & mitochondrial ─────────
  {
    // Strictly a coenzyme, not a peptide. It lives here because it is one of
    // the most-requested items in the injectable longevity space and the
    // reconstitution math is identical.
    slug: 'nad-plus',
    name: 'NAD+',
    aliases: [
      'NAD',
      'NAD 500',
      'NAD+ injection',
      'Nicotinamide adenine dinucleotide',
    ],
    category: 'longevity',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-08-11',
    // 500 and 1000 mg are the common sizes; 100, 250, and 750 mg also circulate
    // and appear throughout published reconstitution charts.
    commonVialSizes: [100, 250, 500, 750, 1000],
    vialUnit: 'mg',
    typicalDose: 100,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 3,
    dosingPattern: '50-100 mg, 2-3× weekly (subcutaneous) in commonly published protocols',
    shortDescription:
      'A coenzyme present in every cell, involved in energy metabolism and DNA repair. Not a peptide, though it is commonly sold and reconstituted alongside them. Not FDA-approved as an injectable drug; available through compounding pharmacies. Reconstituted solution is shorter-lived than most peptides, roughly 14 days refrigerated.',
  },
  {
    slug: 'ss-31',
    name: 'SS-31',
    aliases: ['Elamipretide', 'Forzinity', 'MTP-131'],
    category: 'longevity',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-08-11',
    // Research suppliers also sell 10 mg vials, but a 10 mg vial cannot deliver
    // the 40 mg studied dose, so pairing them as defaults would hand a newcomer
    // an impossible combination. Users can still type any vial size they have.
    commonVialSizes: [40, 50],
    vialUnit: 'mg',
    typicalDose: 40,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 7,
    dosingPattern: '40 mg 1× daily (subcutaneous), the dose studied in the TAZPOWER trial',
    shortDescription:
      'A mitochondria-targeting peptide studied for mitochondrial dysfunction. FDA-approved in September 2025 under the brand name Forzinity for Barth syndrome in patients weighing at least 30 kg, the first approved therapy for any mitochondrial disease. That approval covers Barth syndrome only; longevity and general mitochondrial-health use remain off-label.',
  },
  {
    slug: 'mots-c',
    name: 'MOTS-c',
    aliases: ['MOTSc', 'MOTS-C', 'Mitochondrial ORF of the 12S rRNA type-c'],
    category: 'longevity',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-08-11',
    // 10 mg is the standard size and 40 mg the bulk one, with a real gap
    // between them. 20 mg is carried by fewer sellers, 5 mg by fewer still.
    commonVialSizes: [5, 10, 20, 40],
    vialUnit: 'mg',
    typicalDose: 5,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 5,
    dosingPattern: '5 mg 5× weekly (subcutaneous) in commonly published protocols',
    shortDescription:
      'A 16-amino-acid peptide encoded by mitochondrial DNA, studied for its role in metabolic regulation and insulin sensitivity. Not FDA-approved for any use. Most published dosing comes from animal research rather than human trials; the single human study to date used intravenous, not subcutaneous, administration.',
  },

  // ───────── Libido ─────────
  {
    slug: 'pt-141',
    name: 'PT-141',
    aliases: ['Bremelanotide', 'Vyleesi'],
    category: 'libido',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-18',
    // 10 mg is the common size; 5 mg is widely available at a higher per-mg
    // cost. 20 mg exists but is uncommon.
    commonVialSizes: [5, 10],
    vialUnit: 'mg',
    typicalDose: 1.25,
    typicalDoseUnit: 'mg',
    typicalDosesPerWeek: 2,
    dosingPattern: 'As needed, up to 1 dose per 24 hours (subcutaneous)',
    shortDescription:
      'A melanocortin receptor agonist. Marketed in the US under the brand name Vyleesi (FDA-approved for hypoactive sexual desire disorder in premenopausal women). Used off-label by other populations.',
  },

  // ───────── Neuropeptides & hormones ─────────
  {
    slug: 'vip',
    name: 'VIP',
    aliases: ['Vasoactive intestinal peptide', 'VIP-28', 'Aviptadil'],
    category: 'other',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // Sources disagree. Reagent catalogs (Sigma, Thermo) list 0.25 to 2.5 mg;
    // peptide sellers list 5 and 10 mg. The picker follows the sellers, and the
    // catalog sizes stay hand entry. Dose is a prefill, not a protocol.
    commonVialSizes: [5, 10],
    vialUnit: 'mg',
    typicalDose: 50,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous) in commonly published protocols',
    shortDescription:
      'A 28-amino-acid neuropeptide found in the gut, lungs, brain and immune system. Its synthetic form is called aviptadil. Studied for circulation, lung and immune function. Not approved for human use as sold by research suppliers.',
  },
  {
    slug: 'kisspeptin-10',
    name: 'Kisspeptin-10',
    aliases: ['Kisspeptin', 'KP-10', 'Metastin(45-54)', 'Kisspetin-10'],
    category: 'other',
    legalStatus: 'research-chemical',
    legalStatusLastUpdated: '2026-12-20',
    // 5 and 10 mg are the peptide-seller sizes. Reagent catalogs sell 1 mg,
    // left to hand entry. Dose is a prefill; published human work used timed
    // infusions, not a fixed injection schedule.
    commonVialSizes: [5, 10],
    vialUnit: 'mg',
    typicalDose: 200,
    typicalDoseUnit: 'mcg',
    typicalDosesPerWeek: 3,
    dosingPattern: 'Varies; commonly published protocols run a few times per week (subcutaneous)',
    shortDescription:
      'A 10-amino-acid fragment of kisspeptin, a hormone that signals the brain to release gonadotropin-releasing hormone. Studied in reproductive endocrinology. Not approved for human use.',
  },

  // ───────── Measured in international units (IU) ─────────
  {
    slug: 'hgh',
    name: 'HGH (Somatropin)',
    aliases: ['Somatropin', 'Human Growth Hormone'],
    category: 'growth-hormone',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-25',
    // Somatropin pens and vials run 4 to 36 IU. 10 and 12 IU are the everyday
    // sizes; 16, 24, and 36 IU cover the larger vials.
    commonVialSizes: [10, 12, 16, 24, 36],
    vialUnit: 'IU',
    typicalDose: 2,
    typicalDoseUnit: 'IU',
    typicalDosesPerWeek: 7,
    dosingPattern: '1× daily (subcutaneous)',
    shortDescription:
      'A recombinant form of human growth hormone. FDA-approved by prescription for specific growth hormone deficiencies and related conditions. Measured and dosed in international units (IU).',
  },
  {
    slug: 'hcg',
    name: 'HCG',
    aliases: ['Human Chorionic Gonadotropin'],
    category: 'other',
    legalStatus: 'prescription',
    legalStatusLastUpdated: '2026-05-25',
    // 5000 and 10000 IU are the standard vials; 1000 and 2000 IU are the
    // smaller repeat-dose sizes.
    commonVialSizes: [1000, 2000, 5000, 10000],
    vialUnit: 'IU',
    typicalDose: 500,
    typicalDoseUnit: 'IU',
    typicalDosesPerWeek: 3,
    dosingPattern: 'Varies; often a few times per week (subcutaneous or intramuscular)',
    shortDescription:
      'A hormone (human chorionic gonadotropin) used in fertility treatment and prescribed in some hormone protocols. Sold and dosed in international units (IU).',
  },
];

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** Find a peptide by its URL slug. Returns undefined if not found. */
export function getPeptideBySlug(slug: string): Peptide | undefined {
  return PEPTIDES.find((p) => p.slug === slug);
}

/** Get all peptides in a category. */
export function getPeptidesByCategory(category: PeptideCategory): Peptide[] {
  return PEPTIDES.filter((p) => p.category === category);
}

/** Get all peptides with a given legal status. */
export function getPeptidesByLegalStatus(status: LegalStatus): Peptide[] {
  return PEPTIDES.filter((p) => p.legalStatus === status);
}

/** Human-friendly label for a legal status. */
export function legalStatusLabel(status: LegalStatus): string {
  switch (status) {
    case 'prescription':
      return 'Prescription medication';
    case 'research-chemical':
      return 'Not FDA-approved for human use';
    case 'supplement':
      return 'Available as a dietary supplement';
  }
}

/** Human-friendly label for a category. */
export function categoryLabel(category: PeptideCategory): string {
  switch (category) {
    case 'glp-1':
      return 'GLP-1 / Metabolic';
    case 'recovery':
      return 'Recovery & Tissue Repair';
    case 'longevity':
      return 'Longevity';
    case 'growth-hormone':
      return 'Growth Hormone';
    case 'aesthetic':
      return 'Skin & Aesthetic';
    case 'libido':
      return 'Libido';
    case 'other':
      return 'Other';
  }
}
