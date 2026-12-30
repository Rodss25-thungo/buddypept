import { useLocale, useTranslations } from 'next-intl';
import { Buddy } from './buddy';
import { SyringeDiagram } from './syringe-diagram';
import { calculateDose } from '@/lib/calculator';
import { formatNum } from '@/lib/format';

/**
 * Worked example on the home page: what the calculator gives back.
 * The result is computed by the same function the calculator uses.
 */
const EXAMPLE = { vialMg: 5, waterMl: 2, doseMg: 0.25 } as const;

export function HeroExample() {
  const t = useTranslations('calculator');
  const locale = useLocale();
  const { syringeUnits } = calculateDose({
    vialAmount: EXAMPLE.vialMg,
    vialUnit: 'mg',
    waterMl: EXAMPLE.waterMl,
    targetDose: EXAMPLE.doseMg,
    targetDoseUnit: 'mg',
    syringeType: 'U-100',
  });
  const num = (n: number) => formatNum(locale, n, 2);
  const rows = [
    [t('result.vialStrength'), `${num(EXAMPLE.vialMg)} ${t('unit.mgShort')}`],
    [t('result.bacWater'), `${num(EXAMPLE.waterMl)} mL`],
    [t('result.dose'), `${num(EXAMPLE.doseMg)} ${t('unit.mgShort')}`],
  ];

  return (
    <div className="relative rounded-3xl border border-zinc-200 bg-white p-5 text-left shadow-xl shadow-brand-500/10 dark:border-zinc-800 dark:bg-zinc-900/90">
      <Buddy className="absolute -top-14 right-4 h-24 w-auto drop-shadow-sm" />
      <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
        {t('result.label')}
      </p>
      <p className="mb-3 text-6xl font-extrabold leading-tight text-brand-700 dark:text-brand-400">
        {num(syringeUnits)} <span className="text-2xl">{t('units')}</span>
      </p>
      <SyringeDiagram
        scale="U-100"
        maxMl={1}
        shortLabel={t('barrel.insulin10.short')}
        drawAmount={syringeUnits}
      />
      <dl className="mt-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 border-t border-zinc-200 py-2 dark:border-zinc-800">
            <dt className="text-zinc-500 dark:text-zinc-400">{label}</dt>
            <dd className="whitespace-nowrap font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
        {t('result.disclaimer')}
      </p>
    </div>
  );
}
