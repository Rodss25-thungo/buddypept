import { pageAlternates } from '@/lib/seo';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { use } from 'react';
import { Link } from '@/i18n/navigation';
import { getPeptideBySlug } from '@/data/peptides';
import { LEARN_SLUGS } from '@/data/peptide-education';
import { Buddy } from '@/components/buddy';
import { LibraryBrowser, type LibraryEntry } from '@/components/library-browser';
import { LearnGate } from '@/components/learn-gate';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: t('learnTitle'),
    description: t('learnDescription'),
    alternates: pageAlternates(locale, '/learn'),
  };
}

export default function LearnIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('learn');
  // Teasers come from the catalog so the library index reads in the visitor's
  // language; the peptide's name stays as-is, being a proper noun.
  const edu = useTranslations('peptideEducation');

  const entries: LibraryEntry[] = LEARN_SLUGS.flatMap((slug) => {
    const peptide = getPeptideBySlug(slug);
    if (!peptide) return [];
    const { name, aliases = [], category } = peptide;
    return [{ slug, name, aliases, category, teaser: edu(`${slug}.teaser`) }];
  });

  return (
    // data-wide-page lets the header and footer widen to match (see those files).
    <main data-wide-page className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-10">
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-6 sm:text-left">
        <Buddy variant="hug" className="h-24 w-auto sm:h-36" />
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t('intro')}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <LearnGate source="library">
          <LibraryBrowser entries={entries} />
        </LearnGate>
      </div>

      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-4 rounded-2xl border border-zinc-200 bg-brand-50/50 p-5 text-center dark:border-zinc-800 dark:bg-brand-950/20">
        <Buddy variant="thumbs" className="h-24 w-auto shrink-0" />
        <div>
          <p className="text-base font-medium">{t('mathTitle')}</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {t('mathBody')}
          </p>
          <Link data-track="learn_index_calculator"
            href="/calculator"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {t('openCalculator')} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
