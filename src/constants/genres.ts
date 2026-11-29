export interface GenreOption {
  id: string;
  name: string;
  emoji: string;
  label: string;
  description: string;
  gradient: string;
}

export const PREDEFINED_GENRES: GenreOption[] = [
  {
    id: 'roman-beletrie',
    name: 'Romány & Beletrie',
    emoji: '📖',
    label: '📖 Romány & Beletrie',
    description: 'Beletrie, romány, společenská a klasická literatura',
    gradient: 'from-rose-500 to-pink-700'
  },
  {
    id: 'scifi-fantasy',
    name: 'Sci-fi & Fantasy',
    emoji: '🚀',
    label: '🚀 Sci-fi & Fantasy',
    description: 'Vědecká fantastika, sci-fi, fantasy a dystopie',
    gradient: 'from-purple-600 to-indigo-800'
  },
  {
    id: 'detektivky-thrillery',
    name: 'Detektivky & Thrillery',
    emoji: '🔍',
    label: '🔍 Detektivky & Thrillery',
    description: 'Detektivní příběhy, krimi, thrillery a napětí',
    gradient: 'from-slate-700 to-zinc-900'
  },
  {
    id: 'edukacni-ucebni',
    name: 'Edukační & Učební literatura',
    emoji: '🎓',
    label: '🎓 Edukační & Učební literatura',
    description: 'Učebnice, skripta, výukové a vzdelávací příručky',
    gradient: 'from-blue-600 to-cyan-700'
  },
  {
    id: 'naucna-odborna',
    name: 'Naučná & Odborná literatura',
    emoji: '💡',
    label: '💡 Naučná & Odborná literatura',
    description: 'Populárně-naučné knihy, věda, technologie, IT, filozofie',
    gradient: 'from-amber-500 to-orange-700'
  },
  {
    id: 'historie-biografie',
    name: 'Historie & Biografie',
    emoji: '📜',
    label: '📜 Historie & Biografie',
    description: 'Dějiny, životopisy, paměti a historické události',
    gradient: 'from-amber-700 to-stone-900'
  },
  {
    id: 'pro-deti-mladez',
    name: 'Pro děti & Mládež',
    emoji: '🧸',
    label: '🧸 Pro děti & Mládež',
    description: 'Pohádky, knížky pro nejmenší, mládež a Young Adult',
    gradient: 'from-emerald-500 to-teal-700'
  },
  {
    id: 'osobni-rozvoj',
    name: 'Osobní rozvoj & Životní styl',
    emoji: '🧘',
    label: '🧘 Osobní rozvoj & Životní styl',
    description: 'Motivace, zdraví, psychologie, rodina a vaření',
    gradient: 'from-[#800020] to-rose-900'
  },
  {
    id: 'umeni-kultura',
    name: 'Umění & Kultura',
    emoji: '🎨',
    label: '🎨 Umění & Kultura',
    description: 'Výtvarné umění, hudba, divadlo, film, architektura',
    gradient: 'from-fuchsia-600 to-pink-800'
  },
  {
    id: 'ostatni',
    name: 'Ostatní / Nezařazeno',
    emoji: '❓',
    label: '❓ Ostatní / Nezařazeno',
    description: 'Knihy nezařazené do žádné z výše uvedených kategorií',
    gradient: 'from-gray-600 to-gray-800'
  }
];

export const DEFAULT_GENRE = '❓ Ostatní / Nezařazeno';

// Match complete words or Czech word stems so e.g. "martial" does not match "art".
const genreRules: ReadonlyArray<readonly [string, RegExp]> = [
  ['scifi-fantasy', /\b(science fiction|sci fi|scifi|fantasy|fantastik\w*|fantastick\w*|vedeckofantastick\w*|dystopi\w*)\b/],
  ['detektivky-thrillery', /\b(thrillers?|myster(y|ies)|detectives?|crime (fiction|novels?)|suspense|detektiv\w*|krimi\w*)\b/],
  ['pro-deti-mladez', /\b(juvenile|children s (books|fiction|literature|stories)|fairy tales?|young adult|pohadk\w*|pro deti|pro mladez|detsk\w* (literatur\w*|kniz\w*))\b/],
  ['edukacni-ucebni', /\b(education|study (guides?|aids)|textbooks?|teaching|ucebnic\w*|edukacn\w*|skript[ay]|vyukov\w*|pracovni sesit\w*)\b/],
  ['historie-biografie', /\b(history|biograph\w*|autobiograph\w*|memoirs?|dejiny|historie|biografi\w*|zivotopis\w*|pameti)\b/],
  ['osobni-rozvoj', /\b(self help|psychology|health|cooking|cookbooks?|body mind|osobni rozvoj|psychologi\w*|dusevni zdravi|zdravi|kuchar\w*|rodicovstv\w*|motivacn\w*)\b/],
  ['umeni-kultura', /\b(arts?|music|performing arts|architecture|design|umeleck\w*|umeni|hudb\w*|divadl\w*|film\w*|architektur\w*|kultur\w*|basn\w*|poezi\w*|poetry)\b/],
  ['naucna-odborna', /\b(nonfiction|non fiction|science(?! fiction)|technology|computers?|business|economics|philosophy|nature|naucn\w*|odborn\w*|ved[ay]|vedeck\w*|technik\w*|ekonomi\w*|filozofi\w*|prirod\w*|informatik\w*)\b/]
];
const fictionRule = /\b(fiction|novels?|roman[yue]?|beletri\w*|povidk\w*|dobrodruzn\w* pribeh\w*)\b/;
const specificFictionGenres = new Set(['scifi-fantasy', 'detektivky-thrillery', 'pro-deti-mladez']);

function normalizeCategory(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

export function hasAssignedGenres(categories?: string[]): boolean {
  const unassigned = normalizeCategory(DEFAULT_GENRE);
  return categories?.some(category => {
    const normalized = normalizeCategory(category);
    return normalized !== '' && normalized !== unassigned;
  }) ?? false;
}

/** Maps source metadata to the Czech labels used by the catalogue. */
export function mapCategoriesToPredefinedGenres(rawCategories: string[]): string[] {
  const genreIds = new Set<string>();
  let genericFiction = false;

  for (const rawCategory of rawCategories) {
    const category = normalizeCategory(rawCategory);
    const existing = PREDEFINED_GENRES.find(genre => normalizeCategory(genre.name) === category);
    if (existing) {
      if (existing.label !== DEFAULT_GENRE) genreIds.add(existing.id);
      continue;
    }

    const isFiction = fictionRule.test(category) && !/\bnon fiction\b/.test(category);
    for (const [id, pattern] of genreRules) {
      if ((!isFiction || specificFictionGenres.has(id)) && pattern.test(category)) genreIds.add(id);
    }
    genericFiction ||= isFiction;
  }

  if (genericFiction && ![...genreIds].some(id => specificFictionGenres.has(id))) {
    genreIds.add('roman-beletrie');
  }

  return genreIds.size > 0
    ? PREDEFINED_GENRES.filter(genre => genreIds.has(genre.id)).map(genre => genre.label)
    : [DEFAULT_GENRE];
}

/**
 * Helper to get the GenreOption object from a genre string (label or name).
 */
export function getGenreInfo(genreLabel: string): GenreOption {
  const clean = genreLabel.trim();
  const match = PREDEFINED_GENRES.find(
    g => g.label === clean || g.name === clean || clean.includes(g.name)
  );
  return match || PREDEFINED_GENRES[PREDEFINED_GENRES.length - 1]; // fallback to Ostatní
}
