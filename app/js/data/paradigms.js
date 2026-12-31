/* Scriptorium PWA — Comparative Paradigms & Transliteration Maps */

export const PARADIGM_SETS = [
  {
    id: 'lat-1',
    langLabel: { es: 'Latín · 1.ª declinación (f.)', en: 'Latin · 1st declension (f.)' },
    model: 'puella, -ae',
    fontClass: 'script-latin',
    source: 'Allen & Greenough §43',
    rows: [
      { k: 'NOM', sg: 'puella', pl: 'puellae', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'puellae', pl: 'puellārum', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'puellae', pl: 'puellīs', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'puellam', pl: 'puellās', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: 'puellā', pl: 'puellīs', fn: { es: 'lugar / medio', en: 'place / means' } },
      { k: 'VOC', sg: 'puella', pl: 'puellae', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'lat-2',
    langLabel: { es: 'Latín · 2.ª declinación (m.)', en: 'Latin · 2nd declension (m.)' },
    model: 'dominus, -ī',
    fontClass: 'script-latin',
    source: 'Allen & Greenough §45',
    rows: [
      { k: 'NOM', sg: 'dominus', pl: 'dominī', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'dominī', pl: 'dominōrum', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'dominō', pl: 'dominīs', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'dominum', pl: 'dominōs', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: 'dominō', pl: 'dominīs', fn: { es: 'lugar / medio', en: 'place / means' } },
      { k: 'VOC', sg: 'domine', pl: 'dominī', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'grc-2',
    langLabel: { es: 'Griego antiguo · 2.ª decl. (m.)', en: 'Ancient Greek · 2nd decl. (m.)' },
    model: 'ὁ λόγος, τοῦ λόγου',
    fontClass: 'script-greek',
    source: 'Smyth §231',
    rows: [
      { k: 'NOM', sg: 'ὁ λόγος', pl: 'οἱ λόγοι', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'τοῦ λόγου', pl: 'τῶν λόγων', fn: { es: 'posesión / ablat.', en: 'poss. / ablatival' } },
      { k: 'DAT', sg: 'τῷ λόγῳ', pl: 'τοῖς λόγοις', fn: { es: 'dest. / loc. / instr.', en: 'dat. / loc. / instr.' } },
      { k: 'ACC', sg: 'τὸν λόγον', pl: 'τοὺς λόγους', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: '— (en Gen.)', pl: '— (en Gen.)', fn: { es: 'absorbido por Gen.', en: 'merged into Gen.' } },
      { k: 'VOC', sg: 'λόγε', pl: 'λόγοι', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'grc-1',
    langLabel: { es: 'Griego antiguo · 1.ª decl. (f.)', en: 'Ancient Greek · 1st decl. (f.)' },
    model: 'ἡ χώρα, τῆς χώρας',
    fontClass: 'script-greek',
    source: 'Smyth §216',
    rows: [
      { k: 'NOM', sg: 'ἡ χώρα', pl: 'αἱ χῶραι', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'τῆς χώρας', pl: 'τῶν χωρῶν', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'τῇ χώρᾳ', pl: 'ταῖς χώραις', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'τὴν χώραν', pl: 'τὰς χώρας', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: '— (en Gen.)', pl: '— (en Gen.)', fn: { es: 'absorbido por Gen.', en: 'merged into Gen.' } },
      { k: 'VOC', sg: 'χώρα', pl: 'χῶραι', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'on-m',
    langLabel: { es: 'Nórdico antiguo · Fuerte (m.)', en: 'Old Norse · Strong noun (m.)' },
    model: 'armr (brazo)',
    fontClass: 'script-norse',
    source: 'Barnes, Old Norse Grammar',
    rows: [
      { k: 'NOM', sg: 'armr', pl: 'armar', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'arms', pl: 'arma', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'armi', pl: 'ǫrmum', fn: { es: 'destinatario / loc.', en: 'dat. / loc.' } },
      { k: 'ACC', sg: 'arm', pl: 'arma', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: '— (en Dat.)', pl: '— (en Dat.)', fn: { es: 'absorbido por Dat.', en: 'merged into Dat.' } },
      { k: 'VOC', sg: '— (en Nom.)', pl: '— (en Nom.)', fn: { es: 'coincide con Nom.', en: 'same as Nom.' } }
    ]
  },
  {
    id: 'on-f',
    langLabel: { es: 'Nórdico antiguo · Fuerte (f.)', en: 'Old Norse · Strong noun (f.)' },
    model: 'borg (fortaleza)',
    fontClass: 'script-norse',
    source: 'Barnes, Old Norse Grammar',
    rows: [
      { k: 'NOM', sg: 'borg', pl: 'borgir', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'borgar', pl: 'borga', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'borg', pl: 'borgum', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'borg', pl: 'borgir', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: '— (en Dat.)', pl: '— (en Dat.)', fn: { es: 'absorbido por Dat.', en: 'merged into Dat.' } },
      { k: 'VOC', sg: '— (en Nom.)', pl: '— (en Nom.)', fn: { es: 'coincide con Nom.', en: 'same as Nom.' } }
    ]
  },
  {
    id: 'lat-3',
    langLabel: { es: 'Latín · 3.ª declinación (m./f.)', en: 'Latin · 3rd declension (m./f.)' },
    model: 'rēx, rēgis (rey)',
    fontClass: 'script-latin',
    source: 'Allen & Greenough §56',
    rows: [
      { k: 'NOM', sg: 'rēx', pl: 'rēgēs', fn: { es: 'sujeto', en: 'subject' } },
      { k: 'GEN', sg: 'rēgis', pl: 'rēgum', fn: { es: 'posesión (-is)', en: 'possession (-is)' } },
      { k: 'DAT', sg: 'rēgī', pl: 'rēgibus', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'rēgem', pl: 'rēgēs', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: 'rēge', pl: 'rēgibus', fn: { es: 'lugar / medio', en: 'place / means' } },
      { k: 'VOC', sg: 'rēx', pl: 'rēgēs', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'lat-4-5',
    langLabel: { es: 'Latín · 4.ª y 5.ª declinación', en: 'Latin · 4th & 5th declensions' },
    model: 'manus, -ūs / diēs, diēī',
    fontClass: 'script-latin',
    source: 'Allen & Greenough §§89, 96',
    rows: [
      { k: 'NOM', sg: 'manus / diēs', pl: 'manūs / diēs', fn: { es: '4.ª (-us) / 5.ª (-ēs)', en: '4th (-us) / 5th (-ēs)' } },
      { k: 'GEN', sg: 'manūs / diēī', pl: 'manuum / diērum', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'manuī / diēī', pl: 'manibus / diēbus', fn: { es: 'destinatario', en: 'recipient' } },
      { k: 'ACC', sg: 'manum / diem', pl: 'manūs / diēs', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: 'manū / diē', pl: 'manibus / diēbus', fn: { es: 'medio / tiempo', en: 'means / time' } },
      { k: 'VOC', sg: 'manus / diēs', pl: 'manūs / diēs', fn: { es: 'llamada', en: 'address' } }
    ]
  },
  {
    id: 'lat-verb-past',
    langLabel: { es: 'Latín · Verbo portō (pres. / impf. / perf.)', en: 'Latin · Verb portō (pres. / impf. / perf.)' },
    model: 'portō, portāre, portāvī',
    fontClass: 'script-latin',
    source: 'Allen & Greenough §§169–171',
    rows: [
      { k: '1.ª sg.', sg: 'portō · portābam', pl: 'portāvī', fn: { es: 'pres./impf. · perf.', en: 'pres./impf. · perf.' } },
      { k: '2.ª sg.', sg: 'portās · portābās', pl: 'portāvistī', fn: { es: 'tú llevas / llevaste', en: 'you carry / carried' } },
      { k: '3.ª sg.', sg: 'portat · portābat', pl: 'portāvit', fn: { es: 'él lleva / llevó', en: 'he carries / carried' } },
      { k: '1.ª pl.', sg: 'portāmus · portābāmus', pl: 'portāvimus', fn: { es: 'nosotros', en: 'we' } },
      { k: '2.ª pl.', sg: 'portātis · portābātis', pl: 'portāvistis', fn: { es: 'vosotros', en: 'you (pl.)' } },
      { k: '3.ª pl.', sg: 'portant · portābant', pl: 'portāvērunt', fn: { es: 'ellos', en: 'they' } }
    ]
  },
  {
    id: 'on-n',
    langLabel: { es: 'Nórdico antiguo · Fuerte (n.)', en: 'Old Norse · Strong noun (n.)' },
    model: 'land (tierra · u-umlaut)',
    fontClass: 'script-norse',
    source: 'Barnes, Old Norse Grammar',
    rows: [
      { k: 'NOM', sg: 'land', pl: 'lǫnd', fn: { es: 'sujeto (*landu → lǫnd)', en: 'subject (*landu → lǫnd)' } },
      { k: 'GEN', sg: 'lands', pl: 'landa', fn: { es: 'posesión', en: 'possession' } },
      { k: 'DAT', sg: 'landi', pl: 'lǫndum', fn: { es: 'dest. (u-umlaut)', en: 'dat. (u-umlaut)' } },
      { k: 'ACC', sg: 'land', pl: 'lǫnd', fn: { es: 'obj. directo', en: 'direct object' } },
      { k: 'ABL', sg: '— (en Dat.)', pl: '— (en Dat.)', fn: { es: 'absorbido por Dat.', en: 'merged into Dat.' } },
      { k: 'VOC', sg: '— (en Nom.)', pl: '— (en Nom.)', fn: { es: 'coincide con Nom.', en: 'same as Nom.' } }
    ]
  }
];

export const COMPARATIVE_NOTES = {
  es: 'Los tres sistemas heredan casos del indoeuropeo antiguo: el latín retiene 6 (conserva ablativo y vocativo diferenciado en 2.ª decl.), el griego fusionó el ablativo en el genitivo (5 casos, añade artículo definido declinable) y el nórdico antiguo concentra 4 casos (observa u-umlaut en lǫnd / lǫndum y ǫrmum).',
  en: 'All three descend from the Proto-Indo-European case system: Latin retains 6 cases (ablative and distinct 2nd-decl. vocative), Greek merged ablative into genitive (5 cases plus inflected definite article), and Old Norse uses 4 cases (note u-umlaut in lǫnd / lǫndum and ǫrmum).'
};

/* Transliteration lookup maps */
export const EGYPTIAN_MAP = [
  ['A', '𓄿', 'ꜣ'], ['ꜣ', '𓄿', 'ꜣ'], ['j', '𓇋', 'j'], ['i', '𓇋', 'j'],
  ['a', '𓂝', 'ꜥ'], ['ꜥ', '𓂝', 'ꜥ'], ['w', '𓅱', 'w'], ['b', '𓃀', 'b'],
  ['p', '𓊪', 'p'], ['f', '𓆑', 'f'], ['m', '𓅓', 'm'], ['n', '𓈖', 'n'],
  ['r', '𓂋', 'r'], ['H', '𓎛', 'ḥ'], ['ḥ', '𓎛', 'ḥ'], ['h', '𓉔', 'h'],
  ['X', '𓄡', 'ẖ'], ['ẖ', '𓄡', 'ẖ'], ['x', '𓐍', 'ḫ'], ['ḫ', '𓐍', 'ḫ'],
  ['S', '𓈙', 'š'], ['š', '𓈙', 'š'], ['z', '𓊃', 'z'], ['s', '𓋴', 's'],
  ['q', '𓈎', 'q'], ['ḳ', '𓈎', 'q'], ['k', '𓎡', 'k'], ['g', '𓎼', 'g'],
  ['T', '𓍿', 'ṯ'], ['ṯ', '𓍿', 'ṯ'], ['t', '𓏏', 't'], ['D', '𓆓', 'ḏ'],
  ['ḏ', '𓆓', 'ḏ'], ['d', '𓂧', 'd']
];

export const RUNIC_DIGRAPHS = [
  ['th', 'ᚦ'], ['þ', 'ᚦ'], ['ng', 'ᛜ'], ['ŋ', 'ᛜ'],
  ['f', 'ᚠ'], ['u', 'ᚢ'], ['a', 'ᚨ'], ['r', 'ᚱ'], ['k', 'ᚲ'], ['c', 'ᚲ'],
  ['g', 'ᚷ'], ['w', 'ᚹ'], ['v', 'ᚹ'], ['h', 'ᚺ'], ['n', 'ᚾ'], ['i', 'ᛁ'],
  ['j', 'ᛃ'], ['y', 'ᛃ'], ['ï', 'ᛇ'], ['p', 'ᛈ'], ['z', 'ᛉ'], ['s', 'ᛊ'],
  ['t', 'ᛏ'], ['b', 'ᛒ'], ['e', 'ᛖ'], ['m', 'ᛗ'], ['l', 'ᛚ'], ['d', 'ᛞ'], ['o', 'ᛟ']
];

export const HEBREW_TRANSLIT_MAP = {
  a: { m: 'א', n: 1 }, "'": { m: 'א', n: 1 }, 'ʾ': { m: 'א', n: 1 },
  b: { m: 'ב', n: 2 }, v: { m: 'ב', n: 2 },
  g: { m: 'ג', n: 3 },
  d: { m: 'ד', n: 4 },
  h: { m: 'ה', n: 5 },
  w: { m: 'ו', n: 6 }, o: { m: 'ו', n: 6 }, u: { m: 'ו', n: 6 },
  z: { m: 'ז', n: 7 },
  H: { m: 'ח', n: 8 }, 'ḥ': { m: 'ח', n: 8 },
  T: { m: 'ט', n: 9 }, 'ṭ': { m: 'ט', n: 9 },
  y: { m: 'י', n: 10 }, i: { m: 'י', n: 10 },
  k: { m: 'כ', f: 'ך', n: 20 },
  l: { m: 'ל', n: 30 },
  m: { m: 'מ', f: 'ם', n: 40 },
  n: { m: 'נ', f: 'ן', n: 50 },
  s: { m: 'ס', n: 60 },
  'ʿ': { m: 'ע', n: 70 },
  p: { m: 'פ', f: 'ף', n: 80 }, f: { m: 'פ', f: 'ף', n: 80 },
  S: { m: 'צ', f: 'ץ', n: 90 }, 'ṣ': { m: 'צ', f: 'ץ', n: 90 },
  q: { m: 'ק', n: 100 },
  r: { m: 'ר', n: 200 },
  'š': { m: 'ש', n: 300 },
  t: { m: 'ת', n: 400 }
};

export const HEBREW_GEMATRIA = {
  'א': 1, 'ב': 2, 'ג': 3, 'ד': 4, 'ה': 5, 'ו': 6, 'ז': 7, 'ח': 8, 'ט': 9,
  'י': 10, 'כ': 20, 'ך': 20, 'ל': 30, 'מ': 40, 'ם': 40, 'נ': 50, 'ן': 50,
  'ס': 60, 'ע': 70, 'פ': 80, 'ף': 80, 'צ': 90, 'ץ': 90, 'ק': 100, 'ר': 200,
  'ש': 300, 'ת': 400
};

export const GREEK_DIGRAPHS = [
  ['th', 'θ'], ['ph', 'φ'], ['ch', 'χ'], ['kh', 'χ'], ['ps', 'ψ'],
  ['a_', 'ᾱ'], ['e_', 'η'], ['o_', 'ω'], ['i_', 'ῑ'], ['u_', 'ῡ'],
  ['a', 'α'], ['b', 'β'], ['g', 'γ'], ['d', 'δ'], ['e', 'ε'], ['z', 'ζ'],
  ['h', 'η'], ['i', 'ι'], ['k', 'κ'], ['l', 'λ'], ['m', 'μ'], ['n', 'ν'],
  ['x', 'ξ'], ['o', 'ο'], ['p', 'π'], ['r', 'ρ'], ['s', 'σ'], ['t', 'τ'],
  ['u', 'υ'], ['y', 'υ'], ['w', 'ω']
];

export const DEVA_CONS = [
  ['kh', 'ख'], ['gh', 'घ'], ['ch', 'छ'], ['jh', 'झ'], ['ṭh', 'ठ'], ['ḍh', 'ढ'],
  ['th', 'थ'], ['dh', 'ध'], ['ph', 'फ'], ['bh', 'भ'], ['sh', 'श'], ['ṣ', 'ष'], ['ś', 'श'],
  ['k', 'क'], ['g', 'ग'], ['ṅ', 'ङ'], ['c', 'च'], ['j', 'ज'], ['ñ', 'ञ'],
  ['ṭ', 'ट'], ['ḍ', 'ड'], ['ṇ', 'ण'], ['t', 'त'], ['d', 'द'], ['n', 'न'],
  ['p', 'प'], ['b', 'ब'], ['m', 'म'], ['y', 'य'], ['r', 'र'], ['l', 'ल'],
  ['v', 'व'], ['w', 'व'], ['s', 'स'], ['h', 'ह']
];

export const DEVA_VOWELS = {
  'aa': ['आ', 'ा'], 'ā': ['आ', 'ा'],
  'ii': ['ई', 'ी'], 'ī': ['ई', 'ी'],
  'uu': ['ऊ', 'ू'], 'ū': ['ऊ', 'ू'],
  'ai': ['ऐ', 'ै'], 'au': ['औ', 'ौ'],
  'a': ['अ', ''], 'i': ['इ', 'ि'], 'u': ['उ', 'ु'],
  'e': ['ए', 'े'], 'o': ['ओ', 'ो']
};
