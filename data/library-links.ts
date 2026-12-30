/** Compounds with a research eBook on mutoryx.shop. HCG has none. */
export const EBOOK_URL = 'https://www.mutoryx.shop/#library';

const NO_EBOOK = new Set<string>(['hcg']);

export function hasEbook(slug: string): boolean {
  return !NO_EBOOK.has(slug);
}
