type CsvKeywordEntry = {
  phrase: string;
  avgMonthlySearches: number;
};

export const CSV_SEO_KEYWORD_ENTRIES: ReadonlyArray<CsvKeywordEntry> = [
  // Top tier 50K/mo from keyword CSV
  { phrase: 'sim owner details', avgMonthlySearches: 500000 },
  { phrase: 'mobile number details', avgMonthlySearches: 500000 },
  { phrase: 'sim card', avgMonthlySearches: 500000 },
  { phrase: 'sim data', avgMonthlySearches: 500000 },
  { phrase: 'sim info', avgMonthlySearches: 500000 },
  { phrase: 'sim information', avgMonthlySearches: 500000 },
  { phrase: 'sim card ownership details', avgMonthlySearches: 500000 },
  // 50K searches from CSV with 900% YoY growth
  { phrase: 'live tracker sim data', avgMonthlySearches: 50000 },
  { phrase: 'sim information with number', avgMonthlySearches: 50000 },
  { phrase: 'sim data information', avgMonthlySearches: 50000 },
  { phrase: 'check sim owner name by mobile number online', avgMonthlySearches: 50000 },
  { phrase: 'owner details by mobile number', avgMonthlySearches: 50000 },
  { phrase: 'mobile number owner details', avgMonthlySearches: 50000 },
  { phrase: 'mobile number detail with name and address', avgMonthlySearches: 50000 },
  { phrase: 'mobile number details with owner name and address', avgMonthlySearches: 50000 },
  { phrase: 'mobile number details with owner name', avgMonthlySearches: 50000 },
  // Standard 5K-50K keywords from CSV
  { phrase: 'sim owner', avgMonthlySearches: 50000 },
  { phrase: 'sim details', avgMonthlySearches: 50000 },
  { phrase: 'sim no detail', avgMonthlySearches: 50000 },
  { phrase: 'sim ownership', avgMonthlySearches: 50000 },
  { phrase: 'sim card owner', avgMonthlySearches: 50000 },
  { phrase: 'sim data check', avgMonthlySearches: 50000 },
  { phrase: 'check sim owner', avgMonthlySearches: 50000 },
  { phrase: 'sim number check', avgMonthlySearches: 50000 },
  { phrase: 'check sim owner details', avgMonthlySearches: 50000 },
  { phrase: 'sim owner details online', avgMonthlySearches: 50000 },
  { phrase: 'sim owner details by number', avgMonthlySearches: 50000 },
  { phrase: 'sim owner details online check', avgMonthlySearches: 50000 },
  { phrase: 'sim details by number', avgMonthlySearches: 50000 },
  { phrase: 'sim number details online check', avgMonthlySearches: 50000 },
  // From the new Google Keyword CSV file (July 2026)
  { phrase: 'phone number details with name', avgMonthlySearches: 5000 },
  { phrase: 'mobile number information', avgMonthlySearches: 5000 },
  { phrase: 'sim details check', avgMonthlySearches: 5000 },
  { phrase: 'sim ownership check', avgMonthlySearches: 5000 },
  { phrase: 'sim tracking number', avgMonthlySearches: 5000 },
  { phrase: 'sim tracker online', avgMonthlySearches: 5000 },
  { phrase: 'sim no details', avgMonthlySearches: 5000 },
  { phrase: 'sim name check', avgMonthlySearches: 5000 },
  { phrase: 'mobile number detail with name', avgMonthlySearches: 5000 },
  { phrase: 'check sim details by number', avgMonthlySearches: 5000 },
  { phrase: 'check sim owner name by mobile number', avgMonthlySearches: 5000 },
  { phrase: 'owner details by phone number', avgMonthlySearches: 5000 },
  { phrase: 'mobile owner details', avgMonthlySearches: 5000 },
  { phrase: 'phone number owner details', avgMonthlySearches: 5000 },
  { phrase: 'registered sim card', avgMonthlySearches: 5000 },
  { phrase: 'registered sim', avgMonthlySearches: 5000 },
  { phrase: 'sim number details online', avgMonthlySearches: 500 },
  { phrase: 'online mobile number details', avgMonthlySearches: 500 },
  { phrase: 'sim card number details online', avgMonthlySearches: 500 },
  { phrase: 'sim card details', avgMonthlySearches: 5000 },
  { phrase: 'sim card information', avgMonthlySearches: 500 },
  { phrase: 'check sim owner name', avgMonthlySearches: 500 },
  { phrase: 'check sim owner details online', avgMonthlySearches: 500 },
  { phrase: 'sim number check online', avgMonthlySearches: 500 },
  { phrase: 'mobile number data check', avgMonthlySearches: 50 },
  { phrase: 'number detail with name and address online', avgMonthlySearches: 500 },
  // Existing broader keyword set preserved
  { phrase: 'cnic info', avgMonthlySearches: 50000 },
  { phrase: 'pak sim ga', avgMonthlySearches: 50000 },
  { phrase: 'cnic sim pk', avgMonthlySearches: 50000 },
  { phrase: 'tracker sim', avgMonthlySearches: 50000 },
  { phrase: 'pak database', avgMonthlySearches: 50000 },
  { phrase: 'pak sim data', avgMonthlySearches: 50000 },
  { phrase: 'pak sim info', avgMonthlySearches: 50000 },
  { phrase: 'cnic sim check', avgMonthlySearches: 50000 },
  { phrase: 'sim data online', avgMonthlySearches: 50000 },
  { phrase: 'sim info system', avgMonthlySearches: 50000 },
  { phrase: 'sim number info', avgMonthlySearches: 50000 },
  { phrase: 'sim detail check', avgMonthlySearches: 50000 },
  { phrase: 'check sim by cnic', avgMonthlySearches: 50000 },
  { phrase: 'cnic check online', avgMonthlySearches: 50000 },
  { phrase: 'sim data checking', avgMonthlySearches: 50000 },
  { phrase: 'check owner of sim', avgMonthlySearches: 50000 },
  { phrase: 'pak sim data check', avgMonthlySearches: 50000 },
  { phrase: 'ufone number check', avgMonthlySearches: 50000 },
  { phrase: 'cell number details', avgMonthlySearches: 50000 },
  { phrase: 'pak sim information', avgMonthlySearches: 50000 },
  { phrase: 'check sim card number', avgMonthlySearches: 50000 },
  { phrase: 'sim information system', avgMonthlySearches: 50000 },
  { phrase: 'ufone number check code', avgMonthlySearches: 50000 },
  { phrase: 'sim card owner details online', avgMonthlySearches: 50000 },
  { phrase: 'sim verification on cnic', avgMonthlySearches: 50000 },
  { phrase: 'details of number on sim card', avgMonthlySearches: 50000 },
  { phrase: '668 sim', avgMonthlySearches: 5000 },
  { phrase: 'pak sim', avgMonthlySearches: 5000 },
  { phrase: 'cnic sim', avgMonthlySearches: 5000 },
  { phrase: 'check sim', avgMonthlySearches: 5000 },
  { phrase: 'number sim', avgMonthlySearches: 5000 },
  { phrase: 'online sim', avgMonthlySearches: 5000 },
  { phrase: 'pakdata ml', avgMonthlySearches: 5000 },
  { phrase: 'sim number', avgMonthlySearches: 5000 },
  { phrase: 'verify sim', avgMonthlySearches: 5000 },
  { phrase: 'paksim data', avgMonthlySearches: 5000 },
  { phrase: 'sim card no', avgMonthlySearches: 5000 },
  { phrase: 'sim data pk', avgMonthlySearches: 5000 },
  { phrase: 'sim info pk', avgMonthlySearches: 5000 },
  { phrase: 'cnic details', avgMonthlySearches: 5000 },
  { phrase: 'pak data sim', avgMonthlySearches: 5000 },
  { phrase: 'pakistan sim', avgMonthlySearches: 5000 },
  { phrase: 'sim id check', avgMonthlySearches: 5000 },
  { phrase: '668 sim check', avgMonthlySearches: 5000 },
  { phrase: 'cnic sim info', avgMonthlySearches: 5000 },
  { phrase: 'live sim data', avgMonthlySearches: 5000 },
  { phrase: 'ownership sim', avgMonthlySearches: 5000 },
  { phrase: 'pta sim check', avgMonthlySearches: 5000 },
  { phrase: 'check sim info', avgMonthlySearches: 5000 },
  { phrase: 'fresh sim data', avgMonthlySearches: 5000 },
  { phrase: 'person tracker', avgMonthlySearches: 5000 },
  { phrase: 'sim check code', avgMonthlySearches: 5000 },
  { phrase: 'sim data owner', avgMonthlySearches: 5000 },
  { phrase: 'sim info check', avgMonthlySearches: 5000 },
  { phrase: 'sim on my cnic', avgMonthlySearches: 5000 },
  { phrase: 'sim owner data', avgMonthlySearches: 5000 },
  { phrase: 'sim owner name', avgMonthlySearches: 5000 },
  { phrase: 'sim card number', avgMonthlySearches: 5000 },
  { phrase: 'sim check owner', avgMonthlySearches: 5000 },
  { phrase: 'sim data detail', avgMonthlySearches: 5000 },
  { phrase: 'online sim check', avgMonthlySearches: 5000 },
  { phrase: 'owner sim detail', avgMonthlySearches: 5000 },
  { phrase: 'pak sim data apk', avgMonthlySearches: 5000 },
  { phrase: 'sim data tracker', avgMonthlySearches: 5000 },
  { phrase: 'sim detail owner', avgMonthlySearches: 5000 },
  { phrase: 'sim details info', avgMonthlySearches: 5000 },
  { phrase: 'sim info details', avgMonthlySearches: 5000 },
  { phrase: 'sim name checker', avgMonthlySearches: 5000 },
  { phrase: 'sim verification', avgMonthlySearches: 5000 },
  { phrase: 'cnic check number', avgMonthlySearches: 5000 },
  { phrase: 'id card sim check', avgMonthlySearches: 5000 },
  { phrase: 'number check cnic', avgMonthlySearches: 5000 },
  { phrase: 'number data check', avgMonthlySearches: 5000 },
  { phrase: 'sim check details', avgMonthlySearches: 5000 },
  { phrase: 'sim data tracking', avgMonthlySearches: 5000 },
  { phrase: 'cnic details check', avgMonthlySearches: 5000 },
  { phrase: 'cnic owner details', avgMonthlySearches: 5000 },
  { phrase: 'fresh sim database', avgMonthlySearches: 5000 },
  { phrase: 'pk sim data online', avgMonthlySearches: 5000 },
  { phrase: 'sim check pakistan', avgMonthlySearches: 5000 },
  { phrase: 'sim details online', avgMonthlySearches: 5000 },
  { phrase: 'sim identity check', avgMonthlySearches: 5000 },
  { phrase: 'sim register check', avgMonthlySearches: 5000 },
  { phrase: '668 sim information', avgMonthlySearches: 5000 },
  { phrase: 'cnic details online', avgMonthlySearches: 5000 },
  { phrase: 'cnic number details', avgMonthlySearches: 5000 },
  { phrase: 'cnic sim check code', avgMonthlySearches: 5000 },
  { phrase: 'online sim database', avgMonthlySearches: 5000 },
  { phrase: 'online sim location', avgMonthlySearches: 5000 },
  { phrase: 'pta sim information', avgMonthlySearches: 5000 },
  { phrase: 'nadra sim owner details', avgMonthlySearches: 5000 },
  { phrase: 'nadra sim check', avgMonthlySearches: 500 },
  { phrase: 'nadra sim information', avgMonthlySearches: 500 },
  { phrase: 'network sim card', avgMonthlySearches: 500 },
  { phrase: 'all network sim details', avgMonthlySearches: 500 },
  { phrase: 'all network data sim', avgMonthlySearches: 500 },
  { phrase: 'sim network check online', avgMonthlySearches: 50 },
  { phrase: 'number location in pakistan', avgMonthlySearches: 5000 },
  { phrase: 'sim location check', avgMonthlySearches: 500 },
  { phrase: 'sim location details', avgMonthlySearches: 500 },
  { phrase: 'location of sim number', avgMonthlySearches: 500 },
  { phrase: 'trace sim number location', avgMonthlySearches: 500 },
  { phrase: 'sim location tracker pakistan', avgMonthlySearches: 5000 },
  { phrase: 'telenor sim owner details', avgMonthlySearches: 500 },
  { phrase: 'telenor sim number check online', avgMonthlySearches: 5000 },
  { phrase: 'zong sim owner details', avgMonthlySearches: 5000 },
  { phrase: 'zong sim number check online', avgMonthlySearches: 5000 },
  { phrase: 'jazz sim owner details', avgMonthlySearches: 5000 },
  { phrase: 'jazz sim number check by cnic', avgMonthlySearches: 5000 },
  { phrase: 'ufone sim owner details', avgMonthlySearches: 500 },
  { phrase: 'ufone sim number check', avgMonthlySearches: 5000 },
  { phrase: 'live tracker all network details', avgMonthlySearches: 5000 },
];

