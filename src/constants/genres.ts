export interface GenreOption {
  id: string;
  name: string;
  emoji: string;
  label: string;
  description: string;
  gradient: string;
}

/**
 * Predefined genre categories based on databazeknih.cz taxonomy,
 * organized into modern, playful categories with emojis and gradients.
 */
export const PREDEFINED_GENRES: GenreOption[] = [
  {
    id: 'roman-beletrie',
    name: 'Romány & Beletrie',
    emoji: '📖',
    label: '📖 Romány & Beletrie',
    description: 'Romány, novely, povídky, světová a česká beletrie',
    gradient: 'from-rose-500 to-pink-700'
  },
  {
    id: 'scifi-fantasy',
    name: 'Sci-fi & Fantasy',
    emoji: '🚀',
    label: '🚀 Sci-fi & Fantasy',
    description: 'Vědecká fantastika, sci-fi, fantasy, kyberpunk a dystopie',
    gradient: 'from-purple-600 to-indigo-800'
  },
  {
    id: 'detektivky-thrillery',
    name: 'Detektivky & Thrillery',
    emoji: '🔍',
    label: '🔍 Detektivky & Thrillery',
    description: 'Detektivky, krimi romány, thrillery, napětí a záhady',
    gradient: 'from-slate-700 to-zinc-900'
  },
  {
    id: 'horory-napeti',
    name: 'Horory & Temné příběhy',
    emoji: '👻',
    label: '👻 Horory & Temné příběhy',
    description: 'Horory, strašidelné a mysteriózní příběhy',
    gradient: 'from-stone-800 to-neutral-950'
  },
  {
    id: 'pro-zeny-divky',
    name: 'Pro ženy & Romantika',
    emoji: '💖',
    label: '💖 Pro ženy & Romantika',
    description: 'Romantika, milostné a dívčí romány, erotika, harlekýnky',
    gradient: 'from-pink-500 to-rose-600'
  },
  {
    id: 'pro-deti-mladez',
    name: 'Pro děti & Mládež',
    emoji: '🧸',
    label: '🧸 Pro děti & Mládež',
    description: 'Pohádky, knížky pro nejmenší, mládež, Young Adult a komiksy pro děti',
    gradient: 'from-emerald-500 to-teal-700'
  },
  {
    id: 'komiksy-manga',
    name: 'Komiksy & Manga',
    emoji: '💥',
    label: '💥 Komiksy & Manga',
    description: 'Komiksy, grafické romány, manga a ilustrované příběhy',
    gradient: 'from-amber-500 to-red-600'
  },
  {
    id: 'historie-biografie',
    name: 'Historie & Biografie',
    emoji: '📜',
    label: '📜 Historie & Biografie',
    description: 'Historické romány, dějiny, memoáry, biografie a válečná literatura',
    gradient: 'from-amber-700 to-stone-900'
  },
  {
    id: 'naucna-odborna',
    name: 'Naučná & Odborná literatura',
    emoji: '💡',
    label: '💡 Naučná & Odborná literatura',
    description: 'Literatura faktu, věda, technika, IT, ekonomie, politika a právo',
    gradient: 'from-amber-600 to-orange-700'
  },
  {
    id: 'edukacni-ucebni',
    name: 'Edukační & Učební literatura',
    emoji: '🎓',
    label: '🎓 Edukační & Učební literatura',
    description: 'Učebnice, slovníky, jazyky, lingvistika a školní literatura',
    gradient: 'from-blue-600 to-cyan-700'
  },
  {
    id: 'osobni-rozvoj',
    name: 'Osobní rozvoj & Životní styl',
    emoji: '🧘',
    label: '🧘 Osobní rozvoj & Životní styl',
    description: 'Motivace, seberozvoj, psychologie, zdraví, rodina a partnerské vztahy',
    gradient: 'from-[#800020] to-rose-900'
  },
  {
    id: 'kucharky-gastronomie',
    name: 'Kuchařky & Gastronomie',
    emoji: '🍳',
    label: '🍳 Kuchařky & Gastronomie',
    description: 'Kuchařky, recepty, zdravá výživa a nápoje',
    gradient: 'from-orange-500 to-amber-700'
  },
  {
    id: 'cestopisy-geografie',
    name: 'Cestopisy & Průvodce',
    emoji: '🧭',
    label: '🧭 Cestopisy & Průvodce',
    description: 'Cestopisy, místopisy, turistické průvodce, mapy a atlasy',
    gradient: 'from-teal-600 to-emerald-800'
  },
  {
    id: 'umeni-kultura',
    name: 'Umění & Kultura',
    emoji: '🎨',
    label: '🎨 Umění & Kultura',
    description: 'Výtvarné umění, hudba, divadlo, film, architektura a design',
    gradient: 'from-fuchsia-600 to-pink-800'
  },
  {
    id: 'poezie-divadlo',
    name: 'Poezie & Divadelní hry',
    emoji: '🎭',
    label: '🎭 Poezie & Divadelní hry',
    description: 'Básnické sbírky, poezie, divadelní a rozhlasové hry',
    gradient: 'from-violet-600 to-purple-800'
  },
  {
    id: 'filozofie-duchovno',
    name: 'Filozofie & Duchovno',
    emoji: '✨',
    label: '✨ Filozofie & Duchovno',
    description: 'Filozofie, náboženství, duchovní literatura, mytologie a esoterika',
    gradient: 'from-indigo-600 to-sky-800'
  },
  {
    id: 'priroda-zvirata',
    name: 'Příroda & Zvířata',
    emoji: '🌿',
    label: '🌿 Příroda & Zvířata',
    description: 'Ekologie, zvířata, zoologie, botanika, zahrada a chovatelství',
    gradient: 'from-green-600 to-emerald-900'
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

/**
 * Direct mapping dictionary from official Databazeknih.cz genres/tags to predefined genres.
 * Sourced from https://www.databazeknih.cz/zanry-a-kategorie-knih
 */
export const DATABAZE_KNIH_GENRE_MAP: Record<string, string> = {
  // Beletrie & próza
  'romány': '📖 Romány & Beletrie',
  'roman': '📖 Romány & Beletrie',
  'novely': '📖 Romány & Beletrie',
  'novela': '📖 Romány & Beletrie',
  'povídky': '📖 Romány & Beletrie',
  'povidky': '📖 Romány & Beletrie',
  'literatura česká': '📖 Romány & Beletrie',
  'literatura slovenská': '📖 Romány & Beletrie',
  'literatura světová': '📖 Romány & Beletrie',
  'příběhy': '📖 Romány & Beletrie',
  'humor': '📖 Romány & Beletrie',
  'fejetony, eseje': '📖 Romány & Beletrie',
  'citáty a přísloví': '📖 Romány & Beletrie',
  'dobrodružné': '📖 Romány & Beletrie',

  // Sci-fi & Fantasy
  'sci-fi': '🚀 Sci-fi & Fantasy',
  'fantasy': '🚀 Sci-fi & Fantasy',
  'gamebooky': '🚀 Sci-fi & Fantasy',
  'dystopie': '🚀 Sci-fi & Fantasy',
  'antiutopie, dystopie, kakotopie': '🚀 Sci-fi & Fantasy',

  // Detektivky, Krimi, Thrillery
  'detektivky, krimi': '🔍 Detektivky & Thrillery',
  'detektivky': '🔍 Detektivky & Thrillery',
  'krimi': '🔍 Detektivky & Thrillery',
  'thrillery': '🔍 Detektivky & Thrillery',
  'detektivní a krimi romány': '🔍 Detektivky & Thrillery',
  'záhady': '🔍 Detektivky & Thrillery',

  // Horory
  'horory': '👻 Horory & Temné příběhy',
  'horor': '👻 Horory & Temné příběhy',

  // Pro ženy & romantika
  'pro ženy': '💖 Pro ženy & Romantika',
  'dívčí romány': '💖 Pro ženy & Romantika',
  'erotika': '💖 Pro ženy & Romantika',
  'romantika': '💖 Pro ženy & Romantika',
  'romány pro ženy': '💖 Pro ženy & Romantika',
  'harlekýnky': '💖 Pro ženy & Romantika',
  'láska': '💖 Pro ženy & Romantika',

  // Pro děti & mládež
  'pro děti a mládež': '🧸 Pro děti & Mládež',
  'pro děti': '🧸 Pro děti & Mládež',
  'pro nejmenší': '🧸 Pro děti & Mládež',
  'pohádky a bajky': '🧸 Pro děti & Mládež',
  'pohádky': '🧸 Pro děti & Mládež',
  'pověsti': '🧸 Pro děti & Mládež',
  'šikovné děti - tvoření, hry, styl': '🧸 Pro děti & Mládež',
  'pro dospívající mládež (young adult)': '🧸 Pro děti & Mládež',
  'young adult': '🧸 Pro děti & Mládež',
  'omalovánky': '🧸 Pro děti & Mládež',

  // Komiksy & manga
  'komiksy': '💥 Komiksy & Manga',
  'komiks': '💥 Komiksy & Manga',
  'komiks, komiksy': '💥 Komiksy & Manga',
  'manga': '💥 Komiksy & Manga',

  // Historie, biografie, válka
  'historické romány': '📜 Historie & Biografie',
  'historie': '📜 Historie & Biografie',
  'biografie a memoáry': '📜 Historie & Biografie',
  'životopis': '📜 Historie & Biografie',
  'válečné': '📜 Historie & Biografie',
  'vojenství': '📜 Historie & Biografie',

  // Naučná a odborná literatura
  'literatura naučná': '💡 Naučná & Odborná literatura',
  'literatura faktu': '💡 Naučná & Odborná literatura',
  'věda': '💡 Naučná & Odborná literatura',
  'přírodní vědy': '💡 Naučná & Odborná literatura',
  'vesmír': '💡 Naučná & Odborná literatura',
  'matematika a logika': '💡 Naučná & Odborná literatura',
  'technika a elektro': '💡 Naučná & Odborná literatura',
  'pc literatura': '💡 Naučná & Odborná literatura',
  'ekonomie a obchod': '💡 Naučná & Odborná literatura',
  'průmysl': '💡 Naučná & Odborná literatura',
  'doprava': '💡 Naučná & Odborná literatura',
  'právo': '💡 Naučná & Odborná literatura',
  'sociologie': '💡 Naučná & Odborná literatura',
  'společnost': '💡 Naučná & Odborná literatura',
  'politologie, mezinárodní vztahy': '💡 Naučná & Odborná literatura',
  'žurnalistika, publicistika': '💡 Naučná & Odborná literatura',
  'encyklopedie': '💡 Naučná & Odborná literatura',

  // Učebnice & vzdělávání
  'učebnice a slovníky': '🎓 Edukační & Učební literatura',
  'učebnice': '🎓 Edukační & Učební literatura',
  'slovníky': '🎓 Edukační & Učební literatura',
  'vzdělávání, školství': '🎓 Edukační & Učební literatura',
  'jazyky, lingvistika': '🎓 Edukační & Učební literatura',

  // Osobní rozvoj, zdraví, rodina
  'osobní rozvoj a styl': '🧘 Osobní rozvoj & Životní styl',
  'osobní rozvoj': '🧘 Osobní rozvoj & Životní styl',
  'psychologie a pedagogika': '🧘 Osobní rozvoj & Životní styl',
  'psychologie': '🧘 Osobní rozvoj & Životní styl',
  'zdraví': '🧘 Osobní rozvoj & Životní styl',
  'zdravotnictví': '🧘 Osobní rozvoj & Životní styl',
  'rodina': '🧘 Osobní rozvoj & Životní styl',
  'dům a byt': '🧘 Osobní rozvoj & Životní styl',
  'hobby': '🧘 Osobní rozvoj & Životní styl',
  'sport': '🧘 Osobní rozvoj & Životní styl',

  // Kuchařky
  'kuchařky': '🍳 Kuchařky & Gastronomie',
  'kuchařka': '🍳 Kuchařky & Gastronomie',

  // Cestopisy & místopisy
  'cestopisy a místopisy': '🧭 Cestopisy & Průvodce',
  'cestopisy': '🧭 Cestopisy & Průvodce',
  'turistické průvodce': '🧭 Cestopisy & Průvodce',
  'mapy a atlasy': '🧭 Cestopisy & Průvodce',
  'pragensia': '🧭 Cestopisy & Průvodce',

  // Umění a kultura
  'umění': '🎨 Umění & Kultura',
  'architektura': '🎨 Umění & Kultura',
  'hudba a zpěv': '🎨 Umění & Kultura',
  'obrazové publikace': '🎨 Umění & Kultura',
  'o literatuře': '🎨 Umění & Kultura',

  // Poezie & divadlo
  'poezie': '🎭 Poezie & Divadelní hry',
  'divadelní hry': '🎭 Poezie & Divadelní hry',

  // Filozofie & duchovno
  'filozofie': '✨ Filozofie & Duchovno',
  'náboženství': '✨ Filozofie & Duchovno',
  'duchovní literatura': '✨ Filozofie & Duchovno',
  'mytologie': '✨ Filozofie & Duchovno',
  'esoterika, astrologie, okultismus': '✨ Filozofie & Duchovno',
  'new age': '✨ Filozofie & Duchovno',

  // Příroda & zvířata
  'příroda, zvířata': '🌿 Příroda & Zvířata',
  'ekologie, životní prostředí': '🌿 Příroda & Zvířata',
  'zahrada': '🌿 Příroda & Zvířata',
  'zemědělství': '🌿 Příroda & Zvířata'
};

/**
 * Keyword rules for intelligently inferring genre from book title, author, or description
 * when API categories are empty or generic.
 */
const INFERENCE_RULES: Array<{ keywords: string[]; genreLabel: string }> = [
  // Sci-fi & Fantasy
  {
    keywords: [
      'sci-fi', 'fantasy', 'vědeckofantastický', 'vesmír', 'robot', 'galaxi',
      'drak', 'kouzl', 'čaroděj', 'magie', 'elf', 'trpaslík', 'dystop', 'zaklínač',
      'hvězdn', 'mimozemšťan', 'kyber', 'apokalyps', 'steampunk'
    ],
    genreLabel: '🚀 Sci-fi & Fantasy'
  },
  // Detektivky & Krimi
  {
    keywords: [
      'detektiv', 'krimi', 'vražda', 'vyšetřovatel', 'inspektor', 'pachatel',
      'thriller', 'záhada', 'zločin', 'špion', 'napětí', 'komisař', 'sherlock',
      'agatha christie', 'mord', 'policie', 'podezřel'
    ],
    genreLabel: '🔍 Detektivky & Thrillery'
  },
  // Horory
  {
    keywords: [
      'horor', 'strašidel', 'děsiv', 'upír', 'vlkodlak', 'přízrak', 'duchov',
      'monstrum', 'hřbitov', 'zombie', 'temnota', 'hrůz', 'stephen king'
    ],
    genreLabel: '👻 Horory & Temné příběhy'
  },
  // Pro děti & Mládež
  {
    keywords: [
      'pohádk', 'pro děti', 'pro nejmenší', 'ilustrované pro děti', 'večerníček',
      'broučci', 'krteček', 'rychlé šípy', 'pohádka', 'bajky', 'dětský', 'školák',
      'děti od', 'pro předškoláky', 'young adult', 'mládež'
    ],
    genreLabel: '🧸 Pro děti & Mládež'
  },
  // Komiksy
  {
    keywords: ['komiks', 'comic', 'manga', 'grafický román', 'bubliny', 'marvel', 'dc comics'],
    genreLabel: '💥 Komiksy & Manga'
  },
  // Kuchařky
  {
    keywords: [
      'kuchařk', 'recept', 'vaření', 'pečení', 'gastronom', 'babiččiny recepty',
      'polévk', 'koláč', 'chléb', 'kuchyně', 'jídlo', 'dezert', 'cukroví'
    ],
    genreLabel: '🍳 Kuchařky & Gastronomie'
  },
  // Cestopisy
  {
    keywords: [
      'cestopis', 'průvodce', 'putování', 'napříč', 'expedice', 'stopem',
      'turistický', 'památky', 'kolem světa', 'mapa', 'atlas'
    ],
    genreLabel: '🧭 Cestopisy & Průvodce'
  },
  // Poezie & Divadlo
  {
    keywords: [
      'básn', 'poezie', 'sbírka básní', 'verše', 'divadelní hra', 'tragédie',
      'komedie o', 'činohra', 'lyrika', 'sonet'
    ],
    genreLabel: '🎭 Poezie & Divadelní hry'
  },
  // Historie & Biografie
  {
    keywords: [
      'historie', 'dějiny', 'středověk', 'druhá světová', 'válka', 'válce',
      'starověk', 'biografie', 'životopis', 'paměti', 'vzpomínky', 'memoáry',
      'panovník', 'císař', 'král', 'kronika', 'archeolog'
    ],
    genreLabel: '📜 Historie & Biografie'
  },
  // Osobní rozvoj & Životní styl
  {
    keywords: [
      'osobní rozvoj', 'seberozvoj', 'psycholog', 'motivace', 'úspěch', 'štěstí',
      'jak myslet', 'návyky', 'mindfulness', 'meditace', 'zvládání', 'trauma',
      'emoce', 'výchova', 'rodičovství', 'partnerství', 'sebedůvěra'
    ],
    genreLabel: '🧘 Osobní rozvoj & Životní styl'
  },
  // Filozofie & Duchovno
  {
    keywords: [
      'filozof', 'náboženství', 'bible', 'buddhism', 'křesťan', 'mytologie',
      'bůh', 'duchov', 'spiritualita', 'teologie', 'evangelium', 'meditace'
    ],
    genreLabel: '✨ Filozofie & Duchovno'
  },
  // Příroda & Zvířata
  {
    keywords: [
      'příroda', 'zvířat', 'pes', 'kočka', 'ptáci', 'fauna', 'flóra',
      'ekologie', 'les', 'stromy', 'zahrada', 'chov', 'botanika', 'zoologie'
    ],
    genreLabel: '🌿 Příroda & Zvířata'
  },
  // Edukační & Učební literatura
  {
    keywords: [
      'učebnice', 'cvičebnice', 'slovník', 'gramatika', 'pro základní školy',
      'pro střední školy', 'skripta', 'příprava k maturitě', 'přijímačk'
    ],
    genreLabel: '🎓 Edukační & Učební literatura'
  },
  // Romány & Beletrie
  {
    keywords: ['román', 'novela', 'povídky', 'příběh', 'beletrie', 'balada', 'kronika rodu'],
    genreLabel: '📖 Romány & Beletrie'
  }
];

// Match complete words or Czech word stems so e.g. "martial" does not match "art".
const genreRules: ReadonlyArray<readonly [string, RegExp]> = [
  ['horory-napeti', /\b(horrors?|horor\w*|strasidelne pribehy)\b/],
  ['pro-zeny-divky', /\b(romance|romantik\w*|milostne roman\w*|divci roman\w*)\b/],
  ['komiksy-manga', /\b(comics?|manga|graphic novels?|komiks\w*)\b/],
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
const specificFictionGenres = new Set(['scifi-fantasy', 'detektivky-thrillery', 'pro-deti-mladez', 'horory-napeti', 'pro-zeny-divky', 'komiksy-manga']);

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
    const raw = rawCategory.replace(/^Category:\s*/i, '').trim();
    const category = normalizeCategory(raw);
    const existing = PREDEFINED_GENRES.find(genre => normalizeCategory(genre.name) === category);
    if (existing) {
      if (existing.label !== DEFAULT_GENRE) genreIds.add(existing.id);
      continue;
    }

    const directLabel = Object.hasOwn(DATABAZE_KNIH_GENRE_MAP, raw.toLowerCase())
      ? DATABAZE_KNIH_GENRE_MAP[raw.toLowerCase()]
      : undefined;
    const directGenre = PREDEFINED_GENRES.find(genre => genre.label === directLabel);
    if (directGenre) {
      if (directGenre.id === 'roman-beletrie') genericFiction = true;
      else if (directGenre.label !== DEFAULT_GENRE) genreIds.add(directGenre.id);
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
 * Infers genre based on book title, author, and description keywords.
 * Especially useful when online catalogs return no category/subject metadata.
 */
export function inferGenresFromText(book: { title?: string; authors?: string[]; description?: string }): string[] {
  const combined = [
    book.title || '',
    (book.authors || []).join(' '),
    book.description || ''
  ].join(' ').toLowerCase();

  const matched = new Set<string>();

  for (const rule of INFERENCE_RULES) {
    for (const kw of rule.keywords) {
      if (combined.includes(kw.toLowerCase())) {
        matched.add(rule.genreLabel);
        break; // Match rule once
      }
    }
  }

  if (matched.size > 0) {
    return Array.from(matched);
  }

  return [DEFAULT_GENRE];
}

/**
 * Helper to get the GenreOption object from a genre string (label or name).
 */
export function getGenreInfo(genreLabel: string): GenreOption {
  const clean = (genreLabel || '').trim();
  const match = PREDEFINED_GENRES.find(
    g => g.label === clean || g.name === clean || clean.includes(g.name)
  );
  return match || PREDEFINED_GENRES[PREDEFINED_GENRES.length - 1]; // fallback to Ostatní
}
