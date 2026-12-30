'use client';

import { useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CompoundButtons } from '@/components/compound-buttons';
import type { PeptideCategory } from '@/data/peptides';

export type LibraryEntry = {
  slug: string;
  name: string;
  aliases: string[];
  category: PeptideCategory;
  teaser: string;
};

/** Order of the chips and of the groups inside the search dropdown. */
const CATEGORIES: PeptideCategory[] = [
  'glp-1',
  'growth-hormone',
  'recovery',
  'aesthetic',
  'longevity',
  'libido',
  'other',
];

/** "bpc157" finds "BPC-157". */
const normalize = (value: string) =>
  value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/** The library index: search with a dropdown, category chips and a card grid. */
export function LibraryBrowser({ entries }: { entries: LibraryEntry[] }) {
  const t = useTranslations('learn');
  const listId = useId();
  const topRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [category, setCategory] = useState<PeptideCategory | 'all'>('all');

  const categories = CATEGORIES.filter((c) =>
    entries.some((e) => e.category === c)
  );

  // While a compound is picked the box holds its name; reopening lists everything.
  const needle = picked ? '' : normalize(query);
  const matches = categories.flatMap((c) =>
    entries.filter(
      (e) =>
        e.category === c &&
        (!needle ||
          [e.name, ...e.aliases].some((s) => normalize(s).includes(needle)))
    )
  );

  const visible = picked
    ? entries.filter((e) => e.slug === picked)
    : entries.filter((e) => category === 'all' || e.category === category);

  const optionId = (slug: string) => `${listId}-${slug}`;

  function scrollToResults() {
    // Only pull the page back up, never push it down on first use.
    const top = topRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) topRef.current?.scrollIntoView({ block: 'start' });
  }

  function pick(entry: LibraryEntry) {
    setPicked(entry.slug);
    setQuery(entry.name);
    setCategory('all');
    setOpen(false);
    inputRef.current?.blur();
    scrollToResults();
  }

  function choose(next: PeptideCategory | 'all') {
    setCategory(next);
    setPicked(null);
    setQuery('');
    scrollToResults();
  }

  function move(next: number) {
    setActive(next);
    document
      .getElementById(optionId(matches[next].slug))
      ?.scrollIntoView({ block: 'nearest' });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(0);
      } else if (matches.length > 0) {
        const step = e.key === 'ArrowDown' ? 1 : -1;
        move(Math.min(Math.max(active + step, 0), matches.length - 1));
      }
      return;
    }
    if (e.key === 'Enter' && open && matches[active]) {
      e.preventDefault();
      pick(matches[active]);
    }
  }

  const chip = (selected: boolean) =>
    `shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition ${
      selected
        ? 'border-brand-500 bg-brand-100 font-semibold text-brand-900 dark:border-brand-400 dark:bg-brand-900/60 dark:text-brand-100'
        : 'border-zinc-300 bg-white hover:border-brand-400 dark:border-zinc-700 dark:bg-zinc-900'
    }`;

  return (
    <div ref={topRef} className="scroll-mt-16">
      <div className="sticky top-[58px] z-[9] bg-background/95 py-3 backdrop-blur">
        <div className="relative mx-auto max-w-xl">
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label={t('searchLabel')}
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              open && matches[active] ? optionId(matches[active].slug) : undefined
            }
            autoComplete="off"
            spellCheck={false}
            placeholder={t('searchPlaceholder', { count: entries.length })}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(null);
              setActive(0);
              setOpen(true);
            }}
            onFocus={(e) => {
              e.target.select();
              setActive(0);
              setOpen(true);
            }}
            onClick={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={onKeyDown}
            className="w-full rounded-2xl border-2 border-brand-600 bg-white py-3.5 pr-12 pl-4 text-base dark:bg-zinc-900"
          />
          <button
            type="button"
            tabIndex={-1}
            aria-label={t('showAll')}
            // Keeps focus on the input, so the list does not close and reopen.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (open) {
                setOpen(false);
                return;
              }
              setPicked(null);
              setQuery('');
              setActive(0);
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-0 px-4 text-lg text-brand-600 dark:text-brand-400"
          >
            <span aria-hidden>▾</span>
          </button>

          <div
            id={listId}
            role="listbox"
            aria-label={t('searchLabel')}
            hidden={!open}
            onMouseDown={(e) => e.preventDefault()}
            className="absolute inset-x-0 top-full mt-1.5 max-h-[min(20rem,50vh)] overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-left shadow-xl dark:border-zinc-700 dark:bg-zinc-900"
          >
            {matches.map((entry, i) => {
              const alias =
                needle && !normalize(entry.name).includes(needle)
                  ? entry.aliases.find((a) => normalize(a).includes(needle))
                  : undefined;
              return (
                <div key={entry.slug}>
                  {entry.category !== matches[i - 1]?.category && (
                    <p
                      aria-hidden
                      className="px-4 pt-3 pb-1 text-[11px] font-semibold tracking-wider text-brand-700 uppercase dark:text-brand-400"
                    >
                      {t(`categories.${entry.category}`)}
                    </p>
                  )}
                  <div
                    id={optionId(entry.slug)}
                    role="option"
                    aria-selected={i === active}
                    data-track="learn_search_result"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(entry)}
                    className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 ${
                      i === active ? 'bg-brand-50 dark:bg-brand-900/40' : ''
                    }`}
                  >
                    <span>{entry.name}</span>
                    {alias && (
                      <span className="truncate text-xs text-zinc-500">{alias}</span>
                    )}
                  </div>
                </div>
              );
            })}
            {matches.length === 0 && (
              <p className="px-4 py-3 text-sm text-zinc-500">
                {t('noMatch')}{' '}
                <Link
                  href="/calculator"
                  className="font-semibold text-brand-700 underline dark:text-brand-400"
                >
                  {t('openCalculator')}
                </Link>
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-wrap lg:justify-center">
          {(['all', ...categories] as const).map((c) => {
            const selected = !picked && category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(c)}
                className={chip(selected)}
              >
                {c === 'all'
                  ? t('allChip', { count: entries.length })
                  : `${t(`categories.${c}`)} ${entries.filter((e) => e.category === c).length}`}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map(({ slug, name, teaser }) => (
          <li
            key={slug}
            className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-brand-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-800"
          >
            <Link data-track="learn_index_entry" href={`/learn/${slug}`} className="group flex-1">
              <span className="block text-base font-semibold group-hover:text-brand-700 dark:group-hover:text-brand-400">
                {name} <span aria-hidden>→</span>
              </span>
              <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                {teaser}
              </span>
            </Link>
            <CompoundButtons slug={slug} name={name} />
          </li>
        ))}
      </ul>
    </div>
  );
}
