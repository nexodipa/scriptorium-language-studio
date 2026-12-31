/* Scriptorium — Ancient Greek (Attic) Pilot Course Data (Modules 0–1) */
/* Cited sources: H. W. Smyth, Greek Grammar (rev. Messing 1956); W. S. Allen, Vox Graeca (3rd ed., 1987). */

export const GRC_RULES = [
  {
    id: 'grc-alphabet',
    title: { es: 'Alfabeto ático y sigma final (σ / ς)', en: 'Attic alphabet & final sigma (σ / ς)' },
    body: {
      es: 'El alfabeto griego clásico tiene 24 letras (Α–Ω). La sigma se escribe σ en posición inicial o media y ς únicamente al final de palabra (λόγος). En ático clásico θ, φ y χ eran oclusivas aspiradas (/tʰ pʰ kʰ/), no fricativas modernas.',
      en: 'Classical Greek uses 24 letters (Α–Ω). Sigma is σ initially/medially and ς exclusively at word end (λόγος). In Classical Attic, θ, φ, χ were aspirated stops (/tʰ pʰ kʰ/), not modern fricatives.'
    }
  },
  {
    id: 'grc-breathings',
    title: { es: 'Espíritus: suave (ἀ) vs áspero (ἁ)', en: 'Breathings: smooth (ἀ) vs rough (ἁ)' },
    body: {
      es: 'Toda vocal o diptongo inicial lleva espíritu: suave (ἀ = sin aspiración, ej. ἐν) o áspero (ἁ = /h/ inicial, ej. ὁ, ἡ). La rho inicial también lleva espíritu áspero (ῥ = rh).',
      en: 'Every initial vowel or diphthong bears a breathing: smooth (ἀ = no /h/, e.g. ἐν) or rough (ἁ = initial /h/, e.g. ὁ, ἡ). Initial rho also takes rough breathing (ῥ = rh).'
    }
  },
  {
    id: 'grc-accents',
    title: { es: 'Acentos tonales (reconstrucción filológica)', en: 'Pitch accents (scholarly reconstruction)' },
    body: {
      es: 'Los acentos politónicos (agudo ά, grave ὰ, circunflejo ᾶ) representaban altura musical en ático clásico — una reconstrucción académica basada en testimonios antiguos y gramáticos alejandrinos, distinta del acento de intensidad del griego moderno.',
      en: 'Polytonic accents (acute ά, grave ὰ, circumflex ᾶ) marked musical pitch in Classical Attic — a scholarly reconstruction from ancient testimony, distinct from Modern Greek stress.'
    }
  },
  {
    id: 'grc-article',
    title: { es: 'Artículo definido e iota suscrita (ᾳ ῃ ῳ)', en: 'Definite article & iota subscript (ᾳ ῃ ῳ)' },
    body: {
      es: 'El griego antiguo tiene artículo definido declinable (ὁ, ἡ, τό) que señala género, número y caso antes del sustantivo. En el dativo singular de 1.ª y 2.ª declinación aparece la iota suscrita (τῇ ἀγορᾷ, τῷ λόγῳ), resto de un antiguo diptongo largo.',
      en: 'Ancient Greek features an inflected definite article (ὁ, ἡ, τό) marking gender, number, and case. First/second-declension dative singular shows iota subscript (τῇ ἀγορᾷ, τῷ λόγῳ), preserving an older long diphthong.'
    }
  }
];

