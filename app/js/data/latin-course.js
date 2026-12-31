/* Scriptorium PWA — Classical Latin Modules 0 & 1 (Ported from lenguas-clasicas-modulo-0/1.html) */
/* Every word token in the continuous reading passage carries full morphological analysis. */

export const MODULE_0_RULES = [
  {
    id: 'm0-cons',
    title: { es: 'Consonantes clave', en: 'Key consonants' },
    body: {
      es: 'C siempre /k/ (Cicero → Kikero). G siempre suave como en «gato», incluso ante e/i (gens → guens). V suena /w/. I ante vocal suena /j/ (Iulia → yuli-a). H es aspiración leve; QV suena /kw/.',
      en: 'C is always /k/ (Cicero → Kikero). G is always hard /ɡ/ even before e/i (gens). V sounds /w/. I before vowel sounds /j/ (Iulia). H is a light breath; QV sounds /kw/.'
    }
  },
  {
    id: 'm0-vow',
    title: { es: 'Vocales y diptongos', en: 'Vowels & diphthongs' },
    body: {
      es: 'Cinco vocales, cada una larga o breve. AE suena /ai/, AV suena /au/, OE suena /oi/. Las grafías griegas PH, TH, CH eran aspiradas (/pʰ/, /tʰ/, /kʰ/).',
      en: 'Five vowels, each short or long. AE = /ai/, AV = /au/, OE = /oi/. Greek digraphs PH, TH, CH were aspirated stops (/pʰ/, /tʰ/, /kʰ/).'
    }
  },
  {
    id: 'm0-qty',
    title: { es: 'Cantidad vocálica', en: 'Vowel quantity' },
    body: {
      es: 'La duración distingue significado: venit (viene) frente a vēnit (vino). Se marca con macrón (ā ē ī ō ū) en materiales didácticos; los textos antiguos no lo suelen traer.',
      en: 'Length changes meaning: venit ("comes") vs vēnit ("came"). Marked with macrons (ā ē ī ō ū) in learner editions; usually absent in ancient texts.'
    }
  },
  {
    id: 'm0-acc',
    title: { es: 'Acento latino', en: 'Latin stress rule' },
    body: {
      es: 'Nunca recae en la última sílaba. En 2 sílabas va en la primera. En 3+, recae en la penúltima si es larga (por vocal larga o dos consonantes); si no, en la antepenúltima.',
      en: 'Never on the final syllable. Two-syllable words stress the first. In 3+ syllables: penultimate if heavy (long vowel or closed by consonant); else antepenultimate.'
    }
  }
];

export const STRESS_WORDS = [
  {
    id: 'st-puella',
    word: 'puella',
    syllables: ['pu', 'el', 'la'],
    answerIndex: 1,
    reason: {
      es: 'Penúltima larga por posición (cerrada por ll), así que lleva el acento: pu-EL-la.',
      en: 'Penultimate is heavy by position (closed by ll), so stress falls there: pu-EL-la.'
    }
  },
  {
    id: 'st-amicus',
    word: 'amīcus',
    syllables: ['a', 'mī', 'cus'],
    answerIndex: 1,
    reason: {
      es: 'La penúltima contiene vocal larga (ī): a-MĪ-cus.',
      en: 'Penultimate contains a long vowel (ī): a-MĪ-cus.'
    }
  },
  {
    id: 'st-italia',
    word: 'Ītalia',
    syllables: ['Ī', 'ta', 'li', 'a'],
    answerIndex: 1,
    reason: {
      es: 'La penúltima (-li-) es breve, así que el acento sube a la antepenúltima: Ī-TA-li-a.',
      en: 'Penultimate (-li-) is light/short, so stress moves to the antepenultimate: Ī-TA-li-a.'
    }
  },
  {
    id: 'st-marcus',
    word: 'Marcus',
    syllables: ['Mar', 'cus'],
    answerIndex: 0,
    reason: {
      es: 'Palabra de dos sílabas: el acento recae siempre en la primera (MAR-cus).',
      en: 'Two-syllable word: stress always falls on the first syllable (MAR-cus).'
    }
  },
  {
    id: 'st-dominus',
    word: 'dominus',
    syllables: ['do', 'mi', 'nus'],
    answerIndex: 0,
    reason: {
      es: 'La penúltima (-mi-) es breve; el acento sube a la antepenúltima: DO-mi-nus.',
      en: 'Penultimate (-mi-) is short; stress falls on the antepenultimate: DO-mi-nus.'
    }
  }
];

export const M0_SOUND_QUIZ = [
  {
    id: 'm0q-cicero',
    prompt: { es: '¿Cómo suena la C en «Cicero» en pronunciación clásica restituida?', en: 'How does C sound in "Cicero" in restored classical pronunciation?' },
    options: [
      { id: 'a', label: { es: '/k/ las dos veces (Kikero)', en: '/k/ both times (Kikero)' } },
      { id: 'b', label: { es: '/s/ y luego /k/ (Sisero)', en: '/s/ then /k/' } },
      { id: 'c', label: { es: '/tʃ/ como en italiano (Chichero)', en: '/tʃ/ as in Italian (Chichero)' } }
    ],
    answer: 'a',
    explain: {
      es: 'En el siglo I a. C. la C siempre sonaba /k/. La pronunciación /s/ o /tʃ/ es posterior.',
      en: 'In 1st-century BCE classical Latin, C was always /k/. Softening occurred centuries later.'
    }
  },
  {
    id: 'm0q-gens',
    prompt: { es: '¿Cómo suena la G en «gens»?', en: 'How does G sound in "gens"?' },
    options: [
      { id: 'a', label: { es: '/j/ o /x/ suave (hens / yens)', en: 'Soft /dʒ/ or /x/' } },
      { id: 'b', label: { es: '/ɡ/ fuerte, como en «gato» (guens)', en: 'Hard /ɡ/, as in "go" (guens)' } },
      { id: 'c', label: { es: 'Muda ante e/i', en: 'Silent before e/i' } }
    ],
    answer: 'b',
    explain: {
      es: 'La G clásica siempre es velar sonora /ɡ/, incluso delante de e e i.',
      en: 'Classical G is always hard /ɡ/, even before e and i.'
    }
  },
  {
    id: 'm0q-vita',
    prompt: { es: '¿Cómo se pronunciaba la V de «vīta» y «via»?', en: 'How was V pronounced in "vīta" and "via"?' },
    options: [
      { id: 'a', label: { es: '/b/ oclusiva', en: '/b/ stop' } },
      { id: 'b', label: { es: '/v/ labiodental moderna', en: 'Modern labiodental /v/' } },
      { id: 'c', label: { es: '/w/ semivocal (wīta, wia)', en: 'Glide /w/ (wīta, wia)' } }
    ],
    answer: 'c',
    explain: {
      es: 'V representaba tanto vocal /u/ como semivocal /w/ (Allen, Vox Latina).',
      en: 'V stood for both vowel /u/ and glide /w/ (Allen, Vox Latina).'
    }
  }
];

