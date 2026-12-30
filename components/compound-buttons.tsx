import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ebookUrl } from '@/data/library-links';

/** eBook and biohacking buttons shown under a compound summary. */
export function CompoundButtons({ slug, name }: { slug: string; name: string }) {
  const t = useTranslations('learn');

  const ebook = ebookUrl(slug);

  const style =
    'rounded-lg border border-brand-600 px-4 py-2 text-sm font-semibold transition';

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {ebook && (
        <a
          data-track="learn_ebook"
          href={ebook}
          target="_blank"
          rel="noopener"
          className={`${style} bg-brand-600 text-white hover:bg-brand-700`}
        >
          {t('ebookButton', { name })}
        </a>
      )}
      <Link
        data-track="learn_biohacking"
        href={`/learn/${slug}/biohacking`}
        className={`${style} text-brand-700 hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-950/30`}
      >
        {t('biohackingButton', { name })}
      </Link>
    </div>
  );
}
