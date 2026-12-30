import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getPeptideBySlug } from '@/data/peptides';
import { LEARN_SLUGS, isLearnSlug } from '@/data/peptide-education';
import { LearnGate } from '@/components/learn-gate';
import { routing } from '@/i18n/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    LEARN_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const peptide = getPeptideBySlug(slug);
  return { title: peptide ? `${peptide.name}: Biohacking | BuddyPept` : 'BuddyPept' };
}

export default async function BiohackingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const peptide = getPeptideBySlug(slug);
  if (!peptide || !isLearnSlug(slug)) notFound();

  const t = await getTranslations('learn');
  const source = await readFile(
    // English sits at the root; other languages in their own folder.
    path.join(process.cwd(), 'content', 'biohacking', locale === 'en' ? '' : locale, `${slug}.md`),
    'utf8'
  );
  // The first block is the "# Name: Biohacking" title, rendered separately.
  const [title, ...blocks] = source.replace(/\r/g, '').trim().split(/\n{2,}/);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <Link href={`/learn/${slug}`} className="text-sm font-medium text-brand-700 hover:underline dark:text-brand-400">
        ← {peptide.name}
      </Link>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title.replace(/^#\s*/, '')}
      </h1>
      <div className="mt-8">
        <LearnGate source={peptide.name}>
          <div className="space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {blocks.map((block, i) => (
              <Block key={i} text={block} prefix={locale === 'en' ? '' : `/${locale}`} />
            ))}
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              {t('disclaimer')}
            </div>
          </div>
        </LearnGate>
      </div>
    </main>
  );
}

/** Renders the small markdown subset the summaries use: paragraphs, lists, bold, links. */
function Block({ text, prefix }: { text: string; prefix: string }) {
  const lines = text.split('\n');
  const firstBullet = lines.findIndex((l) => l.startsWith('- '));
  const intro = firstBullet === -1 ? lines : lines.slice(0, firstBullet);
  const bullets = firstBullet === -1 ? [] : lines.slice(firstBullet);
  return (
    <div>
      {intro.length > 0 && <p>{inline(intro.join(' '), prefix)}</p>}
      {bullets.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {bullets.map((l, i) => (
            <li key={i}>{inline(l.replace(/^- /, ''), prefix)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function inline(text: string, prefix: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, label, url] = link;
    const internal = url.startsWith('https://www.buddypept.com');
    return (
      <a
        key={i}
        href={internal ? prefix + url.replace('https://www.buddypept.com', '') : url}
        {...(internal ? {} : { target: '_blank', rel: 'noopener' })}
        className="font-medium text-brand-700 underline dark:text-brand-400"
      >
        {label}
      </a>
    );
  });
}