export const SIM_OWNER_SEO_KEYWORDS = CSV_SEO_KEYWORD_ENTRIES.map((entry) => entry.phrase);

export type SeoSurface = 'home' | 'blog' | 'features' | 'apps' | 'disclaimer' | 'search' | 'article';

const SEO_SURFACE_HINTS: Record<SeoSurface, string> = {
  home:
    'sim owner details mobile number details with owner name and address live tracker sim data check sim owner name by mobile number online owner details by mobile number sim card owner details online registered sim card sim details by number sim ownership check sim data',
  blog:
    'sim owner details online check sim owner details by number mobile number details with owner name sim tracking number sim tracker online check sim details by number sim card details sim name check registered sim card sim verification',
  features:
    'sim details check sim ownership check sim card information mobile number information live tracker sim data sim data tracker sim tracker online check sim owner details phone number details with name',
  apps:
    'mobile number owner details live tracker sim data sim tracker online check sim owner name by mobile number sim number check online mobile number details online sim check sim card details',
  disclaimer:
    'sim details online sim card details mobile number details sim owner details legal privacy acceptable use sim data',
  search:
    'sim number check check sim owner details mobile number details sim details by number phone number details with name sim card number details online check sim details by number mobile number data check',
  article:
    'sim owner details online check mobile number details with owner name and address live tracker sim data check sim owner name by mobile number online sim card owner details online registered sim card sim tracking number sim verification',
};

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'from',
  'that',
  'this',
  'into',
  'your',
  'about',
  'online',
  'guide',
  'complete',
  'pakistan',
]);

