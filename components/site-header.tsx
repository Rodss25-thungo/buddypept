import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LogoMark, Wordmark } from './logo';
import { LanguageSwitcher } from './language-switcher';

/**
 * Site-wide header. Brand presence on every page: logo + wordmark on the left,
 * a calculator call-to-action on the right. Sticky so it stays handy on mobile.
 *
 * The language switcher renders nothing while only one locale is live, so this
 * looks exactly as it does today until Portuguese or Spanish is launched.
 */
export function SiteHeader() {
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-background/90 backdrop-blur dark:border-zinc-800">
      <div className="mx-auto flex max-w-3xl [body:has([data-wide-page])_&]:max-w-6xl items-center justify-between px-3 py-3 sm:px-4">
        <Link href="/" className="flex items-center gap-2 max-[359px]:gap-1.5">
          <LogoMark className="h-7 w-7 max-[359px]:h-6 max-[359px]:w-6" />
          <Wordmark className="text-base max-[359px]:text-sm sm:text-lg" />
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <Link data-track="header_calculator"
            href="/calculator"
            className="rounded-lg bg-brand-600 px-2.5 py-1.5 text-sm max-[359px]:px-1.5 max-[359px]:text-xs sm:px-3.5 font-semibold text-white transition hover:bg-brand-700"
          >
            {t('calculator')}
          </Link>
        </div>
      </div>
    </header>
  );
}