export const GRC_VOCAB = [
  { id: 'grv-philosophos', lemma: 'ὁ φιλόσοφος', translit: 'ho philósophos', decl: '2.ª (m.)', gloss: { es: 'el filósofo', en: 'the philosopher' } },
  { id: 'grv-sophia', lemma: 'ἡ σοφία', translit: 'hē sophía', decl: '1.ª (f.)', gloss: { es: 'la sabiduría', en: 'wisdom' } },
  { id: 'grv-logos', lemma: 'ὁ λόγος', translit: 'ho lógos', decl: '2.ª (m.)', gloss: { es: 'la palabra / razón', en: 'word / reason' } },
  { id: 'grv-mathetes', lemma: 'ὁ μαθητής', translit: 'ho mathētḗs', decl: '1.ª (m.)', gloss: { es: 'el discípulo / alumno', en: 'the student / pupil' } },
  { id: 'grv-agora', lemma: 'ἡ ἀγορά', translit: 'hē agorá', decl: '1.ª (f.)', gloss: { es: 'el ágora / plaza', en: 'the marketplace / agora' } },
  { id: 'grv-biblos', lemma: 'ἡ βίβλος', translit: 'hē bíblos', decl: '2.ª (f.)', gloss: { es: 'el libro / papiro', en: 'the book / roll' } },
  { id: 'grv-bios', lemma: 'ὁ βίος', translit: 'ho bíos', decl: '2.ª (m.)', gloss: { es: 'la vida', en: 'life' } },
  { id: 'grv-akouo', lemma: 'ἀκούω', translit: 'akoúō', decl: 'Verbo (-ω)', gloss: { es: 'escucho, oigo', en: 'I hear / listen' } },
  { id: 'grv-grapho', lemma: 'γράφω', translit: 'gráphō', decl: 'Verbo (-ω)', gloss: { es: 'escribo', en: 'I write' } },
  { id: 'grv-photizo', lemma: 'φωτίζω', translit: 'phōtízō', decl: 'Verbo (-ω)', gloss: { es: 'ilumino', en: 'I illuminate' } },
  { id: 'grv-estin', lemma: 'ἐστίν', translit: 'estín', decl: 'Irreg. (εἰμί)', gloss: { es: 'es / está', en: 'is' } },
  { id: 'grv-en', lemma: 'ἐν (+ dat.)', translit: 'en', decl: 'Prep.', gloss: { es: 'en (ubicación)', en: 'in (location)' } }
];