function normalizeText(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(input: string): string[] {
  return normalizeText(input)
    .split(' ')
    .map((token) => token.trim())
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function scoreKeyword(entry: CsvKeywordEntry, topicText: string, topicTokens: Set<string>): number {
  const keywordNormalized = normalizeText(entry.phrase);
  const keywordTokens = tokenize(entry.phrase);

  let score = Math.log10(entry.avgMonthlySearches + 1) * 2;

  if (topicText.includes(keywordNormalized)) {
    score += 16;
  }

  let overlap = 0;
  keywordTokens.forEach((token) => {
    if (topicTokens.has(token)) {
      overlap += 1;
    }
  });

  score += overlap * 5;
  if (overlap > 0 && overlap === keywordTokens.length && keywordTokens.length > 1) {
    score += 4;
  }

  return score;
}

function truncateMetaText(input: string, maxLength: number): string {
  const clean = String(input || '').replace(/\s+/g, ' ').trim();
  if (!clean) {
    return '';
  }

  if (clean.length <= maxLength) {
    return clean;
  }

  const trimmed = clean.slice(0, Math.max(24, maxLength - 3)).replace(/\s+\S*$/, '').trim();
  return `${trimmed}...`;
}

export function getRelevantCsvKeywords(topicText: string, count = 12): string[] {
  const targetCount = Math.max(0, count);
  if (targetCount === 0) {
    return [];
  }

  const normalizedTopic = normalizeText(topicText);
  const topicTokens = new Set(tokenize(topicText));

  const ranked = CSV_SEO_KEYWORD_ENTRIES
    .map((entry, index) => ({
      entry,
      index,
      score: scoreKeyword(entry, normalizedTopic, topicTokens),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      if (b.entry.avgMonthlySearches !== a.entry.avgMonthlySearches) {
        return b.entry.avgMonthlySearches - a.entry.avgMonthlySearches;
      }
      return a.index - b.index;
    });

  const selected: string[] = [];
  const seenPhrases = new Set<string>();
  const seenRoots = new Set<string>();

  for (const row of ranked) {
    if (selected.length >= targetCount) {
      break;
    }

    const phrase = row.entry.phrase;
    const root = tokenize(phrase).slice(0, 2).join(' ');
    if (seenPhrases.has(phrase) || (root && seenRoots.has(root))) {
      continue;
    }

    selected.push(phrase);
    seenPhrases.add(phrase);
    if (root) {
      seenRoots.add(root);
    }
  }

  if (selected.length < targetCount && CSV_SEO_KEYWORD_ENTRIES.length) {
    const hashStart = hashString(normalizedTopic || 'sim-owner-detail-keywords') % CSV_SEO_KEYWORD_ENTRIES.length;

    for (let i = 0; i < CSV_SEO_KEYWORD_ENTRIES.length && selected.length < targetCount; i += 1) {
      const phrase = CSV_SEO_KEYWORD_ENTRIES[(hashStart + i) % CSV_SEO_KEYWORD_ENTRIES.length].phrase;
      if (!seenPhrases.has(phrase)) {
        selected.push(phrase);
        seenPhrases.add(phrase);
      }
    }
  }

  return selected;
}

export function getPageKeywordSet(surface: SeoSurface, count = 24): string[] {
  return getRelevantCsvKeywords(SEO_SURFACE_HINTS[surface], count);
}

export function buildPageSeoTitle(
  baseTitle: string,
  surface: SeoSurface,
  keywordCount = 3,
  maxLength = 95
): string {
  void surface;
  void keywordCount;
  return truncateMetaText(baseTitle, maxLength) || 'SIM OWNER DETAIL';
}

interface BlogSeoOptions {
  slug?: string;
  excerpt?: string;
  category?: string;
  keywordCount?: number;
  maxLength?: number;
}

export function buildBlogSeoTitle(baseTitle: string, options: BlogSeoOptions = {}): string {
  const { maxLength = 95 } = options;
  return truncateMetaText(baseTitle, maxLength) || 'SIM Verification Guide | SIM OWNER DETAIL';
}

export function buildBlogSeoDescription(baseDescription: string, options: BlogSeoOptions = {}): string {
  void options;
  const cleanDescription = String(baseDescription || '').replace(/\s+/g, ' ').trim();

  if (!cleanDescription) {
    return 'Learn practical SIM owner details, mobile number information, and live tracker SIM data guides for Pakistan. Check registered SIM cards, sim ownership, and sim details by number.';
  }

  return truncateMetaText(cleanDescription, 160);
}

export const SEO_ALT_SUFFIX = 'SIM OWNER DETAIL';

export function withSeoAlt(baseAlt: string): string {
  const cleanBaseAlt = String(baseAlt || '').replace(/\s+/g, ' ').trim();

  if (!cleanBaseAlt) {
    return SEO_ALT_SUFFIX;
  }

  return cleanBaseAlt;
}

export function getKeywordSentence(start = 0, count = 12): string {
  return SIM_OWNER_SEO_KEYWORDS.slice(start, start + count).join(', ');
}

export function getKeywordParagraphs(chunkSize = 14): string[] {
  const paragraphs: string[] = [];

  for (let i = 0; i < SIM_OWNER_SEO_KEYWORDS.length; i += chunkSize) {
    paragraphs.push(SIM_OWNER_SEO_KEYWORDS.slice(i, i + chunkSize).join(', '));
  }

  return paragraphs;
}