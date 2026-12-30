import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Link } from '@/i18n/navigation';
import { CommunityCTA } from '@/components/community-cta';
import { HeroExample } from '@/components/hero-example';
import { MoleculeWatermark } from '@/components/molecule-watermark';
import { Prose } from '@/components/prose';
import { pageAlternates } from '@/lib/seo';
import type { Metadata } from 'next';

/**
 * BuddyPept homepage.
 *
 * Brand-aligned marketing copy (calm, kind, precise; no medical claims, no
 * dose recommendations, no selling). Carries the mission, the "we give, they
 * sell" zag, and the "the math doesn't lie" trueline. Copy now lives in
 * messages/<locale>.json under the `home` namespace.
 *
 * Styling: minimal Tailwind.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: pageAlternates(locale, '/') };
}

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('home');

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <main className="flex-1">
        {/* ───── Hero ───── */}
        <section className="relative isolate overflow-hidden border-b border-zinc-200/70 bg-gradient-to-b from-brand-50 to-background dark:border-zinc-800 dark:from-brand-950/30 dark:to-background">
          <MoleculeWatermark className="-left-24 -top-8 h-60 w-60 md:-left-16 md:top-5 md:h-[26rem] md:w-[26rem]" />
          <MoleculeWatermark className="-bottom-14 -right-28 h-64 w-64 rotate-180 md:-right-16 md:h-[28rem] md:w-[28rem]" />
          <div className="mx-auto grid max-w-5xl items-center gap-16 px-4 py-12 md:grid-cols-2 md:gap-8 md:py-20">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
                {t('heroTitle')}
              </h1>
              <Prose
                text={t('heroBody')}
                className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link data-track="home_hero_calculator"
                  href="/calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-700 bg-brand-700 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-800"
                >
                  {t('openCalculator')}
                  <span aria-hidden>→</span>
                </Link>
                <Link data-track="home_hero_learn"
                  href="/learn"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-600 bg-background px-6 py-3 text-base font-semibold text-brand-700 transition hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-950/40"
                >
                  {t('learnPeptides')}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
            <HeroExample />
          </div>
        </section>

        {/* ───── The problem ───── */}
        <section className="bg-brand-50/50 dark:bg-brand-950/15">
          <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              {t('problemTitle')}
            </h2>
            <Prose
              text={t('problemBody')}
              className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
            />
          </div>
        </section>

        {/* ───── What it is ───── */}
        <section className="relative isolate overflow-hidden">
          <MoleculeWatermark className="-right-28 -top-12 h-72 w-72 md:-right-16 md:h-[26rem] md:w-[26rem]" />
          <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            {t('whatTitle')}
          </h2>
          <Prose
            text={t('whatBody')}
            className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
          />
          <p className="mt-6 border-l-4 border-amber-500 pl-3.5 text-lg font-semibold italic text-brand-700 dark:text-brand-400">
            {t('trueline')}
          </p>
          </div>
        </section>

        {/* ───── How it works ───── */}
        <section className="bg-brand-50/50 dark:bg-brand-950/15">
          <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              {t('howTitle')}
            </h2>
            <ol className="mt-6 space-y-5">
              <HowStep n={1} text={t('howStep1')} />
              <HowStep n={2} text={t('howStep2')} />
              <HowStep n={3} text={t('howStep3')} />
            </ol>
          </div>
        </section>

        {/* ───── Bottom CTA ───── */}
        <section className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t('closingTitle')}
            </h2>
            <div className="mt-8">
              <Link data-track="home_bottom_calculator"
                href="/calculator"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                {t('openCalculator')}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <CommunityCTA />
      </main>
    </div>
  );
}

function HowStep({ n, text }: { n: number; text: string }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
        {n}
      </span>
      <span className="pt-1 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
        {text}
      </span>
    </li>
  );
}