export const M1_VOCAB = [
  { id: 'lv-puella', lemma: 'puella, -ae (f.)', gloss: { es: 'niña, muchacha', en: 'girl' }, decl: '1.ª' },
  { id: 'lv-rosa', lemma: 'rosa, -ae (f.)', gloss: { es: 'rosa', en: 'rose' }, decl: '1.ª' },
  { id: 'lv-villa', lemma: 'vīlla, -ae (f.)', gloss: { es: 'casa de campo con tierras', en: 'country house / villa' }, decl: '1.ª' },
  { id: 'lv-dominus', lemma: 'dominus, -ī (m.)', gloss: { es: 'señor, amo de la casa', en: 'master, lord' }, decl: '2.ª' },
  { id: 'lv-servus', lemma: 'servus, -ī (m.)', gloss: { es: 'siervo, esclavo', en: 'servant, slave' }, decl: '2.ª' },
  { id: 'lv-puer', lemma: 'puer, puerī (m.)', gloss: { es: 'niño (nom. sin -us)', en: 'boy (nom. without -us)' }, decl: '2.ª' },
  { id: 'lv-bonus', lemma: 'bonus, -a, -um', gloss: { es: 'bueno (concuerda en género, número y caso)', en: 'good (agrees in G/N/C)' }, decl: '1.ª/2.ª' },
  { id: 'lv-amo', lemma: 'amō, amāre', gloss: { es: 'amar (amat / amant)', en: 'to love (amat / amant)' }, decl: '1.ª conj.' },
  { id: 'lv-voco', lemma: 'vocō, vocāre', gloss: { es: 'llamar (vocat / vocant)', en: 'to call (vocat / vocant)' }, decl: '1.ª conj.' },
  { id: 'lv-video', lemma: 'videō, vidēre', gloss: { es: 'ver (videt / vident)', en: 'to see (videt / vident)' }, decl: '2.ª conj.' },
  { id: 'lv-sum', lemma: 'sum, esse', gloss: { es: 'ser, estar (sum, es, est, sumus, estis, sunt)', en: 'to be (sum, es, est…)' }, decl: 'irreg.' },
  { id: 'lv-et', lemma: 'et', gloss: { es: 'y', en: 'and' }, decl: 'conj.' },
  { id: 'lv-in', lemma: 'in + abl.', gloss: { es: 'en (lugar donde: in vīllā)', en: 'in (location: in vīllā)' }, decl: 'prep.' },
  { id: 'lv-ubi', lemma: 'ubi', gloss: { es: '¿dónde?', en: 'where?' }, decl: 'adv.' },
  { id: 'lv-marcus', lemma: 'Marcus, -ī (m.)', gloss: { es: 'nombre propio (voc.: Marce)', en: 'proper name (voc.: Marce)' }, decl: '2.ª' }
];