export const GRC_READING = [
  {
    line: 1,
    translation: { es: 'El filósofo está en el ágora.', en: 'The philosopher is in the agora.' },
    tokens: [
      { surface: 'Ὁ', macrons: 'Ὁ', translit: 'ho', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: 'Artículo', fn: { es: 'Determina al sujeto', en: 'Marks subject noun' }, gloss: { es: 'el', en: 'the' }, note: { es: 'Espíritu áspero (Ὁ = /ho/), sin acento propio (proclítico).', en: 'Rough breathing (Ὁ = /ho/), proclitic without accent.' } },
      { surface: 'φιλόσοφος', macrons: 'φιλόσοφος', translit: 'philósophos', lemma: 'φιλόσοφος, -ου', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de ἐστίν', en: 'Subject of ἐστίν' }, gloss: { es: 'filósofo', en: 'philosopher' }, note: { es: 'Terminación -ος de nominativo singular; observa la sigma final ς.', en: 'Nominative sg. -ος ending; notice final sigma ς.' } },
      { surface: 'ἐν', macrons: 'ἐν', translit: 'en', lemma: 'ἐν', pos: 'Preposición', caseName: 'Rige dativo', number: '—', gender: '—', declension: 'Prep.', fn: { es: 'Ubicación estática', en: 'Static location' }, gloss: { es: 'en', en: 'in' }, note: { es: 'Espíritu suave (sin /h/). Rige siempre caso dativo.', en: 'Smooth breathing (no /h/). Always governs the dative.' } },
      { surface: 'τῇ', macrons: 'τῇ', translit: 'têi', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Dativo', number: 'Singular', gender: 'Femenino', declension: 'Artículo', fn: { es: 'Concordado con ἀγορᾷ', en: 'Agrees with ἀγορᾷ' }, gloss: { es: 'la / el', en: 'the' }, note: { es: 'Iota suscrita (ῃ) y acento circunflejo: marca típica de dativo singular femenino.', en: 'Iota subscript (ῃ) and circumflex: hallmark of fem. dat. sg.' } },
      { surface: 'ἀγορᾷ', macrons: 'ἀγορᾷ', translit: 'agorâi', lemma: 'ἀγορά, -ᾶς', pos: 'Sustantivo', caseName: 'Dativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Término de ἐν', en: 'Object of ἐν' }, gloss: { es: 'ágora / plaza', en: 'agora / square' }, note: { es: 'Observa el espíritu suave en ἀ- y la iota suscrita en -ᾷ.', en: 'Smooth breathing on ἀ- and iota subscript in -ᾷ.' } },
      { surface: 'ἐστίν', macrons: 'ἐστίν', translit: 'estín', lemma: 'εἰμί', pos: 'Verbo', caseName: '3.ª sg. pres. ind.', number: 'Singular', gender: '—', declension: 'Irregular (-μι)', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'está / es', en: 'is' }, note: { es: 'Lleva -ν efelcística (móvil) antes de pausa o vocal.', en: 'Shows movable nu (-ν) before pause or vowel.' } }
    ],
    punctAfter: { 5: '.' }
  },
  {
    line: 2,
    translation: { es: 'El discípulo escucha la palabra.', en: 'The student listens to the word.' },
    tokens: [
      { surface: 'Ὁ', macrons: 'Ὁ', translit: 'ho', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: 'Artículo', fn: { es: 'Determina al sujeto', en: 'Marks subject' }, gloss: { es: 'el', en: 'the' }, note: { es: 'Artículo masculino nominativo singular con espíritu áspero.', en: 'Masculine nom. sg. article with rough breathing.' } },
      { surface: 'μαθητὴς', macrons: 'μαθητὴς', translit: 'mathētḗs', lemma: 'μαθητής, -οῦ', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '1.ª (m.)', fn: { es: 'Sujeto de ἀκούει', en: 'Subject of ἀκούει' }, gloss: { es: 'discípulo', en: 'student' }, note: { es: 'Sustantivo masculino de 1.ª declinación (-ης). El acento agudo baja a grave antes de palabra acentuada.', en: 'Masculine 1st-declension noun (-ης). Acute turns grave before another word.' } },
      { surface: 'τὸν', macrons: 'τὸν', translit: 'tón', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: 'Artículo', fn: { es: 'Marca objeto directo', en: 'Marks direct object' }, gloss: { es: 'la / el', en: 'the' }, note: { es: 'Terminación -ν típica del acusativo singular.', en: 'Ending -ν marks accusative singular.' } },
      { surface: 'λόγον', macrons: 'λόγον', translit: 'lógon', lemma: 'λόγος, -ου', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo', en: 'Direct object' }, gloss: { es: 'palabra / discurso', en: 'word / speech' }, note: { es: 'Cambia de nominativo λόγος a acusativo λόγον (-ον).', en: 'Shifts from nom. λόγος to acc. λόγον (-ον).' } },
      { surface: 'ἀκούει', macrons: 'ἀκούει', translit: 'akoúei', lemma: 'ἀκούω', pos: 'Verbo', caseName: '3.ª sg. pres. ind. act.', number: 'Singular', gender: '—', declension: 'Temático (-ω)', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'escucha / oye', en: 'hears / listens' }, note: { es: 'Desinencia -ει de 3.ª singular presente indicativo activo.', en: 'Ending -ει marks 3rd sg. present indicative active.' } }
    ],
    punctAfter: { 4: '.' }
  },
  {
    line: 3,
    translation: { es: 'La sabiduría ilumina la vida.', en: 'Wisdom illuminates life.' },
    tokens: [
      { surface: 'Ἡ', macrons: 'Ἡ', translit: 'hē', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: 'Artículo', fn: { es: 'Determina al sujeto', en: 'Marks subject' }, gloss: { es: 'la', en: 'the' }, note: { es: 'Artículo femenino nominativo singular; espíritu áspero → /hɛː/.', en: 'Fem. nom. sg. article; rough breathing → /hɛː/.' } },
      { surface: 'σοφία', macrons: 'σοφία', translit: 'sophía', lemma: 'σοφία, -ας', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Sujeto de φωτίζει', en: 'Subject of φωτίζει' }, gloss: { es: 'sabiduría', en: 'wisdom' }, note: { es: 'φ clásica es oclusiva aspirada /pʰ/ (Allen 1987).', en: 'Classical φ is aspirated stop /pʰ/ (Allen 1987).' } },
      { surface: 'τὸν', macrons: 'τὸν', translit: 'tón', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: 'Artículo', fn: { es: 'Marca objeto directo', en: 'Marks direct object' }, gloss: { es: 'la / el', en: 'the' }, note: { es: 'Acusativo singular masculino.', en: 'Accusative singular masculine.' } },
      { surface: 'βίον', macrons: 'βίον', translit: 'bíon', lemma: 'βίος, -ου', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo', en: 'Direct object' }, gloss: { es: 'la vida', en: 'life' }, note: { es: 'Acusativo singular de 2.ª declinación (-ον).', en: '2nd declension accusative singular (-ον).' } },
      { surface: 'φωτίζει', macrons: 'φωτίζει', translit: 'phōtízei', lemma: 'φωτίζω', pos: 'Verbo', caseName: '3.ª sg. pres. ind. act.', number: 'Singular', gender: '—', declension: 'Temático (-ω)', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'ilumina', en: 'illuminates' }, note: { es: 'Combina ω larga (/ɔː/) y ζ (reconstruida /zd/ en ático clásico).', en: 'Pairs long ω (/ɔː/) with ζ (reconstructed /zd/ in Attic).' } }
    ],
    punctAfter: { 4: '.' }
  },
  {
    line: 4,
    translation: { es: 'Los filósofos escriben los libros.', en: 'The philosophers write the books.' },
    tokens: [
      { surface: 'Οἱ', macrons: 'Οἱ', translit: 'hoi', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Nominativo', number: 'Plural', gender: 'Masculino', declension: 'Artículo', fn: { es: 'Determina sujeto plural', en: 'Marks plural subject' }, gloss: { es: 'los', en: 'the' }, note: { es: 'En diptongos iniciales el espíritu recae sobre la segunda vocal (Οἱ).', en: 'On initial diphthongs the breathing sits on the second vowel (Οἱ).' } },
      { surface: 'φιλόσοφοι', macrons: 'φιλόσοφοι', translit: 'philósophoi', lemma: 'φιλόσοφος, -ου', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Plural', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto plural', en: 'Plural subject' }, gloss: { es: 'filósofos', en: 'philosophers' }, note: { es: 'Terminación -οι de nominativo plural masculino.', en: 'Masc. nom. plural ending -οι.' } },
      { surface: 'τὰς', macrons: 'τὰς', translit: 'tás', lemma: 'ὁ, ἡ, τό', pos: 'Artículo', caseName: 'Acusativo', number: 'Plural', gender: 'Femenino', declension: 'Artículo', fn: { es: 'Marca objeto directo pl.', en: 'Marks pl. direct object' }, gloss: { es: 'los (f. en griego)', en: 'the (fem. in Greek)' }, note: { es: '¡Atención! βίβλος es femenino en griego aunque «libro» sea masculino en español.', en: 'Notice! βίβλος is grammatically feminine in Greek.' } },
      { surface: 'βίβλους', macrons: 'βίβλους', translit: 'bíblous', lemma: 'βίβλος, -ου', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Plural', gender: 'Femenino', declension: '2.ª (f.)', fn: { es: 'Objeto directo plural', en: 'Plural direct object' }, gloss: { es: 'libros / rollos', en: 'books / rolls' }, note: { es: 'Sustantivo femenino de 2.ª declinación (-ους en ac. pl.).', en: 'Feminine 2nd-declension noun (-ους acc. pl.).' } },
      { surface: 'γράφουσιν', macrons: 'γράφουσιν', translit: 'gráphousin', lemma: 'γράφω', pos: 'Verbo', caseName: '3.ª pl. pres. ind. act.', number: 'Plural', gender: '—', declension: 'Temático (-ω)', fn: { es: 'Verbo principal (plural)', en: 'Main verb (plural)' }, gloss: { es: 'escriben', en: 'write' }, note: { es: 'Desinencia -ουσι(ν) de 3.ª plural presente activo (con ν móvil final).', en: '3rd pl. present active ending -ουσι(ν) with movable nu.' } }
    ],
    punctAfter: { 4: '.' }
  }
];

export const GRC_EXERCISES = [
  {
    id: 'grce-1',
    type: 'choice',
    prompt: { es: '¿Qué diferencia de sonido hay entre «ὁ» (espíritu áspero) y «ἐν» (espíritu suave)?', en: 'What is the sound difference between "ὁ" (rough) and "ἐν" (smooth breathing)?' },
    options: [
      { id: 'a', label: { es: '«ὁ» se pronuncia con aspiración /h/ inicial (ho); «ἐν» sin aspiración (en).', en: '"ὁ" carries initial /h/ (ho); "ἐν" has no aspiration (en).' } },
      { id: 'b', label: { es: 'Ambas llevan /h/ inicial.', en: 'Both carry initial /h/.' } },
      { id: 'c', label: { es: 'El espíritu marca si la palabra es singular o plural.', en: 'Breathings mark singular vs plural.' } }
    ],
    answer: 'a',
    explain: {
      es: 'Exacto: el espíritu áspero (῾) añade /h/ inicial (ὁ = ho, ἡ = hē); el suave (᾿) indica ausencia de aspiración.',
      en: 'Exact: rough breathing (῾) adds initial /h/ (ὁ = ho, ἡ = hē); smooth (᾿) indicates no aspiration.'
    }
  },
  {
    id: 'grce-2',
    type: 'choice',
    prompt: { es: 'En «Ὁ μαθητὴς τὸν λόγον ἀκούει», ¿qué caso es «τὸν λόγον»?', en: 'In "Ὁ μαθητὴς τὸν λόγον ἀκούει", what case is "τὸν λόγον"?' },
    options: [
      { id: 'a', label: { es: 'Nominativo (sujeto)', en: 'Nominative (subject)' } },
      { id: 'b', label: { es: 'Acusativo singular (objeto directo)', en: 'Accusative singular (direct object)' } },
      { id: 'c', label: { es: 'Dativo plural', en: 'Dative plural' } }
    ],
    answer: 'b',
    explain: {
      es: 'Correcto: tanto el artículo τὸν como λόγον terminan en -ν, señal de acusativo singular.',
      en: 'Correct: both τὸν and λόγον end in -ν, marking accusative singular.'
    }
  },
  {
    id: 'grce-3',
    type: 'choice',
    prompt: { es: '¿Qué persona y número indica la desinencia -ουσιν en «γράφουσιν»?', en: 'What person and number does -ουσιν signal in "γράφουσιν"?' },
    options: [
      { id: 'a', label: { es: '1.ª singular («escribo»)', en: '1st singular ("I write")' } },
      { id: 'b', label: { es: '3.ª singular («escribe»)', en: '3rd singular ("writes")' } },
      { id: 'c', label: { es: '3.ª plural («escriben»)', en: '3rd plural ("they write")' } }
    ],
    answer: 'c',
    explain: {
      es: 'Correcto: -ουσι(ν) marca la 3.ª persona plural del presente indicativo activo (concuerda con οἱ φιλόσοφοι).',
      en: 'Correct: -ουσι(ν) marks 3rd person plural present indicative active (agreeing with οἱ φιλόσοφοι).'
    }
  },
  {
    id: 'grce-4',
    type: 'input',
    prompt: { es: 'Translitera al alfabeto latino la palabra «σοφία»:', en: 'Transliterate "σοφία" into the Latin alphabet:' },
    accepted: ['sophia', 'sophía', 'sofia'],
    placeholder: 'soph…',
    explain: {
      es: 'La transliteración académica estándar de σοφία es «sophía» (φ = ph, aspirada /pʰ/ clásica).',
      en: 'Standard scholarly transliteration of σοφία is "sophía" (φ = ph, classical aspirated /pʰ/).'
    }
  }
];
