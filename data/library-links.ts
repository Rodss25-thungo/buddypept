/**
 * Direct research eBook links on mutoryx.shop: one click, no email form.
 * Readers already signed up here. HCG has no eBook.
 */
const EBOOK_RESOURCES: Record<string, string> = {
  semaglutide: 'semaglutide',
  tirzepatide: 'tirzepatide',
  retatrutide: 'glp-3-r',
  'bpc-157': 'bpc-157',
  'tb-500': 'tb-500',
  'thymosin-beta-4': 'thymosin-beta-4',
  glow: 'glow',
  klow: 'klow',
  kpv: 'kpv',
  'll-37': 'll-37',
  'ghk-cu': 'ghk-cu',
  'ahk-cu': 'ahk-cu',
  'snap-8': 'snap-8',
  ipamorelin: 'ipamorelin',
  'cjc-1295-dac': 'cjc-1295',
  'cjc-1295-no-dac': 'cjc-1295',
  sermorelin: 'sermorelin',
  'cjc-1295-no-dac-ipamorelin': 'cjc-1295-ipamorelin',
  tesamorelin: 'tesamorelin',
  'tesamorelin-ipamorelin': 'tsm-ipa',
  'nad-plus': 'nad',
  'ss-31': 'ss-31',
  'mots-c': 'mots-c',
  vip: 'vip',
  'kisspeptin-10': 'kisspeptin-10',
  hgh: 'hgh',
};

/** The compound's eBook link, or null when it has none. */
export function ebookUrl(slug: string): string | null {
  const resource = EBOOK_RESOURCES[slug];
  return resource
    ? `https://www.mutoryx.shop/?mxr_ebook=${resource}-research-overview&src=buddypept`
    : null;
}