/* Complete morphological annotations for Module 1's 7-line continuous reading passage */
export const M1_READING = [
  {
    line: 1,
    translation: { es: 'Marcus es un buen siervo.', en: 'Marcus is a good servant.' },
    tokens: [
      { surface: 'Marcus', macrons: 'Mārcus', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de est', en: 'Subject of est' }, gloss: { es: 'Marcus', en: 'Marcus' }, note: { es: 'La terminación -us señala nominativo singular: quien realiza o porta el estado del verbo.', en: 'Ending -us marks nominative singular.' } },
      { surface: 'servus', macrons: 'servus', lemma: 'servus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Predicado nominal', en: 'Predicate nominative' }, gloss: { es: 'siervo, esclavo', en: 'servant, slave' }, note: { es: 'Con el verbo sum, el atributo concuerda en nominativo con el sujeto.', en: 'With sum, the predicate agrees in nominative with the subject.' } },
      { surface: 'bonus', macrons: 'bonus', lemma: 'bonus, -a, -um', pos: 'Adjetivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª (m.)', fn: { es: 'Modifica a servus', en: 'Modifies servus' }, gloss: { es: 'bueno', en: 'good' }, note: { es: 'Copia género (m.), número (sg.) y caso (nom.) de servus.', en: 'Agrees in gender, number, and case with servus.' } },
      { surface: 'est', macrons: 'est', lemma: 'sum, esse', pos: 'Verbo', caseName: '3.ª pers. pres. ind.', number: 'Singular', gender: '—', declension: 'Irregular', fn: { es: 'Verbo principal (cópula)', en: 'Main verb (copula)' }, gloss: { es: 'es / está', en: 'is' }, note: { es: 'Al ir con predicado nominal (servus bonus), significa «es».', en: 'With a predicate noun, means "is" (identity).' } }
    ],
    punctAfter: { 3: '.' }
  },
  {
    line: 2,
    translation: { es: 'El señor llama al siervo: «¡Marco!»', en: 'The master calls the servant: "Marcus!"' },
    tokens: [
      { surface: 'Dominus', macrons: 'Dominus', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de vocat', en: 'Subject of vocat' }, gloss: { es: 'el señor, amo', en: 'the master' }, note: { es: 'Sujeto que realiza la acción de llamar.', en: 'Agent performing the action.' } },
      { surface: 'servum', macrons: 'servum', lemma: 'servus, -ī', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo de vocat', en: 'Direct object of vocat' }, gloss: { es: 'al siervo', en: 'the servant' }, note: { es: 'La terminación -um pasa el sustantivo a acusativo singular: recibe la acción.', en: '-um marks accusative singular (direct object).' } },
      { surface: 'vocat', macrons: 'vocat', lemma: 'vocō, vocāre', pos: 'Verbo', caseName: '3.ª pers. pres. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'llama', en: 'calls' }, note: { es: 'La -t final indica 3.ª persona del singular.', en: 'Final -t indicates 3rd person singular.' } },
      { surface: 'Marce', macrons: 'Mārce', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Vocativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Llamada directa', en: 'Direct address' }, gloss: { es: '¡Marco!', en: 'Marcus!' }, note: { es: 'En 2.ª decl. singular, -us cambia a -e en vocativo (como dominus → domine).', en: 'In 2nd decl. singular, -us becomes -e in vocative (like domine).' } }
    ],
    punctAfter: { 2: ': «', 3: '!»' }
  },
  {
    line: 3,
    translation: { es: 'Marcus ve al señor.', en: 'Marcus sees the master.' },
    tokens: [
      { surface: 'Marcus', macrons: 'Mārcus', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de videt', en: 'Subject of videt' }, gloss: { es: 'Marcus', en: 'Marcus' }, note: { es: 'Nominativo: sujeto.', en: 'Nominative: subject.' } },
      { surface: 'dominum', macrons: 'dominum', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo de videt', en: 'Direct object of videt' }, gloss: { es: 'al señor', en: 'the master' }, note: { es: 'Observa el cambio -us → -um: ahora el señor es visto.', en: '-us → -um: now the master is the one being seen.' } },
      { surface: 'videt', macrons: 'videt', lemma: 'videō, vidēre', pos: 'Verbo', caseName: '3.ª pers. pres. ind. act.', number: 'Singular', gender: '—', declension: '2.ª conj.', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 've', en: 'sees' }, note: { es: 'Raíz de la 2.ª conjugación con -t final de 3.ª sg.', en: '2nd conjugation stem with -t (3rd sg.).' } }
    ],
    punctAfter: { 2: '.' }
  },
  {
    line: 4,
    translation: { es: 'La buena niña está en la casa de campo.', en: 'The good girl is in the country house.' },
    tokens: [
      { surface: 'Puella', macrons: 'Puella', lemma: 'puella, -ae', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Sujeto de est', en: 'Subject of est' }, gloss: { es: 'la niña', en: 'the girl' }, note: { es: 'Con -a breve (sin macrón) es nominativo o vocativo singular.', en: 'Short -a marks nominative or vocative singular.' } },
      { surface: 'bona', macrons: 'bona', lemma: 'bonus, -a, -um', pos: 'Adjetivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª (f.)', fn: { es: 'Modifica a puella', en: 'Modifies puella' }, gloss: { es: 'buena', en: 'good' }, note: { es: 'En femenino sigue la 1.ª declinación (-a).', en: 'Feminine form follows 1st declension (-a).' } },
      { surface: 'in', macrons: 'in', lemma: 'in', pos: 'Preposición', caseName: 'Rige ablativo', number: '—', gender: '—', declension: 'Prep.', fn: { es: 'Introduce lugar donde', en: 'Introduces location' }, gloss: { es: 'en', en: 'in' }, note: { es: 'in + ablativo = quietud (en); in + acusativo = movimiento (hacia dentro).', en: 'in + ablative = location; in + accusative = motion into.' } },
      { surface: 'villa', macrons: 'vīllā', lemma: 'vīlla, -ae', pos: 'Sustantivo', caseName: 'Ablativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Término de preposición', en: 'Object of preposition in' }, gloss: { es: 'la casa de campo', en: 'the villa' }, note: { es: 'La -ā larga (macrón) distingue ablativo sg. del nominativo puella.', en: 'Long -ā distinguishes ablative sg. from nominative.' } },
      { surface: 'est', macrons: 'est', lemma: 'sum, esse', pos: 'Verbo', caseName: '3.ª pers. pres. ind.', number: 'Singular', gender: '—', declension: 'Irregular', fn: { es: 'Verbo principal (lugar)', en: 'Main verb (location)' }, gloss: { es: 'está', en: 'is (located)' }, note: { es: 'Con complemento de lugar (in vīllā), sum significa «estar».', en: 'With a place phrase (in vīllā), sum denotes location.' } }
    ],
    punctAfter: { 4: '.' }
  },
  {
    line: 5,
    translation: { es: 'La niña: «Señor, ¿dónde está Marcus?»', en: 'The girl: "Master, where is Marcus?"' },
    tokens: [
      { surface: 'Puella', macrons: 'Puella', lemma: 'puella, -ae', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Hablante (elipsis de inquit)', en: 'Speaker (implied verb)' }, gloss: { es: 'la niña', en: 'the girl' }, note: { es: 'Nominativo que introduce la intervención directa.', en: 'Nominative introducing speech.' } },
      { surface: 'Domine', macrons: 'Domine', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Vocativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Apelación directa', en: 'Direct address' }, gloss: { es: 'señor', en: 'master' }, note: { es: 'Vocativo regular de dominus (-us → -e).', en: 'Regular vocative of dominus (-us → -e).' } },
      { surface: 'ubi', macrons: 'ubi', lemma: 'ubi', pos: 'Adverbio interrogativo', caseName: 'Invariable', number: '—', gender: '—', declension: 'Adv.', fn: { es: 'Abre pregunta de lugar', en: 'Opens location question' }, gloss: { es: '¿dónde?', en: 'where?' }, note: { es: 'Suele encabezar la frase interrogativa.', en: 'Usually opens the question.' } },
      { surface: 'est', macrons: 'est', lemma: 'sum, esse', pos: 'Verbo', caseName: '3.ª pers. pres. ind.', number: 'Singular', gender: '—', declension: 'Irregular', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'está', en: 'is' }, note: { es: 'En preguntas con ubi, suele seguir pegado al adverbio.', en: 'Often sits right after ubi in questions.' } },
      { surface: 'Marcus', macrons: 'Mārcus', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de est', en: 'Subject of est' }, gloss: { es: 'Marcus', en: 'Marcus' }, note: { es: 'Sujeto pospuesto.', en: 'Subject placed after verb.' } }
    ],
    punctAfter: { 0: ': «', 1: ',', 4: '?»' }
  },
  {
    line: 6,
    translation: { es: 'El señor: «Marcus está en la casa de campo, niña.»', en: 'The master: "Marcus is in the villa, girl."' },
    tokens: [
      { surface: 'Dominus', macrons: 'Dominus', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Hablante', en: 'Speaker' }, gloss: { es: 'el señor', en: 'the master' }, note: { es: 'Nominativo singular.', en: 'Nominative singular.' } },
      { surface: 'Marcus', macrons: 'Mārcus', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de est', en: 'Subject of est' }, gloss: { es: 'Marcus', en: 'Marcus' }, note: { es: 'Sujeto.', en: 'Subject.' } },
      { surface: 'in', macrons: 'in', lemma: 'in', pos: 'Preposición', caseName: 'Rige ablativo', number: '—', gender: '—', declension: 'Prep.', fn: { es: 'Lugar donde', en: 'Location' }, gloss: { es: 'en', en: 'in' }, note: { es: 'Rige vīllā en ablativo.', en: 'Governs vīllā in ablative.' } },
      { surface: 'villa', macrons: 'vīllā', lemma: 'vīlla, -ae', pos: 'Sustantivo', caseName: 'Ablativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Término de in', en: 'Object of in' }, gloss: { es: 'la casa de campo', en: 'the villa' }, note: { es: 'Ablativo singular (-ā larga).', en: 'Ablative singular (long -ā).' } },
      { surface: 'est', macrons: 'est', lemma: 'sum, esse', pos: 'Verbo', caseName: '3.ª pers. pres. ind.', number: 'Singular', gender: '—', declension: 'Irregular', fn: { es: 'Verbo principal', en: 'Main verb' }, gloss: { es: 'está', en: 'is' }, note: { es: 'Verbo en posición final.', en: 'Verb at clause end.' } },
      { surface: 'puella', macrons: 'puella', lemma: 'puella, -ae', pos: 'Sustantivo', caseName: 'Vocativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Apelación directa', en: 'Direct address' }, gloss: { es: 'niña', en: 'girl' }, note: { es: 'En 1.ª declinación, el vocativo coincide con el nominativo (puella).', en: 'In 1st declension, vocative matches nominative.' } }
    ],
    punctAfter: { 0: ': «', 4: ',', 5: '.»' }
  },
  {
    line: 7,
    translation: { es: 'La niña ve a Marcus y ama la rosa.', en: 'The girl sees Marcus and loves the rose.' },
    tokens: [
      { surface: 'Puella', macrons: 'Puella', lemma: 'puella, -ae', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Sujeto de videt y amat', en: 'Subject of videt and amat' }, gloss: { es: 'la niña', en: 'the girl' }, note: { es: 'Sujeto compartido por los dos verbos coordinados con et.', en: 'Shared subject of both verbs linked by et.' } },
      { surface: 'Marcum', macrons: 'Mārcum', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo de videt', en: 'Direct object of videt' }, gloss: { es: 'a Marcus', en: 'Marcus' }, note: { es: '¡Clave de la lectura! Ya no es sujeto (Marcus); la -um indica que recibe la acción de videt.', en: 'Reading key! No longer subject (Marcus); -um marks direct object of videt.' } },
      { surface: 'videt', macrons: 'videt', lemma: 'videō, vidēre', pos: 'Verbo', caseName: '3.ª pers. pres. ind. act.', number: 'Singular', gender: '—', declension: '2.ª conj.', fn: { es: 'Primer verbo', en: 'First verb' }, gloss: { es: 've', en: 'sees' }, note: { es: '3.ª persona singular.', en: '3rd person singular.' } },
      { surface: 'et', macrons: 'et', lemma: 'et', pos: 'Conjunción', caseName: 'Invariable', number: '—', gender: '—', declension: 'Conj.', fn: { es: 'Une dos predicados', en: 'Coordinates two clauses' }, gloss: { es: 'y', en: 'and' }, note: { es: 'Conjunción copulativa.', en: 'Coordinating conjunction.' } },
      { surface: 'rosam', macrons: 'rosam', lemma: 'rosa, -ae', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Objeto directo de amat', en: 'Direct object of amat' }, gloss: { es: 'la rosa', en: 'the rose' }, note: { es: 'Acusativo singular de 1.ª declinación (-am).', en: '1st declension accusative singular (-am).' } },
      { surface: 'amat', macrons: 'amat', lemma: 'amō, amāre', pos: 'Verbo', caseName: '3.ª pers. pres. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Segundo verbo', en: 'Second verb' }, gloss: { es: 'ama', en: 'loves' }, note: { es: '3.ª persona singular.', en: '3rd person singular.' } }
    ],
    punctAfter: { 5: '.' }
  }
];

export const M1_EXERCISES = [
  {
    id: 'm1e-1',
    type: 'choice',
    prompt: { es: '¿Cuál es el caso y número de «dominī» (2.ª decl.)?', en: 'What case and number can "dominī" (2nd decl.) be?' },
    options: [
      { id: 'a', label: { es: 'Solo genitivo singular', en: 'Only genitive singular' } },
      { id: 'b', label: { es: 'Genitivo singular O nominativo/vocativo plural', en: 'Genitive singular OR nominative/vocative plural' } },
      { id: 'c', label: { es: 'Acusativo plural', en: 'Accusative plural' } }
    ],
    answer: 'b',
    explain: {
      es: 'Correcto: dominī es ambiguo fuera de contexto; el verbo y la concordancia resuelven si significa «del señor» (gen. sg.) o «los señores» (nom./voc. pl.).',
      en: 'Correct: dominī is ambiguous in isolation; verb agreement resolves genitive singular vs nominative/vocative plural.'
    }
  },
  {
    id: 'm1e-2',
    type: 'choice',
    prompt: { es: 'En «Dominum Marcus videt», ¿quién ve a quién?', en: 'In "Dominum Marcus videt", who sees whom?' },
    options: [
      { id: 'a', label: { es: 'El señor ve a Marcus', en: 'The master sees Marcus' } },
      { id: 'b', label: { es: 'Marcus ve al señor', en: 'Marcus sees the master' } },
      { id: 'c', label: { es: 'No se puede saber', en: 'Impossible to tell' } }
    ],
    answer: 'b',
    explain: {
      es: 'El orden cambia el énfasis, pero la terminación manda: Marcus está en nominativo (-us = sujeto) y dominum en acusativo (-um = objeto directo).',
      en: 'Word order shifts emphasis, but endings rule: Marcus is nominative (subject) and dominum is accusative (object).'
    }
  },
  {
    id: 'm1e-3',
    type: 'input',
    prompt: { es: 'Completa con la forma de bonus, -a, -um: «puella ___ est»', en: 'Fill with the correct form of bonus, -a, -um: "puella ___ est"' },
    accepted: ['bona'],
    placeholder: 'bon…',
    explain: {
      es: 'puella es nominativo singular femenino, así que exige bona.',
      en: 'puella is nominative singular feminine, requiring bona.'
    }
  },
  {
    id: 'm1e-4',
    type: 'input',
    prompt: { es: 'Completa con la forma de bonus, -a, -um: «Dominum ___ video»', en: 'Fill with the correct form of bonus, -a, -um: "Dominum ___ video"' },
    accepted: ['bonum'],
    placeholder: 'bon…',
    explain: {
      es: 'Dominum es acusativo singular masculino, así que concuerda con bonum.',
      en: 'Dominum is accusative singular masculine, agreeing with bonum.'
    }
  },
  {
    id: 'm1e-5',
    type: 'input',
    prompt: { es: 'Escribe el vocativo singular de «dominus» (para llamarlo):', en: 'Type the vocative singular of "dominus":' },
    accepted: ['domine'],
    placeholder: 'domin…',
    explain: {
      es: 'Los sustantivos de 2.ª declinación en -us hacen el vocativo singular en -e: domine (como Marce).',
      en: '2nd declension -us nouns form the vocative singular in -e: domine (like Marce).'
    }
  },
  {
    id: 'm1e-6',
    type: 'choice',
    prompt: { es: 'Pregunta de lectura (línea 7): ¿En qué caso está «Marcum» y por qué cambió desde «Marcus»?', en: 'Reading check (line 7): What case is "Marcum" and why did it change from "Marcus"?' },
    options: [
      { id: 'a', label: { es: 'Ablativo singular (lugar)', en: 'Ablative singular (place)' } },
      { id: 'b', label: { es: 'Acusativo singular: ahora es el objeto directo de videt', en: 'Accusative singular: now direct object of videt' } },
      { id: 'c', label: { es: 'Vocativo singular (llamada)', en: 'Vocative singular (address)' } }
    ],
    answer: 'b',
    explain: {
      es: 'Exacto: en la línea 7 la niña (puella, nom.) ve a Marcus (Marcum, acusativo).',
      en: 'Exact: in line 7 the girl (puella, nom.) sees Marcus (Marcum, acc.).'
    }
  }
];

export const M2_RULES = [
  {
    id: 'm2-imp',
    title: { es: 'Imperfecto activo (-bā-)', en: 'Imperfect active (-bā-)' },
    body: {
      es: 'Expresa acción continua, habitual o descriptiva en el pasado («estaba / llevaba / solía»). En 3.ª singular termina en -bat (portābat) y en 3.ª plural en -bant. El verbo sum es irregular: eram, erās, erat, erāmus, erātis, erant.',
      en: 'Expresses ongoing, habitual, or descriptive past action ("was …ing / used to …"). 3rd sg. ends in -bat (portābat), 3rd pl. in -bant. Sum is irregular: eram, erās, erat, erāmus, erātis, erant.'
    }
  },
  {
    id: 'm2-perf',
    title: { es: 'Perfecto activo (-vī / -it)', en: 'Perfect active (-vī / -it)' },
    body: {
      es: 'Expresa acción puntual o completada («vio», «llamó», «alabó»). En 3.ª singular termina en -it (vīdit, clāmāvit, laudāvit) y en 3.ª plural en -ērunt. Fíjate en la cantidad vocálica de vīdit («vio») frente a videt («ve»).',
      en: 'Expresses completed or single past action ("saw", "shouted", "praised"). 3rd sg. ends in -it (vīdit, clāmāvit, laudāvit), 3rd pl. in -ērunt. Note vowel length in vīdit ("saw") vs videt ("sees").'
    }
  }
];

export const M2_READING = [
  {
    line: 1,
    translation: { es: 'El señor estaba en la casa de campo.', en: 'The master was in the country house.' },
    tokens: [
      { surface: 'Dominus', macrons: 'Dominus', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de erat', en: 'Subject of erat' }, gloss: { es: 'el señor', en: 'the master' }, note: { es: 'Nominativo singular de 2.ª declinación.', en: '2nd declension nominative singular.' } },
      { surface: 'in', macrons: 'in', lemma: 'in', pos: 'Preposición', caseName: 'Rige ablativo', number: '—', gender: '—', declension: 'Prep.', fn: { es: 'Lugar donde', en: 'Location' }, gloss: { es: 'en', en: 'in' }, note: { es: 'Con ablativo indica reposo o ubicación.', en: 'With ablative marks static location.' } },
      { surface: 'villa', macrons: 'vīllā', lemma: 'vīlla, -ae', pos: 'Sustantivo', caseName: 'Ablativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Término de in', en: 'Object of in' }, gloss: { es: 'la casa de campo', en: 'the villa' }, note: { es: 'Ablativo singular (-ā larga).', en: 'Ablative singular (long -ā).' } },
      { surface: 'erat', macrons: 'erat', lemma: 'sum, esse', pos: 'Verbo', caseName: '3.ª sg. imperf. ind.', number: 'Singular', gender: '—', declension: 'Irregular', fn: { es: 'Verbo principal (pasado descriptivo)', en: 'Main verb (imperfect)' }, gloss: { es: 'estaba / era', en: 'was' }, note: { es: 'Imperfecto de sum: describe dónde se hallaba el señor en ese momento.', en: 'Imperfect of sum: describes where the master was.' } }
    ],
    punctAfter: { 3: '.' }
  },
  {
    line: 2,
    translation: { es: 'El buen siervo llevaba la rosa.', en: 'The good servant was carrying the rose.' },
    tokens: [
      { surface: 'Servus', macrons: 'Servus', lemma: 'servus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de portābat', en: 'Subject of portābat' }, gloss: { es: 'el siervo', en: 'the servant' }, note: { es: 'Quien ejecuta la acción continua.', en: 'Agent of the ongoing action.' } },
      { surface: 'bonus', macrons: 'bonus', lemma: 'bonus, -a, -um', pos: 'Adjetivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª (m.)', fn: { es: 'Modifica a servus', en: 'Modifies servus' }, gloss: { es: 'bueno', en: 'good' }, note: { es: 'Concordancia en género, número y caso con servus.', en: 'Agrees with servus in G/N/C.' } },
      { surface: 'rosam', macrons: 'rosam', lemma: 'rosa, -ae', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Objeto directo', en: 'Direct object' }, gloss: { es: 'la rosa', en: 'the rose' }, note: { es: 'Acusativo singular (-am).', en: 'Accusative singular (-am).' } },
      { surface: 'portabat', macrons: 'portābat', lemma: 'portō, portāre', pos: 'Verbo', caseName: '3.ª sg. imperf. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Verbo principal (imperfecto)', en: 'Main verb (imperfect)' }, gloss: { es: 'llevaba', en: 'was carrying' }, note: { es: 'El infijo -bā- marca aspecto imperfectivo (acción en desarrollo).', en: 'Infix -bā- signals imperfective ongoing aspect.' } }
    ],
    punctAfter: { 3: '.' }
  },
  {
    line: 3,
    translation: { es: 'La niña vio a Marcus y gritó.', en: 'The girl saw Marcus and shouted.' },
    tokens: [
      { surface: 'Puella', macrons: 'Puella', lemma: 'puella, -ae', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Sujeto de vīdit y clāmāvit', en: 'Subject of vīdit and clāmāvit' }, gloss: { es: 'la niña', en: 'the girl' }, note: { es: 'Sujeto compartido por dos verbos en perfecto.', en: 'Shared subject of two perfect verbs.' } },
      { surface: 'Marcum', macrons: 'Mārcum', lemma: 'Marcus, -ī', pos: 'Sustantivo propio', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo de vīdit', en: 'Direct object of vīdit' }, gloss: { es: 'a Marcus', en: 'Marcus' }, note: { es: 'Acusativo singular (-um).', en: 'Accusative singular (-um).' } },
      { surface: 'vidit', macrons: 'vīdit', lemma: 'videō, vidēre', pos: 'Verbo', caseName: '3.ª sg. perf. ind. act.', number: 'Singular', gender: '—', declension: '2.ª conj.', fn: { es: 'Primer verbo (perfecto)', en: 'First verb (perfect)' }, gloss: { es: 'vio', en: 'saw' }, note: { es: 'Atención a la ī larga de vīdit (perfecto «vio») frente a videt (presente «ve»).', en: 'Notice long ī in vīdit ("saw") vs short i in videt ("sees").' } },
      { surface: 'et', macrons: 'et', lemma: 'et', pos: 'Conjunción', caseName: 'Invariable', number: '—', gender: '—', declension: 'Conj.', fn: { es: 'Coordina dos acciones', en: 'Links two verbs' }, gloss: { es: 'y', en: 'and' }, note: { es: 'Conjunción copulativa.', en: 'Coordinating conjunction.' } },
      { surface: 'clamavit', macrons: 'clāmāvit', lemma: 'clāmō, clāmāre', pos: 'Verbo', caseName: '3.ª sg. perf. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Segundo verbo (perfecto)', en: 'Second verb (perfect)' }, gloss: { es: 'gritó', en: 'shouted' }, note: { es: 'Marca -v- típica del perfecto regular en 1.ª conjugación (-āvit).', en: 'Classic 1st-conjugation perfect marker -v- (-āvit).' } }
    ],
    punctAfter: { 4: '.' }
  },
  {
    line: 4,
    translation: { es: 'El señor alabó al buen siervo.', en: 'The master praised the good servant.' },
    tokens: [
      { surface: 'Dominus', macrons: 'Dominus', lemma: 'dominus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de laudāvit', en: 'Subject of laudāvit' }, gloss: { es: 'el señor', en: 'the master' }, note: { es: 'Nominativo singular.', en: 'Nominative singular.' } },
      { surface: 'servum', macrons: 'servum', lemma: 'servus, -ī', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Objeto directo', en: 'Direct object' }, gloss: { es: 'al siervo', en: 'the servant' }, note: { es: 'Acusativo singular (-um).', en: 'Accusative singular (-um).' } },
      { surface: 'bonum', macrons: 'bonum', lemma: 'bonus, -a, -um', pos: 'Adjetivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª (m.)', fn: { es: 'Modifica a servum', en: 'Modifies servum' }, gloss: { es: 'buen / bueno', en: 'good' }, note: { es: 'Concuerda con servum en caso, género y número.', en: 'Agrees with servum.' } },
      { surface: 'laudavit', macrons: 'laudāvit', lemma: 'laudō, laudāre', pos: 'Verbo', caseName: '3.ª sg. perf. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Verbo principal (perfecto)', en: 'Main verb (perfect)' }, gloss: { es: 'alabó', en: 'praised' }, note: { es: 'Acción completada en el pasado (-āvit).', en: 'Completed past action (-āvit).' } }
    ],
    punctAfter: { 3: '.' }
  }
];

export const M2_EXERCISES = [
  {
    id: 'm2e-1',
    type: 'choice',
    prompt: { es: '¿Qué tiempo indica el infijo -bā- en «portābat»?', en: 'What tense does the infix -bā- signal in "portābat"?' },
    options: [
      { id: 'a', label: { es: 'Presente puntual', en: 'Simple present' } },
      { id: 'b', label: { es: 'Imperfecto (pasado continuo o habitual)', en: 'Imperfect (ongoing/habitual past)' } },
      { id: 'c', label: { es: 'Perfecto completado', en: 'Completed perfect' } }
    ],
    answer: 'b',
    explain: {
      es: 'Correcto: -bā- + -t forma la 3.ª singular del imperfecto indicativo activo («llevaba»).',
      en: 'Correct: -bā- + -t forms 3rd sg. imperfect indicative active ("was carrying").'
    }
  },
  {
    id: 'm2e-2',
    type: 'choice',
    prompt: { es: 'Contrasta «videt» vs «vīdit»: ¿qué significa «vīdit»?', en: 'Contrast "videt" vs "vīdit": what does "vīdit" mean?' },
    options: [
      { id: 'a', label: { es: 'Ve (presente)', en: 'Sees (present)' } },
      { id: 'b', label: { es: 'Vio (perfecto)', en: 'Saw (perfect)' } },
      { id: 'c', label: { es: 'Verá (futuro)', en: 'Will see (future)' } }
    ],
    answer: 'b',
    explain: {
      es: 'La raíz vīd- con vocal larga + -it forma el perfecto de videō («vio»).',
      en: 'Stem vīd- with long ī + -it forms the perfect of videō ("saw").'
    }
  },
  {
    id: 'm2e-3',
    type: 'input',
    prompt: { es: 'Escribe la 3.ª singular del imperfecto de «sum» (estaba / era):', en: 'Type the 3rd singular imperfect of "sum" (was):' },
    accepted: ['erat'],
    placeholder: 'er…',
    explain: {
      es: 'El imperfecto de sum es: eram, erās, erat, erāmus, erātis, erant.',
      en: 'Imperfect of sum: eram, erās, erat, erāmus, erātis, erant.'
    }
  },
  {
    id: 'm2e-4',
    type: 'input',
    prompt: { es: 'Completa la 3.ª sg. del perfecto de «laudō»: «Dominus servum ___»', en: 'Fill 3rd sg. perfect of "laudō": "Dominus servum ___"' },
    accepted: ['laudavit', 'laudāvit'],
    placeholder: 'laud…',
    explain: {
      es: '1.ª conjugación regular: raíz laudā- + -v- + -it → laudāvit.',
      en: 'Regular 1st conjugation: stem laudā- + -v- + -it → laudāvit.'
    }
  }
];

export const M2_VOCAB = [
  { id: 'lm2-porto', lemma: 'portō, portāre, portāvī', decl: '1.ª conj.', gloss: { es: 'llevar, transportar', en: 'to carry' } },
  { id: 'lm2-video', lemma: 'videō, vidēre, vīdī', decl: '2.ª conj.', gloss: { es: 'ver', en: 'to see' } },
  { id: 'lm2-clamo', lemma: 'clāmō, clāmāre, clāmāvī', decl: '1.ª conj.', gloss: { es: 'gritar, clamar', en: 'to shout' } },
  { id: 'lm2-laudo', lemma: 'laudō, laudāre, laudāvī', decl: '1.ª conj.', gloss: { es: 'alabar, elogiar', en: 'to praise' } },
  { id: 'lm2-sum-imp', lemma: 'sum / eram / erat', decl: 'Irreg.', gloss: { es: 'ser, estar (era / estaba)', en: 'to be (was)' } },
  { id: 'lm2-villa', lemma: 'vīlla, -ae', decl: '1.ª (f.)', gloss: { es: 'casa de campo', en: 'country house / villa' } },
  { id: 'lm2-servus', lemma: 'servus, -ī', decl: '2.ª (m.)', gloss: { es: 'siervo', en: 'servant' } },
  { id: 'lm2-dominus', lemma: 'dominus, -ī', decl: '2.ª (m.)', gloss: { es: 'señor / amo', en: 'master' } },
  { id: 'lm2-puella', lemma: 'puella, -ae', decl: '1.ª (f.)', gloss: { es: 'niña / muchacha', en: 'girl' } },
  { id: 'lm2-rosa', lemma: 'rosa, -ae', decl: '1.ª (f.)', gloss: { es: 'rosa', en: 'rose' } }
];

export const M3_RULES = [
  {
    id: 'm3-aci',
    title: { es: 'Infinitivo y oración AcI (Accusātīvus cum īnfīnītīvō)', en: 'Infinitive & AcI (Accusative + Infinitive)' },
    body: {
      es: 'Tras verbos de lengua, pensamiento o percepción (dīcō, respondeō, videō), el latín expresa el estilo indirecto poniendo el sujeto en ACUSATIVO y el verbo en INFINITIVO: «Lupus dīxit agnum aquam turbāre» (= El lobo dijo que el cordero enturbiaba el agua). Fuente: Allen & Greenough §§451–460.',
      en: 'After verbs of speaking, thinking, or perceiving (dīcō, respondeō, videō), Latin expresses indirect statement with subject in the ACCUSATIVE and verb in the INFINITIVE: "Lupus dīxit agnum aquam turbāre" (= The wolf said that the lamb was muddying the water). Source: Allen & Greenough §§451–460.'
    }
  },
  {
    id: 'm3-part',
    title: { es: 'Participios: presente (-ns/-ntis) y perfecto pasivo (-tus/-ta/-tum)', en: 'Participles: present (-ns/-ntis) & perfect passive (-tus/-ta/-tum)' },
    body: {
      es: 'El participio es un adjetivo verbal que concuerda en género, número y caso con su sustantivo. El presente activo indica simultaneidad (timēns = «temiendo / temeroso»); el perfecto pasivo indica anterioridad y voz pasiva (compulsī = «empujados / impulsados»). Fuente: Allen & Greenough §§488–497.',
      en: 'A participle is a verbal adjective agreeing in gender, number, and case with a noun. Present active signals simultaneous action (timēns = "fearing"); perfect passive signals prior passive action (compulsī = "driven / compelled"). Source: Allen & Greenough §§488–497.'
    }
  },
  {
    id: 'm3-sub',
    title: { es: 'Subordinadas y pluscuamperfecto (-erant)', en: 'Subordination & pluperfect (-erant)' },
    body: {
      es: 'En narración clásica, el pluscuamperfecto (vēnerant = «habían llegado») sitúa el trasfondo previo a los imperfectos y perfectos de la escena. Conjunciones como quod («porque») y cum («cuando / puesto que») articulan la causa y el tiempo.',
      en: 'In classical narrative, the pluperfect (vēnerant = "had come") sets prior background before imperfect and perfect main verbs. Conjunctions such as quod ("because") and cum ("when / since") link cause and time.'
    }
  }
];

export const M3_VOCAB = [
  { id: 'lm3-lupus', lemma: 'lupus, -ī', decl: '2.ª (m.)', gloss: { es: 'lobo', en: 'wolf' } },
  { id: 'lm3-agnus', lemma: 'agnus, -ī', decl: '2.ª (m.)', gloss: { es: 'cordero', en: 'lamb' } },
  { id: 'lm3-rivus', lemma: 'rīvus, -ī', decl: '2.ª (m.)', gloss: { es: 'arroyo, río pequeño', en: 'stream, brook' } },
  { id: 'lm3-aqua', lemma: 'aqua, -ae', decl: '1.ª (f.)', gloss: { es: 'agua', en: 'water' } },
  { id: 'lm3-sitis', lemma: 'sitis, -is', decl: '3.ª (f.)', gloss: { es: 'sed', en: 'thirst' } },
  { id: 'lm3-bibo', lemma: 'bibō, bibere, bibī', decl: '3.ª conj.', gloss: { es: 'beber', en: 'to drink' } },
  { id: 'lm3-sto', lemma: 'stō, stāre, stetī', decl: '1.ª conj.', gloss: { es: 'estar de pie / detenido', en: 'to stand' } },
  { id: 'lm3-dico', lemma: 'dīcō, dīcere, dīxī', decl: '3.ª conj.', gloss: { es: 'decir', en: 'to say' } },
  { id: 'lm3-respondeo', lemma: 'respondeō, respondēre, respondī', decl: '2.ª conj.', gloss: { es: 'responder', en: 'to reply' } },
  { id: 'lm3-turbo', lemma: 'turbō, turbāre, turbāvī', decl: '1.ª conj.', gloss: { es: 'enturbiar, agitar', en: 'to muddy / disturb' } },
  { id: 'lm3-timeo', lemma: 'timeō, timēre, timuī', decl: '2.ª conj.', gloss: { es: 'temer', en: 'to fear' } },
  { id: 'lm3-possum', lemma: 'possum, posse, potuī', decl: 'Irreg.', gloss: { es: 'poder', en: 'to be able' } }
];

export const M3_READING = [
  {
    line: 1,
    translation: { es: 'Un lobo y un cordero habían llegado al mismo arroyo, impulsados por la sed.', en: 'A wolf and a lamb had come to the same stream, driven by thirst.' },
    tokens: [
      { surface: 'Lupus', macrons: 'Lupus', lemma: 'lupus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto compuesto', en: 'Compound subject' }, gloss: { es: 'el lobo', en: 'the wolf' }, note: { es: 'Adaptación pedagógica de Fedro, Fábulas I.1.', en: 'Pedagogical adaptation of Phaedrus, Fabulae I.1.' } },
      { surface: 'et', macrons: 'et', lemma: 'et', pos: 'Conjunción', caseName: 'Invariable', number: '—', gender: '—', declension: 'Conj.', fn: { es: 'Coordina sujetos', en: 'Coordinates subjects' }, gloss: { es: 'y', en: 'and' }, note: { es: 'Conjunción copulativa.', en: 'Coordinating conjunction.' } },
      { surface: 'agnus', macrons: 'agnus', lemma: 'agnus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto compuesto', en: 'Compound subject' }, gloss: { es: 'el cordero', en: 'the lamb' }, note: { es: 'Junto con lupus forma sujeto plural para vēnerant.', en: 'Forms plural subject with lupus.' } },
      { surface: 'ad', macrons: 'ad', lemma: 'ad', pos: 'Preposición', caseName: 'Rige acusativo', number: '—', gender: '—', declension: 'Prep.', fn: { es: 'Dirección', en: 'Motion toward' }, gloss: { es: 'hacia / a', en: 'to / toward' }, note: { es: 'Rige acusativo de término (eundem rīvum).', en: 'Governs accusative.' } },
      { surface: 'eundem', macrons: 'eundem', lemma: 'īdem, eadem, idem', pos: 'Pronombre/Adj.', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: 'Pronominal', fn: { es: 'Determina a rīvum', en: 'Modifies rīvum' }, gloss: { es: 'el mismo', en: 'the same' }, note: { es: 'Asimilación -m + -dem → -ndem.', en: 'Assimilation -m + -dem → -ndem.' } },
      { surface: 'rivum', macrons: 'rīvum', lemma: 'rīvus, -ī', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Término de ad', en: 'Object of ad' }, gloss: { es: 'arroyo', en: 'stream' }, note: { es: 'Acusativo singular (-um).', en: 'Accusative singular (-um).' } },
      { surface: 'venerant', macrons: 'vēnerant', lemma: 'veniō, venīre, vēnī', pos: 'Verbo', caseName: '3.ª pl. pluscuamperf. ind. act.', number: 'Plural', gender: '—', declension: '4.ª conj.', fn: { es: 'Verbo principal (anterioridad)', en: 'Main verb (pluperfect)' }, gloss: { es: 'habían llegado', en: 'had come' }, note: { es: 'Raíz de perfecto vēn- + -erant (acción previa al relato).', en: 'Perfect stem vēn- + -erant (prior past).' } },
      { surface: 'siti', macrons: 'sitī', lemma: 'sitis, -is', pos: 'Sustantivo', caseName: 'Ablativo', number: 'Singular', gender: 'Femenino', declension: '3.ª (tema -i)', fn: { es: 'Ablativo de causa', en: 'Ablative of cause' }, gloss: { es: 'por la sed', en: 'by thirst' }, note: { es: 'Ablativo singular irregular en -ī de la 3.ª declinación.', en: '3rd-decl. i-stem ablative sg. in -ī.' } },
      { surface: 'compulsi', macrons: 'compulsī', lemma: 'compellō, compellere, compulī', pos: 'Participio', caseName: 'Nominativo', number: 'Plural', gender: 'Masculino', declension: 'Perf. pasivo (1.ª/2.ª)', fn: { es: 'Modifica a lupus et agnus', en: 'Modifies lupus et agnus' }, gloss: { es: 'impulsados', en: 'driven / compelled' }, note: { es: 'Participio perfecto pasivo (-sī) en concordancia con el sujeto compuesto.', en: 'Perfect passive participle agreeing with compound subject.' } }
    ],
    punctAfter: { 6: ',', 8: '.' }
  },
  {
    line: 2,
    translation: { es: 'El lobo estaba arriba; el cordero, en cambio, bebía agua más abajo.', en: 'The wolf was standing higher up; the lamb, however, was drinking water lower down.' },
    tokens: [
      { surface: 'Lupus', macrons: 'Lupus', lemma: 'lupus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de stābat', en: 'Subject of stābat' }, gloss: { es: 'el lobo', en: 'the wolf' }, note: { es: 'Sujeto de la primera cláusula.', en: 'Subject of first clause.' } },
      { surface: 'superior', macrons: 'superior', lemma: 'superior, -ius', pos: 'Adjetivo comp.', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '3.ª (comp.)', fn: { es: 'Predicativo del sujeto', en: 'Predicate adj.' }, gloss: { es: 'más arriba / superior', en: 'higher up' }, note: { es: 'Comparativo de posición (-ior).', en: 'Spatial comparative (-ior).' } },
      { surface: 'stabat', macrons: 'stābat', lemma: 'stō, stāre', pos: 'Verbo', caseName: '3.ª sg. imperf. ind. act.', number: 'Singular', gender: '—', declension: '1.ª conj.', fn: { es: 'Verbo descriptivo', en: 'Main verb (imperfect)' }, gloss: { es: 'estaba de pie', en: 'was standing' }, note: { es: 'Imperfecto (-bā-) para escena simultánea.', en: 'Imperfect (-bā-) paints background.' } },
      { surface: 'agnus', macrons: 'agnus', lemma: 'agnus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de bibēbat', en: 'Subject of bibēbat' }, gloss: { es: 'el cordero', en: 'the lamb' }, note: { es: 'Segundo sujeto en contraste.', en: 'Contrasted second subject.' } },
      { surface: 'autem', macrons: 'autem', lemma: 'autem', pos: 'Conjunción', caseName: 'Postpositiva', number: '—', gender: '—', declension: 'Conj.', fn: { es: 'Contraste suave', en: 'Mild contrast' }, gloss: { es: 'en cambio / por su parte', en: 'however' }, note: { es: 'Siempre ocupa el 2.º lugar de su cláusula.', en: 'Postpositive: stands second in its clause.' } },
      { surface: 'inferior', macrons: 'īnferior', lemma: 'īnferior, -ius', pos: 'Adjetivo comp.', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '3.ª (comp.)', fn: { es: 'Predicativo del sujeto', en: 'Predicate adj.' }, gloss: { es: 'más abajo / inferior', en: 'lower down' }, note: { es: 'Antónimo directo de superior.', en: 'Direct spatial antonym of superior.' } },
      { surface: 'aquam', macrons: 'aquam', lemma: 'aqua, -ae', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Objeto directo', en: 'Direct object' }, gloss: { es: 'agua', en: 'water' }, note: { es: 'Acusativo singular (-am).', en: 'Accusative singular (-am).' } },
      { surface: 'bibebat', macrons: 'bibēbat', lemma: 'bibō, bibere', pos: 'Verbo', caseName: '3.ª sg. imperf. ind. act.', number: 'Singular', gender: '—', declension: '3.ª conj.', fn: { es: 'Verbo principal', en: 'Main verb (imperfect)' }, gloss: { es: 'bebía', en: 'was drinking' }, note: { es: 'En 3.ª conj., el imperfecto toma -ēbat.', en: '3rd conj. imperfect takes -ēbat.' } }
    ],
    punctAfter: { 2: ',', 7: '.' }
  },
  {
    line: 3,
    translation: { es: 'El lobo dijo que el cordero le enturbiaba el agua.', en: 'The wolf said that the lamb was muddying the water for him.' },
    tokens: [
      { surface: 'Lupus', macrons: 'Lupus', lemma: 'lupus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de dīxit', en: 'Subject of dīxit' }, gloss: { es: 'el lobo', en: 'the wolf' }, note: { es: 'Quien introduce el estilo indirecto.', en: 'Speaker introducing indirect statement.' } },
      { surface: 'dixit', macrons: 'dīxit', lemma: 'dīcō, dīcere, dīxī', pos: 'Verbo', caseName: '3.ª sg. perf. ind. act.', number: 'Singular', gender: '—', declension: '3.ª conj.', fn: { es: 'Verbo de lengua (rige AcI)', en: 'Verb of speaking (takes AcI)' }, gloss: { es: 'dijo', en: 'said' }, note: { es: 'Perfecto sigmático (dīc- + -s- → dīx-). Introduce acusativo + infinitivo.', en: 'Sigmatic perfect introducing AcI clause.' } },
      { surface: 'agnum', macrons: 'agnum', lemma: 'agnus, -ī', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto del infinitivo (AcI)', en: 'Subject of infinitive (AcI)' }, gloss: { es: 'que el cordero…', en: 'that the lamb…' }, note: { es: '¡Clave del AcI! Es acusativo pero funciona como sujeto de turbāre.', en: 'Key AcI rule: accusative acts as subject of turbāre.' } },
      { surface: 'aquam', macrons: 'aquam', lemma: 'aqua, -ae', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Objeto directo de turbāre', en: 'Direct object of turbāre' }, gloss: { es: 'el agua', en: 'the water' }, note: { es: 'No confundir con el sujeto agnum: el sentido y el verbo deciden cuál actúa.', en: 'Context and semantics distinguish object aquam from AcI subject agnum.' } },
      { surface: 'sibi', macrons: 'sibi', lemma: 'suī, sibi, sē', pos: 'Pronombre refl.', caseName: 'Dativo', number: 'Singular', gender: '—', declension: 'Reflexivo', fn: { es: 'Dativo de desventaja', en: 'Dative of disadvantage' }, gloss: { es: 'para él (el lobo)', en: 'for him (the wolf)' }, note: { es: 'Reflexivo indirecto: remite al sujeto principal (lupus).', en: 'Indirect reflexive referring back to lupus.' } },
      { surface: 'turbare', macrons: 'turbāre', lemma: 'turbō, turbāre', pos: 'Infinitivo', caseName: 'Presente activo', number: '—', gender: '—', declension: '1.ª conj.', fn: { es: 'Verbo de la cláusula AcI', en: 'AcI clause verb' }, gloss: { es: 'enturbiaba / enturbiar', en: 'was muddying' }, note: { es: 'Infinitivo presente = tiempo simultáneo al verbo principal dīxit.', en: 'Present infinitive = simultaneous with dīxit.' } }
    ],
    punctAfter: { 5: '.' }
  },
  {
    line: 4,
    translation: { es: 'El cordero, temiendo, respondió que él no podía enturbiar el agua.', en: 'The lamb, fearing, replied that he could not muddy the water.' },
    tokens: [
      { surface: 'Agnus', macrons: 'Agnus', lemma: 'agnus, -ī', pos: 'Sustantivo', caseName: 'Nominativo', number: 'Singular', gender: 'Masculino', declension: '2.ª', fn: { es: 'Sujeto de respondit', en: 'Subject of respondit' }, gloss: { es: 'el cordero', en: 'the lamb' }, note: { es: 'Sujeto principal.', en: 'Main subject.' } },
      { surface: 'timens', macrons: 'timēns', lemma: 'timeō, timēre', pos: 'Participio', caseName: 'Nominativo', number: 'Singular', gender: 'Masc./Fem.', declension: 'Pres. act. (3.ª)', fn: { es: 'Participio concertado con agnus', en: 'Participle modifying agnus' }, gloss: { es: 'temiendo / asustado', en: 'fearing' }, note: { es: 'Participio presente activo (-ns): acción simultánea a respondit.', en: 'Present active participle (-ns): simultaneous with respondit.' } },
      { surface: 'respondit', macrons: 'respondit', lemma: 'respondeō, respondēre', pos: 'Verbo', caseName: '3.ª sg. perf. ind. act.', number: 'Singular', gender: '—', declension: '2.ª conj.', fn: { es: 'Verbo principal (rige AcI)', en: 'Main verb (takes AcI)' }, gloss: { es: 'respondió', en: 'replied' }, note: { es: 'Introduce la segunda oración de acusativo + infinitivo.', en: 'Introduces second AcI indirect statement.' } },
      { surface: 'se', macrons: 'sē', lemma: 'suī, sibi, sē', pos: 'Pronombre refl.', caseName: 'Acusativo', number: 'Singular', gender: '—', declension: 'Reflexivo', fn: { es: 'Sujeto del infinitivo posse', en: 'Subject of posse (AcI)' }, gloss: { es: 'que él (mismo)', en: 'that he himself' }, note: { es: 'Acusativo reflexivo: remite a agnus.', en: 'Reflexive accusative pointing to agnus.' } },
      { surface: 'aquam', macrons: 'aquam', lemma: 'aqua, -ae', pos: 'Sustantivo', caseName: 'Acusativo', number: 'Singular', gender: 'Femenino', declension: '1.ª', fn: { es: 'Objeto directo de turbāre', en: 'Direct object of turbāre' }, gloss: { es: 'el agua', en: 'the water' }, note: { es: 'Complemento directo del infinitivo complementario.', en: 'Direct object of complementary infinitive.' } },
      { surface: 'turbare', macrons: 'turbāre', lemma: 'turbō, turbāre', pos: 'Infinitivo', caseName: 'Presente activo', number: '—', gender: '—', declension: '1.ª conj.', fn: { es: 'Infinitivo complementario', en: 'Complementary infinitive' }, gloss: { es: 'enturbiar', en: 'to muddy' }, note: { es: 'Complementa a posse.', en: 'Completes posse.' } },
      { surface: 'non', macrons: 'nōn', lemma: 'nōn', pos: 'Adverbio', caseName: 'Negación', number: '—', gender: '—', declension: 'Adv.', fn: { es: 'Niega el verbo posse', en: 'Negates posse' }, gloss: { es: 'no', en: 'not' }, note: { es: 'Colocado justo delante del verbo que niega.', en: 'Placed immediately before the negated verb.' } },
      { surface: 'posse', macrons: 'posse', lemma: 'possum, posse', pos: 'Infinitivo', caseName: 'Presente activo', number: '—', gender: '—', declension: 'Irregular', fn: { es: 'Verbo de la cláusula AcI', en: 'AcI clause verb' }, gloss: { es: 'podía / poder', en: 'could / to be able' }, note: { es: 'Infinitivo irregular de possum (pot- + esse → posse).', en: 'Irregular infinitive of possum.' } }
    ],
    punctAfter: { 7: '.' }
  }
];

export const M3_EXERCISES = [
  {
    id: 'm3e-1',
    type: 'choice',
    prompt: { es: 'En la línea 1 («sitī compulsī»), ¿qué forma verbal es «compulsī»?', en: 'In line 1 ("sitī compulsī"), what verbal form is "compulsī"?' },
    options: [
      { id: 'a', label: { es: 'Participio perfecto pasivo (nom. pl. m.)', en: 'Perfect passive participle (nom. pl. m.)' } },
      { id: 'b', label: { es: 'Infinitivo presente activo', en: 'Present active infinitive' } },
      { id: 'c', label: { es: 'Imperfecto de indicativo', en: 'Imperfect indicative' } }
    ],
    answer: 'a',
    explain: {
      es: 'Correcto: compulsī concuerda con «lupus et agnus» («impulsados por la sed»).',
      en: 'Correct: compulsī agrees with "lupus et agnus" ("driven by thirst").'
    }
  },
  {
    id: 'm3e-2',
    type: 'choice',
    prompt: { es: 'En «Lupus dīxit agnum aquam sibi turbāre», ¿qué función cumple «agnum»?', en: 'In "Lupus dīxit agnum aquam sibi turbāre", what role does "agnum" play?' },
    options: [
      { id: 'a', label: { es: 'Objeto directo de dīxit', en: 'Direct object of dīxit' } },
      { id: 'b', label: { es: 'Sujeto en acusativo del infinitivo turbāre (AcI)', en: 'Accusative subject of infinitive turbāre (AcI)' } },
      { id: 'c', label: { es: 'Ablativo de causa', en: 'Ablative of cause' } }
    ],
    answer: 'b',
    explain: {
      es: 'Exacto: en la construcción AcI (dīxit + acusativo + infinitivo), agnum es el sujeto de la acción turbāre.',
      en: 'Exact: in an AcI clause (dīxit + accusative + infinitive), agnum is the subject of turbāre.'
    }
  },
  {
    id: 'm3e-3',
    type: 'choice',
    prompt: { es: '¿Qué tipo de participio es «timēns» (línea 4)?', en: 'What kind of participle is "timēns" (line 4)?' },
    options: [
      { id: 'a', label: { es: 'Participio de presente activo («temiendo»)', en: 'Present active participle ("fearing")' } },
      { id: 'b', label: { es: 'Participio perfecto pasivo («temido»)', en: 'Perfect passive participle ("feared")' } },
      { id: 'c', label: { es: 'Pluscuamperfecto', en: 'Pluperfect' } }
    ],
    answer: 'a',
    explain: {
      es: 'El sufijo -ns/-ntis identifica al participio de presente activo (simultáneo a respondit).',
      en: 'The suffix -ns/-ntis identifies the present active participle (simultaneous with respondit).'
    }
  },
  {
    id: 'm3e-4',
    type: 'input',
    prompt: { es: 'Escribe el infinitivo irregular de «possum» que cierra la línea 4:', en: 'Type the irregular infinitive of "possum" ending line 4:' },
    accepted: ['posse'],
    placeholder: 'pos…',
    explain: {
      es: 'Correcto: posse (de pot- + esse) es el infinitivo presente irregular de possum («poder»).',
      en: 'Correct: posse (pot- + esse) is the irregular present infinitive of possum ("to be able").'
    }
  }
];

export const M2_M3_ROADMAP = [
  {
    code: 'Siguiente cohorte · Griego antiguo M0–1',
    title: { es: 'Alfabeto ático, espíritus y lector clic-por-palabra', en: 'Attic alphabet, breathings & click-by-word reader' },
    desc: { es: 'Ya disponible en la pestaña Griego M0–1 aquí mismo: 4 líneas graduadas en politónico, transliteración, ejercicios y tutor.', en: 'Now available in the Greek M0–1 tab right here: 4 graded polytonic lines, transliteration, drills, and tutor.' }
  },
  {
    code: 'Lecturas continuas',
    title: { es: 'Fedro, Eutropio y comparación con el griego', en: 'Phaedrus, Eutropius & comparative Greek reading' },
    desc: { es: 'Explora el Módulo 3 (adaptación de Fedro I.1, AcI y participios) y prepara tu lectura con el Comparador del Taller.', en: 'Explore Module 3 (adapted Phaedrus I.1, AcI & participles) and compare paradigms in the Workbench.' }
  }
];
