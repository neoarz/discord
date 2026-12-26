import type { SelectOption } from '#components/select';

// Discord only folds these spellings. Other accents, including the one in Việt, stay significant.
const ACCENTS = {
  A: 'ÀÁÂÃÄÅẤẮẲẴẶẦẰȂĀĂĄǍǺA̋ȀA̧', a: 'àáâãäåấắẳẵặầằȃāăąǎǻa̋ȁa̧', AE: 'ÆǼ', ae: 'æǽ', B: 'B̌B̧', b: 'b̌b̧',
  C: 'ÇḈĆĈĊČC̆', c: 'çḉćĉċčc̆', D: 'ÐĎĐḐ', d: 'ðďđḑ', E: 'ÈÉÊËẾḖỀḔḜȆĒĔĖĘĚE̋ȄȨƐ̧', e: 'èéêëếḗềḕḝȇēĕėęěe̋ȅȩɛ̧',
  F: 'F̌', f: 'ƒf̌', G: 'ĜǴĞĠĢǦ', g: 'ĝǵğġģǧ', H: 'ĤĦḪȞḨ', h: 'ĥħḫȟḩ', I: 'ÌÍÎÏḮȊĨĪĬĮİǏI̋ȈI̧Ɨ̧',
  i: 'ìíîïḯȋĩīĭįıǐi̋ȉi̧ɨ̧', IJ: 'Ĳ', ij: 'ĳ', J: 'ĴJ̌', j: 'ĵǰ', K: 'ĶḰK̆Ǩ', k: 'ķḱk̆ǩ', L: 'ĹĻĽĿ',
  l: 'ĺļľŀŁł', M: 'ḾM̆M̌M̧', m: 'ḿm̆m̌m̧', N: 'ÑŃŅŇN̆Ǹ', n: 'ñńņňŉn̆ǹ', O: 'ÒÓÔÕÖØỐṌṒȎŌŎŐƠǑǾỒṐȌO̧',
  o: 'òóôõöøốṍṓȏōŏőơǒǿồṑȍo̧', OE: 'Œ', oe: 'œ', P: 'P̆ṔP̌', p: 'p̆ṕp̌', Q: 'Q̌Q̧', q: 'q̌q̧', R: 'ŔŖŘR̆ȒȐ',
  r: 'ŕŗřr̆ȓȑ', S: 'ŚŜŞȘŠṤṦ', s: 'śŝșşšſṥṧ', T: 'ŢȚŤŦT̆', t: 'ţțťŧt̆', TH: 'Þ', th: 'þ',
  U: 'ÙÚÛÜŨŪŬŮŰŲȖƯǓǕǗǙǛỨṸỪȔU̧', u: 'ùúûüũūŭůűųȗưǔǖǘǚǜứṹừȕu̧', V: 'V̆V̌', v: 'v̆v̌', W: 'ŴẂẀW̌', w: 'ŵẃẁw̌',
  X: 'X̆X́X̌X̧', x: 'x̆x́x̌x̧', Y: 'ÝŶŸY̆ỲY̌', y: 'ýÿŷy̆ỳy̌', Z: 'ŹŻŽZ̧', z: 'źżžz̧', Г: 'Ѓ', г: 'ѓ', К: 'Ќ',
  к: 'ќ',
};
const PLAIN_LETTERS = new Map<string, string>();
for (const [plain, letters] of Object.entries(ACCENTS)) {
  for (const letter of letters.match(/.\p{M}?/gu) ?? []) PLAIN_LETTERS.set(letter, plain);
}
const ACCENT_PATTERN = new RegExp([...PLAIN_LETTERS.keys()].join('|'), 'g');

function withoutAccents(text: string): string {
  return text.replace(ACCENT_PATTERN, (letter) => PLAIN_LETTERS.get(letter) ?? letter);
}

/** How well a label matches, as in Discord. 0 is no match. */
function rankLabel(label: string, query: string): number {
  const text = withoutAccents(label);
  const wanted = withoutAccents(query);
  if (wanted.length > text.length) return 0;
  if (text === wanted) return 7;
  const lower = text.toLowerCase();
  const search = wanted.toLowerCase();
  if (lower === search) return 6;
  if (lower.startsWith(search)) return 5;
  if (lower.includes(` ${search}`)) return 4;
  if (lower.includes(search)) return 3;
  if (search.length === 1) return 0;
  const initials = lower.split(/[ -]/).map((word) => word.slice(0, 1)).join('');
  return initials.includes(search) ? 2 : rankLetters(lower, search);
}

function rankLetters(text: string, search: string): number {
  let start = 0;
  let end = 0;
  for (let index = 0; index < search.length; index++) {
    end = text.indexOf(search.charAt(index), end) + 1;
    if (end === 0) return 0;
    if (index === 0) start = end;
  }
  return 1 + 1 / (end - start);
}

export function rankOptions(options: readonly SelectOption[], query: string): readonly SelectOption[] {
  const groups = [...new Set(options.map(({ group }) => group))];
  return options
    .map((option) => ({ option, group: groups.indexOf(option.group), rank: rankLabel(option.label, query) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => a.group - b.group || b.rank - a.rank || a.option.label.localeCompare(b.option.label))
    .map(({ option }) => option);
}
