/* Scriptorium PWA — Calligraphy Specimens (Expanding root caligrafia.html) */

export const CALLIGRAPHY_SPECIMENS = [
  {
    id: 'cal-shodo',
    scriptLabel: 'JP · Shodō',
    glyph: '書道',
    fontClass: 'script-ja',
    lang: 'ja',
    dir: 'ltr',
    vertical: true,
    fontScale: 0.34,
    reading: 'Shodō',
    meaning: { es: 'Caligrafía japonesa («camino de la escritura»)', en: 'Japanese calligraphy ("the way of writing")' },
    note: {
      es: 'En vertical se lee la columna de arriba abajo. Los dos kanji nombran la práctica clásica del trazo con pincel.',
      en: 'Read vertically from top to bottom. These two kanji name the classical brush practice.'
    },
    ref: { label: 'UNESCO · Shodo', url: 'https://ich.unesco.org/en/RL/shodo-calligraphy-in-japan-02263' }
  },
  {
    id: 'cal-sho-single',
    scriptLabel: 'JP · Kanji',
    glyph: '書',
    fontClass: 'script-ja',
    lang: 'ja',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.62,
    reading: 'sho / kaku',
    meaning: { es: 'Escritura, libro, caligrafía', en: 'Writing, book, calligraphy' },
    note: {
      es: 'Observa el equilibrio del eje vertical central y la tensión entre trazos horizontales paralelos.',
      en: 'Notice the balance along the central vertical axis and spacing of horizontal strokes.'
    },
    strokeOrderNote: { es: 'Guía pedagógica simplificada: alterna trazos horizontales (izquierda→derecha) antes del eje vertical central.', en: 'Simplified study guide: horizontal strokes (left→right) before the central vertical axis.' },
    strokesGuide: [
      { d: 'M 28 24 L 72 24', start: [28, 24], label: { es: 'Horizontal superior', en: 'Top horizontal' } },
      { d: 'M 22 36 L 78 36', start: [22, 36], label: { es: 'Horizontal medio', en: 'Middle horizontal' } },
      { d: 'M 28 48 L 72 48', start: [28, 48], label: { es: 'Horizontal inferior del bloque', en: 'Lower top block' } },
      { d: 'M 50 14 L 50 62', start: [50, 14], label: { es: 'Eje vertical central', en: 'Central vertical stem' } },
      { d: 'M 32 64 L 32 86 L 68 86 L 68 64 Z', start: [32, 64], label: { es: 'Marco inferior (日)', en: 'Bottom enclosure (日)' } }
    ],
    ref: { label: 'UNESCO · Shodo', url: 'https://ich.unesco.org/en/RL/shodo-calligraphy-in-japan-02263' }
  },
  {
    id: 'cal-shufa-simp',
    scriptLabel: 'CN · Simpl.',
    glyph: '书法',
    fontClass: 'script-cn',
    lang: 'zh-Hans',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.42,
    reading: 'Shūfǎ',
    meaning: { es: 'Caligrafía china (forma simplificada)', en: 'Chinese calligraphy (simplified)' },
    note: {
      es: 'Compara el primer carácter (书) con la forma tradicional (書): una simplificación cursiva estandarizada en el siglo XX.',
      en: 'Compare the first character (书) with its traditional form (書): a standardized cursive simplification.'
    },
    ref: { label: 'UNESCO · Chinese calligraphy', url: 'https://ich.unesco.org/en/RL/chinese-calligraphy-00216' }
  },
  {
    id: 'cal-shufa-trad',
    scriptLabel: 'CN · Trad.',
    glyph: '書法',
    fontClass: 'script-tw',
    lang: 'zh-Hant',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.42,
    reading: 'Shūfǎ',
    meaning: { es: 'Caligrafía china (forma tradicional)', en: 'Chinese calligraphy (traditional)' },
    note: {
      es: 'Preserva la estructura histórica de los trazos, útil para leer estelas y manuscritos clásicos.',
      en: 'Retains the historical stroke structure useful for reading stelae and classical manuscripts.'
    },
    ref: { label: 'UNESCO · Chinese calligraphy', url: 'https://ich.unesco.org/en/RL/chinese-calligraphy-00216' }
  },
  {
    id: 'cal-shalom',
    scriptLabel: 'HE · RTL',
    glyph: 'שלום',
    fontClass: 'script-heb',
    lang: 'he',
    dir: 'rtl',
    vertical: false,
    fontScale: 0.34,
    reading: 'Shalom',
    meaning: { es: 'Paz / saludo (de derecha a izquierda)', en: 'Peace / greeting (right-to-left)' },
    note: {
      es: 'Traza comenzando a la derecha (ש). Fíjate en la forma final cerrada ם (mem sofit) a la izquierda. Muestra editorial, no escritura ritual.',
      en: 'Begin from the right (ש). Note the closed final form ם (mem sofit) on the left. Editorial model, not ritual scribal lettering.'
    },
    ref: { label: 'W3C · Hebrew layout', url: 'https://www.w3.org/International/hlreq/' }
  },
  {
    id: 'cal-alef',
    scriptLabel: 'HE / AR',
    glyph: 'א',
    fontClass: 'script-heb',
    lang: 'he',
    dir: 'rtl',
    vertical: false,
    fontScale: 0.64,
    reading: 'Alef (ʾ)',
    meaning: { es: 'Primera letra del abyad arameo-hebreo (valor 1)', en: 'First letter of the Aramaic–Hebrew abjad (value 1)' },
    note: {
      es: 'Consta de una diagonal central (vav) flanqueada por dos trazos (yod) en equilibrio.',
      en: 'A central diagonal flanked by two counterbalanced strokes.'
    },
    strokeOrderNote: { es: 'Guía didáctica RTL: comienza por la diagonal central y añade los dos brazos laterales.', en: 'Pedagogical RTL guide: start with the central diagonal, then add the two flanking strokes.' },
    strokesGuide: [
      { d: 'M 26 22 L 74 78', start: [26, 22], label: { es: 'Diagonal central (vav)', en: 'Central diagonal (vav)' } },
      { d: 'M 68 24 Q 62 36 52 46', start: [68, 24], label: { es: 'Brazo superior derecho', en: 'Upper-right arm' } },
      { d: 'M 30 78 Q 36 64 46 52', start: [30, 78], label: { es: 'Brazo inferior izquierdo', en: 'Lower-left arm' } }
    ],
    ref: { label: 'Rosenthal · Aramaic', url: 'https://www.w3.org/International/hlreq/' }
  },
  {
    id: 'cal-eg-owl',
    scriptLabel: 'EG · G17',
    glyph: '𓅓',
    fontClass: 'script-hiero',
    lang: 'egy',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.56,
    reading: 'm (G17)',
    meaning: { es: 'Búho — consonante m / preposición «en»', en: 'Owl — consonant m / preposition "in"' },
    note: {
      es: 'Jeroglífico emblemático de cara frontal y cuerpo de perfil. En las inscripciones suele mirar hacia el inicio del texto.',
      en: 'Iconic sign with frontal head and profile body. In inscriptions signs face toward the start of the line.'
    },
    ref: { label: 'Gardiner · G17', url: 'https://nexodipa.github.io/scriptorium-language-studio/downloads/Scriptorium_Egipcio_24_signos_uniliterales_ES.pdf' }
  },
  {
    id: 'cal-eg-ankh',
    scriptLabel: 'EG · S34',
    glyph: '𓋹',
    fontClass: 'script-hiero',
    lang: 'egy',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.56,
    reading: 'ꜥnḫ (S34)',
    meaning: { es: 'Ankh — triliteral «vida / vivir»', en: 'Ankh — triliteral "life / to live"' },
    note: {
      es: 'Signo triliteral (tres consonantes: ꜥ-n-ḫ), diferente de los 24 uniliterales. Su forma recuerda una correa de sandalia.',
      en: 'Triliteral sign (ꜥ-n-ḫ), distinct from the 24 uniliterals. Thought to depict a sandal strap.'
    },
    strokeOrderNote: { es: 'Guía esquemática de proporciones: lazo oval superior, brazos horizontales y soporte vertical.', en: 'Schematic proportion guide: upper loop, horizontal arms, and vertical shaft.' },
    strokesGuide: [
      { d: 'M 50 42 C 32 30 34 12 50 12 C 66 12 68 30 50 42', start: [50, 12], label: { es: 'Lazo ovalado superior', en: 'Upper oval loop' } },
      { d: 'M 26 44 L 74 44', start: [26, 44], label: { es: 'Barra horizontal', en: 'Horizontal crossbar' } },
      { d: 'M 50 42 L 50 88', start: [50, 42], label: { es: 'Asta vertical', en: 'Vertical shaft' } }
    ],
    ref: { label: 'Allen · Middle Egyptian', url: 'https://nexodipa.github.io/scriptorium-language-studio/#gratis' }
  },
  {
    id: 'cal-eg-cobra',
    scriptLabel: 'EG · I10',
    glyph: '𓆓',
    fontClass: 'script-hiero',
    lang: 'egy',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.54,
    reading: 'ḏ (I10)',
    meaning: { es: 'Cobra — consonante ḏ (dj)', en: 'Cobra — consonant ḏ (dj)' },
    note: {
      es: 'Contrasta la curva erguida de la cabeza con la línea horizontal extendida de la cola.',
      en: 'Contrast the raised curve of the hood with the flat horizontal tail.'
    },
    ref: { label: 'Gardiner · I10', url: 'https://nexodipa.github.io/scriptorium-language-studio/#gratis' }
  },
  {
    id: 'cal-rune-f',
    scriptLabel: 'RUNE · ᚠ',
    glyph: 'ᚠ',
    fontClass: 'script-runic',
    lang: 'non',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.62,
    reading: 'f (*fehu)',
    meaning: { es: 'Primera runa del futhark antiguo', en: 'First rune of the Elder Futhark' },
    note: {
      es: 'Las runas evitan curvas y horizontales porque se tallaban sobre madera respetando la veta.',
      en: 'Runes favor vertical staves and diagonals, adapted for carving into wood grain.'
    },
    strokeOrderNote: { es: 'En talla rúnica se inicia con el asta vertical principal y luego las ramas diagonales ascendentes.', en: 'Carving begins with the vertical stave, followed by the two upward diagonal twigs.' },
    strokesGuide: [
      { d: 'M 36 16 L 36 86', start: [36, 16], label: { es: 'Asta vertical', en: 'Vertical stave' } },
      { d: 'M 36 42 L 70 18', start: [36, 42], label: { es: 'Rama superior', en: 'Upper branch' } },
      { d: 'M 36 62 L 66 40', start: [36, 62], label: { es: 'Rama media', en: 'Lower branch' } }
    ],
    ref: { label: 'Barnes · Runes', url: 'https://nexodipa.github.io/scriptorium-language-studio/#p-H04' }
  },
  {
    id: 'cal-rune-o',
    scriptLabel: 'RUNE · ᛟ',
    glyph: 'ᛟ',
    fontClass: 'script-runic',
    lang: 'non',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.62,
    reading: 'o (*ōþalą)',
    meaning: { es: 'Vocal o — cierre clásico del futhark', en: 'Vowel o — classic Elder Futhark ending' },
    note: {
      es: 'Simetría diagonal de dos trazos cruzados formando rombo superior.',
      en: 'Diagonal symmetry forming an upper diamond loop.'
    },
    strokeOrderNote: { es: 'Traza dos diagonales cruzadas para equilibrar el rombo superior y las patas abiertas.', en: 'Two mirrored diagonal strokes balance the upper diamond and open legs.' },
    strokesGuide: [
      { d: 'M 72 82 L 28 38 L 50 16', start: [72, 82], label: { es: 'Trazo diagonal izquierdo', en: 'Left diagonal loop' } },
      { d: 'M 28 82 L 72 38 L 50 16', start: [28, 82], label: { es: 'Trazo diagonal derecho', en: 'Right diagonal loop' } }
    ],
    ref: { label: 'Düwel · Runenkunde', url: 'https://nexodipa.github.io/scriptorium-language-studio/#p-H04' }
  },
  {
    id: 'cal-deva-dharma',
    scriptLabel: 'SA · Deva',
    glyph: 'धर्म',
    fontClass: 'script-deva',
    lang: 'sa',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.36,
    reading: 'dharma',
    meaning: { es: 'Orden, deber, ley (con barra superior śirorekhā)', en: 'Order, duty, law (with top bar śirorekhā)' },
    note: {
      es: 'En devanāgarī suele trazarse primero la estructura consonántica y cerrarse con la barra superior (śirorekhā).',
      en: 'Typically the consonant bodies are drawn first and unified by the top bar (śirorekhā).'
    },
    ref: { label: 'Whitney · Sanskrit', url: 'https://nexodipa.github.io/scriptorium-language-studio/#p-H03' }
  },
  {
    id: 'cal-greek-omega',
    scriptLabel: 'GR · Ω',
    glyph: 'Ω',
    fontClass: 'script-greek',
    lang: 'grc',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.62,
    reading: 'ō (omega)',
    meaning: { es: 'Omega mayúscula («o grande»)', en: 'Uppercase omega ("great o")' },
    note: {
      es: 'Vocal larga abierta /ɔː/ en ático clásico.',
      en: 'Long open /ɔː/ in Classical Attic.'
    },
    strokeOrderNote: { es: 'Guía epigráfica: pie izquierdo, arco amplio superior en sentido horario y pie derecho.', en: 'Epigraphic guide: left foot, broad clockwise arch, and right foot.' },
    strokesGuide: [
      { d: 'M 18 80 L 38 80', start: [18, 80], label: { es: 'Base izquierda', en: 'Left base foot' } },
      { d: 'M 38 80 C 16 62 18 18 50 18 C 82 18 84 62 62 80', start: [38, 80], label: { es: 'Arco principal (Ω)', en: 'Main arch (Ω)' } },
      { d: 'M 62 80 L 82 80', start: [62, 80], label: { es: 'Base derecha', en: 'Right base foot' } }
    ],
    ref: { label: 'Smyth · Greek Grammar', url: 'https://nexodipa.github.io/scriptorium-language-studio/#p-H02' }
  },
  {
    id: 'cal-deva-dh',
    scriptLabel: 'SA · ध',
    glyph: 'ध',
    fontClass: 'script-deva',
    lang: 'sa',
    dir: 'ltr',
    vertical: false,
    fontScale: 0.56,
    reading: 'dha (ध)',
    meaning: { es: 'Oclusiva dental sonora aspirada (/dʱa/)', en: 'Voiced aspirated dental stop (/dʱa/)' },
    note: {
      es: 'A diferencia de घ (gha), la letra ध tiene un pequeño lazo inicial abierto arriba a la izquierda que no toca la barra superior.',
      en: 'Unlike घ (gha), ध begins with a small curled loop at top left that stops short of the headline.'
    },
    strokeOrderNote: { es: 'Primero el bucle curvo, luego el asta vertical derecha y por último la barra superior parcial (śirorekhā).', en: 'First the curved body loop, then the vertical stem, and finally the partial top bar (śirorekhā).' },
    strokesGuide: [
      { d: 'M 38 28 C 20 28 20 50 38 50 C 26 52 26 72 48 72 L 66 56', start: [38, 28], label: { es: 'Bucle y curva', en: 'Loop and belly' } },
      { d: 'M 66 24 L 66 84', start: [66, 24], label: { es: 'Asta vertical', en: 'Vertical stem' } },
      { d: 'M 52 24 L 82 24', start: [52, 24], label: { es: 'Śirorekhā parcial', en: 'Partial top bar' } }
    ],
    ref: { label: 'Whitney · Sanskrit', url: 'https://nexodipa.github.io/scriptorium-language-studio/#p-H03' }
  }
];
