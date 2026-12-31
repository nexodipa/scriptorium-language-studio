/* Scriptorium PWA — 7-Script Philological Dataset (H00 Free + H01–H06 Pro with Free Previews) */
/* Every entry upholds Scriptorium's core ethos: sources cited, reconstructions & conventions explicitly flagged. */

export const SCRIPTS = [
  {
    id: 'H00',
    slug: 'egyptian',
    fontClass: 'script-hiero',
    dir: 'ltr',
    isFree: true,
    previewCount: 24,
    priceUsd: 0,
    title: { es: 'Egipcio medio', en: 'Middle Egyptian' },
    subtitle: { es: '24 signos uniliterales', en: '24 uniliteral signs' },
    description: {
      es: 'El conjunto de signos fonéticos de una sola consonante del egipcio clásico (sistema Gardiner). No es un alfabeto moderno: en los textos reales coexisten con biliterales, triliterales y determinativos.',
      en: 'The single-consonant phonetic signs of Classical Middle Egyptian (Gardiner list). Not a modern alphabet: in real texts they mix with biliterals, triliterals, and determinatives.'
    },
    sources: [
      'A. H. Gardiner, Egyptian Grammar (3.ª ed., 1957), §27.',
      'J. P. Allen, Middle Egyptian: An Introduction to the Language and Culture of Hieroglyphs (3.ª ed., 2014).'
    ],
    pdfEs: '../downloads/Scriptorium_Egipcio_24_signos_uniliterales_ES.pdf',
    pdfEn: '../downloads/Scriptorium_Egyptian_24_uniliteral_signs_EN.pdf',
    examples: [
      { glyph: '𓋹𓍑𓋴', translit: 'ꜥnḫ wḏꜣ snb', meaning: { es: '«Vida, prosperidad, salud» (fórmula votiva tras nombres reales)', en: '"Life, prosperity, health" (formula following royal names)' }, source: 'Gardiner (1957), §55', disputed: false },
      { glyph: '𓇳𓄟𓋴𓋴', translit: 'rꜥ-ms-sw (Ramsés)', meaning: { es: '«Ra lo ha engendrado» (cartucho/nombre real)', en: '"Ra has fashioned him" (royal name)' }, source: 'Allen (2014), §12', disputed: true },
      { glyph: '𓅓 𓂋𓈖', translit: 'm rn', meaning: { es: '«En el nombre» (preposición uniliteral m + r + n)', en: '"In the name" (uniliteral m + r + n)' }, source: 'Gardiner (1957), §27', disputed: false }
    ],
    items: [
      { id: 'eg-g1', code: 'G1', glyph: '𓄿', translit: 'ꜣ', ipa: '/ʔ/ ~ /ʁ/', conv: 'a', label: { es: 'Buitre egipcio (aleph)', en: 'Egyptian vulture (aleph)' }, group: 'Uniliteral', disputed: true, note: { es: 'Convención egiptológica: suele leerse como vocal «a» para pronunciar en clase, pero históricamente era consonante (oclusiva glotal o vibrante/uvular en egipcio medio).', en: 'Egyptological convention: conventionally sounded as "a" for classroom reading, but historically a consonant (glottal stop or uvular/liquid in Middle Egyptian).' } },
      { id: 'eg-m17', code: 'M17', glyph: '𓇋', translit: 'j / i', ipa: '/j/ o /ʔ/', conv: 'i / y', label: { es: 'Caño en flor (yod)', en: 'Flowering reed (yod)' }, group: 'Uniliteral', disputed: true, note: { es: 'En posición inicial puede representar un ataque glotal vocálico o semivocal /j/; la vocalización real varía según época y dialecto.', en: 'Initially may represent a vocalic onset or glide /j/; actual vocalization varies across periods and dialects.' } },
      { id: 'eg-d36', code: 'D36', glyph: '𓂝', translit: 'ꜥ', ipa: '/ʕ/', conv: 'a (ayin)', label: { es: 'Antebrazo (ayin)', en: 'Forearm (ayin)' }, group: 'Uniliteral', disputed: true, note: { es: 'Fricativa faringea sonora (como ع árabe o ע hebrea clásica). Por convención académica se vocaliza «a» en español/inglés.', en: 'Voiced pharyngeal fricative (like Arabic ع). Conventionally vocalized as "a" in Egyptological reading.' } },
      { id: 'eg-g43', code: 'G43', glyph: '𓅱', translit: 'w', ipa: '/w/', conv: 'w / u', label: { es: 'Polluelo de codorniz', en: 'Quail chick' }, group: 'Uniliteral', disputed: false, note: { es: 'Semivocal bilabial; suele sonar como «u» breve cuando se lee por convención moderna.', en: 'Bilabial glide; conventionally read as "w" or "u".' } },
      { id: 'eg-d58', code: 'D58', glyph: '𓃀', translit: 'b', ipa: '/b/', conv: 'b', label: { es: 'Pie', en: 'Foot' }, group: 'Uniliteral', disputed: false, note: { es: 'Consonante bilabial sonora estable a lo largo del egipcio clásico.', en: 'Stable voiced bilabial stop across Classical Egyptian.' } },
      { id: 'eg-q3', code: 'Q3', glyph: '𓊪', translit: 'p', ipa: '/p/', conv: 'p', label: { es: 'Taburete / estera de junco', en: 'Stool / reed mat' }, group: 'Uniliteral', disputed: false, note: { es: 'Oclusiva bilabial sorda.', en: 'Voiceless bilabial stop.' } },
      { id: 'eg-i9', code: 'I9', glyph: '𓆑', translit: 'f', ipa: '/f/', conv: 'f', label: { es: 'Víbora cornuda', en: 'Horned viper' }, group: 'Uniliteral', disputed: false, note: { es: 'Muy frecuente como pronombre sufijo de 3.ª persona masculina singular (-f, «su / él»).', en: 'Very frequent as the 3rd-person masculine singular suffix pronoun (-f, "his / he").' } },
      { id: 'eg-g17', code: 'G17', glyph: '𓅓', translit: 'm', ipa: '/m/', conv: 'm', label: { es: 'Búho / lechuza', en: 'Owl' }, group: 'Uniliteral', disputed: false, note: { es: 'También funciona como preposición muy frecuente («en», «con», «como»).', en: 'Also serves as a high-frequency preposition ("in", "with", "as").' } },
      { id: 'eg-n35', code: 'N35', glyph: '𓈖', translit: 'n', ipa: '/n/', conv: 'n', label: { es: 'Onda de agua', en: 'Water ripple' }, group: 'Uniliteral', disputed: false, note: { es: 'También se usa como preposición («a», «para») y marca de pasado (-n).', en: 'Also serves as preposition ("to", "for") and past marker (-n).' } },
      { id: 'eg-d21', code: 'D21', glyph: '𓂋', translit: 'r', ipa: '/r/ ~ /ɾ/', conv: 'r', label: { es: 'Boca', en: 'Mouth' }, group: 'Uniliteral', disputed: false, note: { es: 'Además de consonante /r/, funciona como preposición («hacia», «contra», «en»).', en: 'Besides /r/, acts as preposition ("toward", "against", "at").' } },
      { id: 'eg-o4', code: 'O4', glyph: '𓉔', translit: 'h', ipa: '/h/', conv: 'h', label: { es: 'Refugio de cañas', en: 'Reed shelter' }, group: 'Uniliteral', disputed: false, note: { es: 'Aspiración glotal suave (como h inglesa). No confundir con ḥ (V28), más enfática.', en: 'Soft glottal fricative (like English h). Distinct from emphatic ḥ (V28).' } },
      { id: 'eg-v28', code: 'V28', glyph: '𓎛', translit: 'ḥ', ipa: '/ħ/', conv: 'h (faringea)', label: { es: 'Mecha de lino retorcida', en: 'Twisted flax wick' }, group: 'Uniliteral', disputed: true, note: { es: 'Fricativa faringea sorda (como ح árabe). En lectura escolar suele confundirse con h, pero en egipcio eran fonemas distintos.', en: 'Voiceless pharyngeal fricative (like Arabic ح). Often leveled in classroom reading, but distinct in Egyptian.' } },
      { id: 'eg-aa1', code: 'Aa1', glyph: '𓐍', translit: 'ḫ', ipa: '/x/', conv: 'kh', label: { es: 'Tamiz / placenta (objeto discutido)', en: 'Sieve / placenta (depiction debated)' }, group: 'Uniliteral', disputed: true, note: { es: 'Tanto la identificación exacta del objeto representado como su evolución fonética frente a ẖ (F32) se debaten en la bibliografía (Allen 2014).', en: 'Both the exact depicted object and its precise phonetic boundary with ẖ (F32) are discussed in specialist literature.' } },
      { id: 'eg-f32', code: 'F32', glyph: '𓄡', translit: 'ẖ', ipa: '/ç/ o /xʲ/', conv: 'kh (palatal)', label: { es: 'Vientre animal con mamas y cola', en: 'Animal belly with teats and tail' }, group: 'Uniliteral', disputed: true, note: { es: 'Consonante velar/palatal más anterior que ḫ (Aa1). Su timbre exacto es reconstruido por comparación afroasiática.', en: 'Fronted velar/palatal fricative distinct from ḫ (Aa1); exact quality reconstructed via Afroasiatic comparison.' } },
      { id: 'eg-o34', code: 'O34', glyph: '𓊃', translit: 'z / s', ipa: '/z/ → /s/', conv: 's / z', label: { es: 'Cerrojo de puerta', en: 'Door bolt' }, group: 'Uniliteral', disputed: true, note: { es: 'En egipcio antiguo se distinguía de S29 (s), pero en egipcio medio ambos sonidos convergieron en /s/. Por eso verás manuales que escriben z y otros s.', en: 'Distinct from S29 (s) in Old Egyptian, merged into /s/ in Middle Egyptian. Manuals vary between transliterating z or s.' } },
      { id: 'eg-s29', code: 'S29', glyph: '𓋴', translit: 's', ipa: '/s/', conv: 's', label: { es: 'Paño doblado', en: 'Folded cloth' }, group: 'Uniliteral', disputed: false, note: { es: 'Fricativa alveolar sorda. En egipcio medio se intercambia a menudo con O34 (𓊃).', en: 'Voiceless alveolar fricative; often alternates with O34 (𓊃) in Middle Egyptian.' } },
      { id: 'eg-n37', code: 'N37', glyph: '𓈙', translit: 'š', ipa: '/ʃ/', conv: 'sh', label: { es: 'Estanque / piscina', en: 'Pool' }, group: 'Uniliteral', disputed: false, note: { es: 'Fricativa postalveolar sorda, similar a «sh» en inglés.', en: 'Voiceless postalveolar fricative, like English "sh".' } },
      { id: 'eg-n29', code: 'N29', glyph: '𓈎', translit: 'q / ḳ', ipa: '/q/', conv: 'k / q', label: { es: 'Ladera de colina', en: 'Hill slope' }, group: 'Uniliteral', disputed: true, note: { es: 'Oclusiva uvular o eyectiva/enfática (transliterada q en unos manuales y ḳ en otros). Su realización exacta (eyectiva vs faringealizada) sigue discutiéndose.', en: 'Uvular or emphatic/ejective stop (transliterated q or ḳ); exact articulation (ejective vs pharyngealized) remains debated.' } },
      { id: 'eg-v31', code: 'V31', glyph: '𓎡', translit: 'k', ipa: '/k/', conv: 'k', label: { es: 'Cesta con asa', en: 'Basket with handle' }, group: 'Uniliteral', disputed: false, note: { es: 'También muy común como pronombre sufijo de 2.ª persona masculina singular (-k, «tu / tú»).', en: 'Very common as the 2nd-person masculine singular suffix pronoun (-k, "your / you").' } },
      { id: 'eg-w11', code: 'W11', glyph: '𓎼', translit: 'g', ipa: '/ɡ/', conv: 'g', label: { es: 'Soporte de vasija', en: 'Jar stand' }, group: 'Uniliteral', disputed: false, note: { es: 'Oclusiva velar sonora (como «g» en «gato»).', en: 'Voiced velar stop (as in English "go").' } },
      { id: 'eg-x1', code: 'X1', glyph: '𓏏', translit: 't', ipa: '/t/', conv: 't', label: { es: 'Hogaza de pan', en: 'Bread loaf' }, group: 'Uniliteral', disputed: false, note: { es: 'Marca típica del género femenino en sustantivos y adjetivos (ej. nfr.t, «buena»).', en: 'Typical marker of feminine gender on nouns and adjectives (e.g., nfr.t, "good").' } },
      { id: 'eg-v13', code: 'V13', glyph: '𓍿', translit: 'ṯ', ipa: '/c/ ~ /tʃ/', conv: 'tch / tj', label: { es: 'Cuerda para atar ganado', en: 'Tethering rope' }, group: 'Uniliteral', disputed: true, note: { es: 'Oclusiva palatal o africada postalveolar; suele pronunciarse «ch» (tj) por convención, y más tarde evolucionó hacia /t/.', en: 'Palatal stop or affricate conventionally read as "tj/ch"; later merged toward /t/.' } },
      { id: 'eg-d46', code: 'D46', glyph: '𓂧', translit: 'd', ipa: '/d/ o /tʼ/', conv: 'd', label: { es: 'Mano', en: 'Hand' }, group: 'Uniliteral', disputed: true, note: { es: 'La lectura tradicional da /d/, aunque varios lingüistas (Allen, Loprieno) proponen que era una oclusiva alveolar glotalizada / eyectiva.', en: 'Traditionally read /d/, though specialists (Allen, Loprieno) reconstruct a glottalized/ejective coronal stop.' } },
      { id: 'eg-i10', code: 'I10', glyph: '𓆓', translit: 'ḏ', ipa: '/ɟ/ ~ /dʒ/', conv: 'dj', label: { es: 'Cobra', en: 'Cobra' }, group: 'Uniliteral', disputed: true, note: { es: 'Correspondencia sonora/enfática de ṯ; convencionalmente se pronuncia «dj». Como logograma aparece en ḏd («decir»).', en: 'Counterpart of ṯ, conventionally read "dj". Frequent in ḏd ("to speak / say").' } }
    ]
  },
  {
    id: 'H01',
    slug: 'latin',
    fontClass: 'script-latin',
    dir: 'ltr',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Latín clásico', en: 'Classical Latin' },
    subtitle: { es: 'Casos, paradigmas y pronunciación restituida', en: 'Cases, paradigms & restored pronunciation' },
    description: {
      es: 'Referencia compacta de los 6 casos, la pronunciación clásica restituida (siglo I a. C.), terminaciones de declinaciones y el verbo sum.',
      en: 'Compact reference to the 6 cases, restored classical pronunciation (1st c. BCE), declension endings, and the verb sum.'
    },
    sources: [
      'J. B. Greenough et al., Allen and Greenough’s New Latin Grammar (1903).',
      'W. S. Allen, Vox Latina: A Guide to the Pronunciation of Classical Latin (2.ª ed., 1978).'
    ],
    examples: [
      { glyph: 'SPQR', translit: 'Senātus Populusque Rōmānus', meaning: { es: '«El Senado y el pueblo romano» (sigla epigráfica oficial)', en: '"The Senate and the Roman People" (epigraphic motto)' }, source: 'Inscripciones republicanas / CIL', disputed: false },
      { glyph: 'FESTĪNĀ LENTĒ', translit: 'festīnā lentē', meaning: { es: '«Apresúrate despacio» (imperativo + adverbio)', en: '"Make haste slowly" (imperative + adverb)' }, source: 'Suetonio, Augusto 25', disputed: false }
    ],
    items: [
      { id: 'la-nom', code: 'CASO 1', glyph: 'NOM', translit: '-a / -us / -ī', ipa: 'sujeto', conv: 'puella / dominus', label: { es: 'Nominativo (sujeto)', en: 'Nominative (subject)' }, group: 'Casos', disputed: false, note: { es: 'Marca al sujeto y el predicado nominal (ej. Marcus puer est).', en: 'Marks the subject and predicate nominative (e.g., Marcus puer est).' } },
      { id: 'la-gen', code: 'CASO 2', glyph: 'GEN', translit: '-ae / -ī / -ārum', ipa: 'de…', conv: 'puellae / dominī', label: { es: 'Genitivo (posesión)', en: 'Genitive (possession)' }, group: 'Casos', disputed: false, note: { es: 'Identifica la declinación en el diccionario (puella, -ae = 1.ª; dominus, -ī = 2.ª).', en: 'Dictionary genitive identifies the declension (puella, -ae = 1st; dominus, -ī = 2nd).' } },
      { id: 'la-dat', code: 'CASO 3', glyph: 'DAT', translit: '-ae / -ō / -īs', ipa: 'a / para…', conv: 'puellae / dominō', label: { es: 'Dativo (destinatario)', en: 'Dative (recipient)' }, group: 'Casos', disputed: false, note: { es: 'Objeto indirecto o beneficiario. Comparte forma con Gen. sg. en 1.ª decl.', en: 'Indirect object or beneficiary. Shares form with Gen. sg. in 1st declension.' } },
      { id: 'la-acc', code: 'CASO 4', glyph: 'ACC', translit: '-am / -um / -ās / -ōs', ipa: 'obj. directo', conv: 'puellam / dominum', label: { es: 'Acusativo (objeto directo)', en: 'Accusative (direct object)' }, group: 'Casos', disputed: false, note: { es: 'Objeto directo y dirección con in + Ac. (hacia dentro de). En sg. casi siempre acaba en -m.', en: 'Direct object and motion toward with in + Acc. Singular usually ends in -m.' } },
      { id: 'la-abl', code: 'CASO 5', glyph: 'ABL', translit: '-ā / -ō / -īs', ipa: 'en / con / por', conv: 'puellā / dominō', label: { es: 'Ablativo (circunstancia)', en: 'Ablative (circumstance)' }, group: 'Casos', disputed: false, note: { es: 'Expresa lugar donde (in villā), medio, compañía y separación. En 1.ª sg. la -ā es larga.', en: 'Place where (in villā), means, accompaniment, separation. 1st sg. -ā is long.' } },
      { id: 'la-voc', code: 'CASO 6', glyph: 'VOC', translit: '-a / -e / -ī', ipa: '¡llamada!', conv: 'domine / Marce', label: { es: 'Vocativo (apelación)', en: 'Vocative (direct address)' }, group: 'Casos', disputed: false, note: { es: 'Solo difiere del nominativo en 2.ª decl. sg. en -us (domine, Marce) y -ius (filī).', en: 'Differs from nominative only in 2nd decl. sg. -us (domine, Marce) and -ius (filī).' } },
      { id: 'la-c', code: 'FON 1', glyph: 'C / G', translit: '/k/ · /ɡ/', ipa: 'siempre oclusivas', conv: 'Cicero → Kikero', label: { es: 'C y G clásicas', en: 'Classical C and G' }, group: 'Fonética', disputed: true, note: { es: 'En latín clásico restituido C siempre suena /k/ y G siempre suave como en «gato» ante e/i. La asibilación ocurre en épocas tardías y eclesiástica.', en: 'In restored classical Latin C is always /k/ and G always hard /ɡ/. Softening developed in Late Latin / ecclesiastical pronunciation.' } },
      { id: 'la-v', code: 'FON 2', glyph: 'V / I', translit: '/w/ · /j/', ipa: 'semivocales', conv: 'VIA → wia', label: { es: 'Doble valor de I y V', en: 'Dual value of I and V' }, group: 'Fonética', disputed: false, note: { es: 'El alfabeto clásico tenía 23 letras (sin J, U ni W). I y V funcionan como vocal o consonante según la sílaba.', en: 'Classical alphabet had 23 letters (no J, U, W). I and V act as vowels or consonants by position.' } },
      { id: 'la-mac', code: 'PROS 1', glyph: 'ā ē ī ō ū', translit: 'cantidad vocálica', ipa: 'breve vs larga', conv: 'venit ≠ vēnit', label: { es: 'Macrones y cantidad', en: 'Macrons & vowel length' }, group: 'Prosodia', disputed: false, note: { es: 'La duración distingue significado (venit «viene» vs vēnit «vino»). Los textos antiguos raramente marcan cantidad; se usa en ediciones didácticas.', en: 'Length distinguishes meaning (venit "comes" vs vēnit "came"). Rare in ancient inscriptions; added in learner editions.' } },
      { id: 'la-acc-rule', code: 'PROS 2', glyph: '´', translit: 'ley de la penúltima', ipa: 'acento', conv: 'aMĪcus / DOminus', label: { es: 'Regla del acento latino', en: 'Latin stress rule' }, group: 'Prosodia', disputed: false, note: { es: 'Nunca recae en la última sílaba. En 3+ sílabas, va en la penúltima si es larga (por vocal o dos consonantes); si no, en la antepenúltima.', en: 'Never on the final syllable. In 3+ syllables, penultimate if heavy; otherwise antepenultimate.' } },
      { id: 'la-sum', code: 'VERBO', glyph: 'SUM', translit: 'sum, es, est…', ipa: 'ser / estar', conv: 'sumus, estis, sunt', label: { es: 'Presente de sum, esse', en: 'Present of sum, esse' }, group: 'Verbos', disputed: false, note: { es: 'Verbo más frecuente e irregular: cubre «ser» (predicado nominal) y «estar» (lugar).', en: 'Most frequent irregular verb: covers both "to be" (identity) and location.' } },
      { id: 'la-3p', code: 'VERBO', glyph: '-t / -nt', translit: '3.ª sg. / pl.', ipa: 'activo', conv: 'amat / amant', label: { es: 'Terminaciones personales', en: 'Personal endings' }, group: 'Verbos', disputed: false, note: { es: 'La 3.ª persona singular activa termina en -t y la plural en -nt en la mayoría de los tiempos.', en: '3rd singular active ends in -t and 3rd plural in -nt across most tenses.' } }
    ]
  },
  {
    id: 'H02',
    slug: 'greek',
    fontClass: 'script-greek',
    dir: 'ltr',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Griego antiguo (ático)', en: 'Ancient Greek (Attic)' },
    subtitle: { es: '24 letras, espíritus y acento tonal', en: '24 letters, breathings & pitch accent' },
    description: {
      es: 'Alfabeto ático clásico con valor restituido, espíritus (ἀ/ἁ), acentos musicales (agudo, grave, circunflejo) y formas base.',
      en: 'Classical Attic alphabet with restored values, breathings (ἀ/ἁ), pitch accents (acute, grave, circumflex), and starter forms.'
    },
    sources: [
      'H. W. Smyth, Greek Grammar (1920, rev. Messing 1956).',
      'W. S. Allen, Vox Graeca: The Pronunciation of Classical Greek (3.ª ed., 1987).'
    ],
    examples: [
      { glyph: 'ΓΝΩΘΙ ΣΕΑΥΤΟΝ', translit: 'gnōthi seautón', meaning: { es: '«Conócete a ti mismo» (máxima délfica en mayúsculas epigráficas)', en: '"Know thyself" (Delphic maxim in epigraphic capitals)' }, source: 'Pausanias X.24.1', disputed: false },
      { glyph: 'λόγος · σοφία', translit: 'lógos · sophía', meaning: { es: '«Palabra/razón» y «sabiduría» (con sigma final ς y φ aspirada)', en: '"Word/reason" and "wisdom" (final sigma ς and aspirated φ)' }, source: 'Smyth §§216, 231', disputed: false }
    ],
    items: [
      { id: 'gr-1', code: '01', glyph: 'Α α', translit: 'a / ā', ipa: '/a, aː/', conv: 'alpha', label: { es: 'Alfa', en: 'Alpha' }, group: 'Alfabeto', disputed: false, note: { es: 'Puede ser breve o larga (sin signo gráfico distinto en el alfabeto común).', en: 'Short or long (unmarked in standard orthography).' } },
      { id: 'gr-2', code: '02', glyph: 'Β β', translit: 'b', ipa: '/b/', conv: 'beta', label: { es: 'Beta', en: 'Beta' }, group: 'Alfabeto', disputed: false, note: { es: 'En ático clásico era oclusiva /b/; pasó a fricativa /v/ en koiné tardía y griego moderno.', en: 'Stop /b/ in Classical Attic; became /v/ in late Koine and Modern Greek.' } },
      { id: 'gr-3', code: '03', glyph: 'Γ γ', translit: 'g', ipa: '/ɡ/ (ŋ ante γ,κ,χ,ξ)', conv: 'gamma', label: { es: 'Gamma', en: 'Gamma' }, group: 'Alfabeto', disputed: false, note: { es: 'Suena nasal /ŋ/ («gamma nasal») antes de otra velar: ἄγγελος (ángelos).', en: 'Pronounced /ŋ/ ("nasal gamma") before another velar: ἄγγελος (ángelos).' } },
      { id: 'gr-4', code: '04', glyph: 'Δ δ', translit: 'd', ipa: '/d/', conv: 'delta', label: { es: 'Delta', en: 'Delta' }, group: 'Alfabeto', disputed: false, note: { es: 'Oclusiva dental sonora en época clásica (fricativa /ð/ en griego moderno).', en: 'Voiced dental stop classically (fricative /ð/ today).' } },
      { id: 'gr-5', code: '05', glyph: 'Ε ε', translit: 'e', ipa: '/e/', conv: 'epsilon', label: { es: 'Épsilon', en: 'Epsilon' }, group: 'Alfabeto', disputed: false, note: { es: 'Vocal siempre breve.', en: 'Always short.' } },
      { id: 'gr-6', code: '06', glyph: 'Ζ ζ', translit: 'z', ipa: '/zd/ o /dz/', conv: 'zeta', label: { es: 'Dseta / zeta', en: 'Zeta' }, group: 'Alfabeto', disputed: true, note: { es: 'En ático clásico se reconstruye habitualmente /zd/ (Allen 1987), aunque /dz/ y la transición temprana a /z/ se siguen debatiendo.', en: 'Classically reconstructed as /zd/ (Allen 1987), though /dz/ and timing of shift to /z/ are debated.' } },
      { id: 'gr-7', code: '07', glyph: 'Η η', translit: 'ē', ipa: '/ɛː/', conv: 'eta', label: { es: 'Eta', en: 'Eta' }, group: 'Alfabeto', disputed: false, note: { es: 'Vocal larga abierta /ɛː/ (distinta del iotacismo /i/ del griego bizantino/moderno).', en: 'Long open /ɛː/ (distinct from later itacism /i/).' } },
      { id: 'gr-8', code: '08', glyph: 'Θ θ', translit: 'th', ipa: '/tʰ/', conv: 'theta', label: { es: 'Theta', en: 'Theta' }, group: 'Alfabeto', disputed: false, note: { es: 'Oclusiva aspirada /tʰ/ en época clásica (no fricativa /θ/ como en inglés moderno).', en: 'Aspirated stop /tʰ/ in Classical Attic (not fricative /θ/).' } },
      { id: 'gr-9', code: '09', glyph: 'Ι ι', translit: 'i / ī', ipa: '/i, iː/', conv: 'iota', label: { es: 'Iota', en: 'Iota' }, group: 'Alfabeto', disputed: false, note: { es: 'Breve o larga; también aparece suscrita (ᾳ, ῃ, ῳ) en terminaciones de dativo.', en: 'Short or long; also written subscript (ᾳ, ῃ, ῳ) in dative endings.' } },
      { id: 'gr-10', code: '10', glyph: 'Κ κ', translit: 'k', ipa: '/k/', conv: 'kappa', label: { es: 'Kappa', en: 'Kappa' }, group: 'Alfabeto', disputed: false, note: { es: 'Oclusiva velar sorda.', en: 'Voiceless velar stop.' } },
      { id: 'gr-11', code: '11', glyph: 'Λ λ', translit: 'l', ipa: '/l/', conv: 'lambda', label: { es: 'Lambda', en: 'Lambda' }, group: 'Alfabeto', disputed: false, note: { es: 'Lateral alveolar.', en: 'Alveolar lateral.' } },
      { id: 'gr-12', code: '12', glyph: 'Μ μ', translit: 'm', ipa: '/m/', conv: 'mu', label: { es: 'Mi / mu', en: 'Mu' }, group: 'Alfabeto', disputed: false, note: { es: 'Nasal bilabial.', en: 'Bilabial nasal.' } },
      { id: 'gr-13', code: '13', glyph: 'Ν ν', translit: 'n', ipa: '/n/', conv: 'nu', label: { es: 'Ni / nu', en: 'Nu' }, group: 'Alfabeto', disputed: false, note: { es: 'Nasal alveolar.', en: 'Alveolar nasal.' } },
      { id: 'gr-14', code: '14', glyph: 'Ξ ξ', translit: 'x', ipa: '/ks/', conv: 'xi', label: { es: 'Xi', en: 'Xi' }, group: 'Alfabeto', disputed: false, note: { es: 'Doble consonante /ks/.', en: 'Double consonant /ks/.' } },
      { id: 'gr-15', code: '15', glyph: 'Ο ο', translit: 'o', ipa: '/o/', conv: 'omicron', label: { es: 'Ómicron', en: 'Omicron' }, group: 'Alfabeto', disputed: false, note: { es: 'Literalmente «o pequeña», siempre breve.', en: 'Literally "small o", always short.' } },
      { id: 'gr-16', code: '16', glyph: 'Π π', translit: 'p', ipa: '/p/', conv: 'pi', label: { es: 'Pi', en: 'Pi' }, group: 'Alfabeto', disputed: false, note: { es: 'Oclusiva bilabial sorda.', en: 'Voiceless bilabial stop.' } },
      { id: 'gr-17', code: '17', glyph: 'Ρ ρ', translit: 'r / rh', ipa: '/r, r̥/', conv: 'rho', label: { es: 'Rho', en: 'Rho' }, group: 'Alfabeto', disputed: false, note: { es: 'En inicial suele llevar espíritu áspero: ῥ (transliterado rh).', en: 'Word-initial rho takes a rough breathing: ῥ (transliterated rh).' } },
      { id: 'gr-18', code: '18', glyph: 'Σ σ ς', translit: 's', ipa: '/s/', conv: 'sigma', label: { es: 'Sigma (final ς)', en: 'Sigma (final ς)' }, group: 'Alfabeto', disputed: false, note: { es: 'Usa ς únicamente al final de palabra (ej. λόγος).', en: 'Uses ς exclusively at the end of a word (e.g., λόγος).' } },
      { id: 'gr-19', code: '19', glyph: 'Τ τ', translit: 't', ipa: '/t/', conv: 'tau', label: { es: 'Tau', en: 'Tau' }, group: 'Alfabeto', disputed: false, note: { es: 'Oclusiva dental sorda.', en: 'Voiceless dental stop.' } },
      { id: 'gr-20', code: '20', glyph: 'Υ υ', translit: 'u / y', ipa: '/y, yː/', conv: 'upsilon', label: { es: 'Ípsilon', en: 'Upsilon' }, group: 'Alfabeto', disputed: false, note: { es: 'En ático clásico sonaba como la u francesa /y/ o ü alemana.', en: 'In Classical Attic sounded like French u /y/ or German ü.' } },
      { id: 'gr-21', code: '21', glyph: 'Φ φ', translit: 'ph', ipa: '/pʰ/', conv: 'phi', label: { es: 'Fi / phi', en: 'Phi' }, group: 'Alfabeto', disputed: false, note: { es: 'Aspirada /pʰ/ clásica; luego pasó a fricativa /f/.', en: 'Classical aspirated stop /pʰ/; later shifted to /f/.' } },
      { id: 'gr-22', code: '22', glyph: 'Χ χ', translit: 'kh / ch', ipa: '/kʰ/', conv: 'chi', label: { es: 'Ji / chi', en: 'Chi' }, group: 'Alfabeto', disputed: false, note: { es: 'Aspirada /kʰ/ clásica; luego pasó a fricativa /x/.', en: 'Classical aspirated stop /kʰ/; later shifted to /x/.' } },
      { id: 'gr-23', code: '23', glyph: 'Ψ ψ', translit: 'ps', ipa: '/ps/', conv: 'psi', label: { es: 'Psi', en: 'Psi' }, group: 'Alfabeto', disputed: false, note: { es: 'Doble consonante /ps/ (ej. ψυχή, psȳkhḗ).', en: 'Double consonant /ps/ (e.g., ψυχή, psȳkhḗ).' } },
      { id: 'gr-24', code: '24', glyph: 'Ω ω', translit: 'ō', ipa: '/ɔː/', conv: 'omega', label: { es: 'Omega', en: 'Omega' }, group: 'Alfabeto', disputed: false, note: { es: 'Literalmente «o grande», vocal larga abierta /ɔː/.', en: 'Literally "great o", long open /ɔː/.' } },
      { id: 'gr-sp', code: 'DIAC', glyph: 'ἀ / ἁ', translit: '— / h-', ipa: 'espíritus', conv: 'suave / áspero', label: { es: 'Espíritus y acento tonal', en: 'Breathings & pitch accent' }, group: 'Diacríticos', disputed: true, note: { es: 'Los acentos (ά ὰ ᾶ) representaban altura musical (tono), no intensidad moderna; su ejecución precisa en aula suele adaptarse a acento de intensidad.', en: 'Accents (ά ὰ ᾶ) marked musical pitch, not stress; classroom reading often approximates them with stress.' } }
    ]
  },
  {
    id: 'H03',
    slug: 'sanskrit',
    fontClass: 'script-deva',
    dir: 'ltr',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Sánscrito (Devanāgarī)', en: 'Sanskrit (Devanāgarī)' },
    subtitle: { es: 'Vocales, oclusivas, mātrās y conjuntos', en: 'Vowels, stops, mātrās & conjuncts' },
    description: {
      es: 'Abúgida devanāgarī ordenado por punto de articulación (sistema fonético de Pāṇini). Cada consonante lleva vocal inherente /a/ salvo virāma (्).',
      en: 'Devanāgarī abugida arranged by place of articulation (Pāṇinian system). Each consonant carries inherent /a/ unless halted by virāma (्).'
    },
    sources: [
      'R. P. Goldman & S. J. Sutherland Goldman, Devavāṇīpraveśikā (3.ª ed.).',
      'W. D. Whitney, Sanskrit Grammar (1889).'
    ],
    examples: [
      { glyph: 'सत्यमेव जयते', translit: 'satyam eva jayate', meaning: { es: '«Solo la verdad triunfa» (Muṇḍaka Upaniṣad 3.1.6)', en: '"Truth alone triumphs" (Muṇḍaka Upaniṣad 3.1.6)' }, source: 'Muṇḍaka Upaniṣad 3.1.6', disputed: false },
      { glyph: 'धर्म', translit: 'dharma', meaning: { es: '«Orden, deber, ley» (muestra repha र् encima de म)', en: '"Order, duty, law" (shows repha र् above म)' }, source: 'Whitney (1889)', disputed: false }
    ],
    items: [
      { id: 'sa-a', code: 'VOC 1', glyph: 'अ', translit: 'a', ipa: '/ɐ/ ~ /ə/', conv: 'a breve', label: { es: 'Vocal inherente a', en: 'Inherent vowel a' }, group: 'Vocales', disputed: false, note: { es: 'Toda consonante sin diacrítico lleva esta vocal: क = ka.', en: 'Every unmarked consonant carries this vowel: क = ka.' } },
      { id: 'sa-aa', code: 'VOC 2', glyph: 'आ / ा', translit: 'ā', ipa: '/aː/', conv: 'ā larga', label: { es: 'Vocal larga ā (mātrā ा)', en: 'Long vowel ā (mātrā ा)' }, group: 'Vocales', disputed: false, note: { es: 'En forma dependiente se añade la barra vertical ा a la consonante (का = kā).', en: 'In dependent form adds vertical bar ा after consonant (का = kā).' } },
      { id: 'sa-i', code: 'VOC 3', glyph: 'इ / ि', translit: 'i', ipa: '/i/', conv: 'i breve', label: { es: 'Vocal breve i (mātrā ि)', en: 'Short vowel i (mātrā ि)' }, group: 'Vocales', disputed: false, note: { es: 'Atención: la mātrā ि se dibuja ANTES de la consonante, pero se pronuncia después (कि = ki).', en: 'Watch order: mātrā ि is written BEFORE the consonant, but spoken after (कि = ki).' } },
      { id: 'sa-ii', code: 'VOC 4', glyph: 'ई / ी', translit: 'ī', ipa: '/iː/', conv: 'ī larga', label: { es: 'Vocal larga ī (mātrā ी)', en: 'Long vowel ī (mātrā ी)' }, group: 'Vocales', disputed: false, note: { es: 'Se coloca después de la consonante: की = kī.', en: 'Placed after the consonant: की = kī.' } },
      { id: 'sa-u', code: 'VOC 5', glyph: 'उ / ु', translit: 'u', ipa: '/u/', conv: 'u breve', label: { es: 'Vocal breve u (mātrā ु)', en: 'Short vowel u (mātrā ु)' }, group: 'Vocales', disputed: false, note: { es: 'Se traza bajo la consonante: कु = ku.', en: 'Written beneath the consonant: कु = ku.' } },
      { id: 'sa-vir', code: 'SIGN', glyph: '्', translit: 'virāma', ipa: 'cancela /a/', conv: 'halant', label: { es: 'Virāma (cancela vocal)', en: 'Virāma (vowel killer)' }, group: 'Signos', disputed: false, note: { es: 'Suprime la vocal inherente: क् = k (sin vocal).', en: 'Suppresses inherent /a/: क् = k.' } },
      { id: 'sa-ka', code: 'VEL', glyph: 'क ख ग घ ङ', translit: 'ka kha ga gha ṅa', ipa: 'velares', conv: 'k-varga', label: { es: 'Serie velar (garganta)', en: 'Velar stops' }, group: 'Oclusivas', disputed: false, note: { es: 'Sorda, sorda aspirada, sonora, sonora aspirada y nasal.', en: 'Unvoiced, aspirated, voiced, voiced aspirated, and nasal.' } },
      { id: 'sa-ca', code: 'PAL', glyph: 'च छ ज झ ञ', translit: 'ca cha ja jha ña', ipa: 'palatales', conv: 'c-varga', label: { es: 'Serie palatal', en: 'Palatal stops' }, group: 'Oclusivas', disputed: false, note: { es: 'च suena aproximadamente como «ch» española no aspirada.', en: 'च sounds roughly like unaspirated English "ch".' } },
      { id: 'sa-tta', code: 'RET', glyph: 'ट ठ ड ढ ण', translit: 'ṭa ṭha ḍa ḍha ṇa', ipa: 'retroflejas', conv: 'ṭ-varga', label: { es: 'Serie retrofleja', en: 'Retroflex stops' }, group: 'Oclusivas', disputed: true, note: { es: 'La punta de la lengua se curva hacia el paladar duro. Suelen confundirse con dentales en lecturas iniciales.', en: 'Tongue tip curls back toward the hard palate; distinct from dental stops.' } },
      { id: 'sa-ta', code: 'DEN', glyph: 'त थ द ध न', translit: 'ta tha da dha na', ipa: 'dentales', conv: 't-varga', label: { es: 'Serie dental', en: 'Dental stops' }, group: 'Oclusivas', disputed: false, note: { es: 'Articulación dental pura, como t/d españolas; las aspiradas (थ, ध) llevan soplo real.', en: 'True dentals; aspirates (थ, ध) carry an audible breath release.' } },
      { id: 'sa-pa', code: 'LAB', glyph: 'प फ ब भ म', translit: 'pa pha ba bha ma', ipa: 'labiales', conv: 'p-varga', label: { es: 'Serie labial', en: 'Labial stops' }, group: 'Oclusivas', disputed: false, note: { es: 'फ es /pʰ/ aspirada, no /f/ inglesa (en sánscrito clásico).', en: 'फ is aspirated /pʰ/, not fricative /f/, in Classical Sanskrit.' } },
      { id: 'sa-dharma', code: 'PAL 1', glyph: 'धर्म', translit: 'dharma', ipa: '/dʱɐrmɐ/', conv: 'deber / orden', label: { es: 'Ejemplo: dharma', en: 'Sample: dharma' }, group: 'Palabras', disputed: false, note: { es: 'dh + a + r (repha arriba) + m + a. Muestra la ligadura de r antes de consonante.', en: 'dh + a + r (repha mark above) + m + a. Demonstrates r-conjunct.' } },
      { id: 'sa-satya', code: 'PAL 2', glyph: 'सत्य', translit: 'satya', ipa: '/sɐtjɐ/', conv: 'verdad', label: { es: 'Ejemplo: satya', en: 'Sample: satya' }, group: 'Palabras', disputed: false, note: { es: 'sa + t-ya (conjunto त + य).', en: 'sa + t-ya (conjunct त + य).' } },
      { id: 'sa-conj', code: 'LIG', glyph: 'क्ष · त्र · ज्ञ', translit: 'kṣa · tra · jña', ipa: 'ligaduras', conv: 'conjuntos', label: { es: 'Tres conjuntos frecuentes', en: 'Three common conjuncts' }, group: 'Signos', disputed: false, note: { es: 'क+ष=क्ष, त+र=त्र, ज+ञ=ज्ञ. El valor moderno de ज्ञ varía según región india (ej. gya vs jña).', en: 'k+ṣ=क्ष, t+r=त्र, j+ñ=ज्ञ. Modern realization of ज्ञ varies regionally (e.g., gya vs jña).' } }
    ]
  },
  {
    id: 'H04',
    slug: 'runes',
    fontClass: 'script-runic',
    dir: 'ltr',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Futhark antiguo', en: 'Elder Futhark' },
    subtitle: { es: '24 runas en tres ætts', en: '24 runes in three ætts' },
    description: {
      es: 'El alfabeto rúnico más antiguo (c. siglos II–VIII d. C.). Los nombres protogermánicos se reconstruyen con asterisco (*) a partir de poemas rúnicos medievales muy posteriores.',
      en: 'The oldest runic alphabet (c. 2nd–8th c. CE). Proto-Germanic names are reconstructed (*) from much later medieval rune poems.'
    },
    sources: [
      'K. Düwel, Runenkunde (4.ª ed., 2008).',
      'M. P. Barnes, Runes: A Handbook (2012).'
    ],
    examples: [
      { glyph: 'ᛖᚲ ᚺᛚᛖᚹᚨᚷᚨᛊᛏᛁᛉ', translit: 'ek hlewagastiR', meaning: { es: '«Yo, Hlewagast» (cuerno de oro de Gallehus, c. 400 d. C.)', en: '"I, Hlewagast" (Gallehus golden horn, c. 400 CE)' }, source: 'Barnes (2012), p. 22', disputed: true },
      { glyph: 'ᚠᚢᚦᚨᚱᚲ', translit: 'fuþark', meaning: { es: 'Inicio de la secuencia rúnica en la piedra de Kylver (s. V)', en: 'Opening sequence on the Kylver stone (5th c. CE)' }, source: 'Düwel (2008), §2', disputed: false }
    ],
    items: [
      { id: 'ru-1', code: '1.1', glyph: 'ᚠ', translit: 'f', ipa: '/f/', conv: '*fehu', label: { es: 'Ganado / riqueza (reconstruido)', en: 'Cattle / wealth (reconstructed)' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Nombre *fehu reconstruido; ningún texto en futhark antiguo lista el nombre de cada runa.', en: 'Name *fehu is reconstructed; no Elder Futhark text records the rune names directly.' } },
      { id: 'ru-2', code: '1.2', glyph: 'ᚢ', translit: 'u', ipa: '/u, uː/', conv: '*ūruz', label: { es: 'Uro (o agua/escoria)', en: 'Aurochs (or water/slag)' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'El significado exacto oscila entre «uro» (*ūruz) y términos como «llovizna» o «escoria» en poemas tardíos.', en: 'Meaning varies across later rune poems ("aurochs", "drizzle", or "slag").' } },
      { id: 'ru-3', code: '1.3', glyph: 'ᚦ', translit: 'þ', ipa: '/θ/', conv: '*þurisaz', label: { es: 'Gigante (o espina)', en: 'Giant (or thorn)' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Como th en inglés «think». En inglés antiguo se nombró þorn (espina); en nórdico, þurs (gigante).', en: 'Like English "th" in think. Named þorn (thorn) in Old English, þurs (giant) in Old Norse.' } },
      { id: 'ru-4', code: '1.4', glyph: 'ᚨ', translit: 'a', ipa: '/a, aː/', conv: '*ansuz', label: { es: 'Dios (ás)', en: 'God (ás)' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Reconstruido a partir de nórdico antiguo áss y gótico ansis.', en: 'Reconstructed from Old Norse áss and Gothic ansis.' } },
      { id: 'ru-5', code: '1.5', glyph: 'ᚱ', translit: 'r', ipa: '/r/', conv: '*raidō', label: { es: 'Cabalgata / viaje', en: 'Ride / journey' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Valor fonético firme /r/; nombre protogermánico reconstruido.', en: 'Secure value /r/; Proto-Germanic name reconstructed.' } },
      { id: 'ru-6', code: '1.6', glyph: 'ᚲ', translit: 'k', ipa: '/k/', conv: '*kaunan', label: { es: 'Antorcha / úlcera (discutido)', en: 'Torch / sore (disputed)' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Caso clásico de incertidumbre: inglés antiguo da «antorcha» (cēn), nórdico da «úlcera» (kaun).', en: 'Classic uncertainty: Old English gives "torch" (cēn), Old Norse gives "sore" (kaun).' } },
      { id: 'ru-7', code: '1.7', glyph: 'ᚷ', translit: 'g', ipa: '/ɡ/', conv: '*gebō', label: { es: 'Regalo', en: 'Gift' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Nombre reconstruido (*gebō); no debe confundirse con significados esotéricos modernos.', en: 'Reconstructed name (*gebō); avoid modern esoteric glosses.' } },
      { id: 'ru-8', code: '1.8', glyph: 'ᚹ', translit: 'w', ipa: '/w/', conv: '*wunjō', label: { es: 'Alegría', en: 'Joy' }, group: 'Ætt 1 (Freyr)', disputed: true, note: { es: 'Nombre reconstruido a partir del inglés antiguo wynn.', en: 'Reconstructed from Old English wynn.' } },
      { id: 'ru-9', code: '2.1', glyph: 'ᚺ', translit: 'h', ipa: '/h/', conv: '*haglaz', label: { es: 'Granizo', en: 'Hail' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'Presenta variantes gráficas de una o dos barras transversales.', en: 'Shows single-bar and double-bar graphic variants.' } },
      { id: 'ru-10', code: '2.2', glyph: 'ᚾ', translit: 'n', ipa: '/n/', conv: '*naudiz', label: { es: 'Necesidad', en: 'Need' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'Nasal alveolar. Nombre reconstruido (*naudiz).', en: 'Alveolar nasal. Reconstructed name (*naudiz).' } },
      { id: 'ru-11', code: '2.3', glyph: 'ᛁ', translit: 'i', ipa: '/i, iː/', conv: '*īsaz', label: { es: 'Hielo', en: 'Ice' }, group: 'Ætt 2 (Hagall)', disputed: false, note: { es: 'Un único trazo vertical.', en: 'Single vertical stave.' } },
      { id: 'ru-12', code: '2.4', glyph: 'ᛃ', translit: 'j', ipa: '/j/', conv: '*jērą', label: { es: 'Año / buena cosecha', en: 'Year / good harvest' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'Representa la semivocal /j/; su forma evolucionó de dos trazos separados a enlazados.', en: 'Glide /j/; graph shifted from two separated strokes to linked form.' } },
      { id: 'ru-13', code: '2.5', glyph: 'ᛇ', translit: 'ï / æ', ipa: 'vocal disputada', conv: '*īwaz', label: { es: 'Tejo (sonido muy debatido)', en: 'Yew (sound hotly debated)' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'La runa más debatida del futhark antiguo: su valor exacto (¿/iː/? ¿/æː/? ¿/ç/?) sigue sin consenso.', en: 'Most debated Elder Futhark rune: exact value (/iː/, /æː/, /ç/?) lacks consensus.' } },
      { id: 'ru-14', code: '2.6', glyph: 'ᛈ', translit: 'p', ipa: '/p/', conv: '*perþō', label: { es: 'Significado desconocido', en: 'Meaning unknown' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'El significado del nombre (*perþō) se considera genuinamente desconocido o conjetural en runología seria.', en: 'The meaning of *perþō is genuinely unknown or conjectural in scholarly runology.' } },
      { id: 'ru-15', code: '2.7', glyph: 'ᛉ', translit: 'z / R', ipa: '/z/ → /r̝/', conv: '*algiz', label: { es: 'Alce / protección (discutido)', en: 'Elk / defense (disputed)' }, group: 'Ætt 2 (Hagall)', disputed: true, note: { es: 'Representa /z/ protogermánico que rotacizó hacia /R/ en protonórdico.', en: 'Marks Proto-Germanic /z/, which rhotacized toward /R/ in Proto-Norse.' } },
      { id: 'ru-16', code: '2.8', glyph: 'ᛊ', translit: 's', ipa: '/s/', conv: '*sōwilō', label: { es: 'Sol', en: 'Sun' }, group: 'Ætt 2 (Hagall)', disputed: false, note: { es: 'Fricativa sorda /s/; variante temprana en 4+ trazos o forma en zig-zag.', en: 'Voiceless /s/; early multi-stroke or zig-zag shape.' } },
      { id: 'ru-17', code: '3.1', glyph: 'ᛏ', translit: 't', ipa: '/t/', conv: '*tīwaz', label: { es: 'Dios (Týr)', en: 'God (Týr)' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Nombre reconstruido (*tīwaz), asociado al teónimo Týr en nórdico.', en: 'Reconstructed name (*tīwaz), linked to theonym Týr.' } },
      { id: 'ru-18', code: '3.2', glyph: 'ᛒ', translit: 'b', ipa: '/b/', conv: '*berkaną', label: { es: 'Abedul', en: 'Birch' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Nombre reconstruido (*berkaną).', en: 'Reconstructed name (*berkaną).' } },
      { id: 'ru-19', code: '3.3', glyph: 'ᛖ', translit: 'e', ipa: '/e, eː/', conv: '*ehwaz', label: { es: 'Caballo', en: 'Horse' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Asociada al nombre *ehwaz (cf. lat. equus).', en: 'Linked to *ehwaz (cf. Latin equus).' } },
      { id: 'ru-20', code: '3.4', glyph: 'ᛗ', translit: 'm', ipa: '/m/', conv: '*mannaz', label: { es: 'Ser humano / persona', en: 'Human / person' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Nombre reconstruido (*mannaz).', en: 'Reconstructed name (*mannaz).' } },
      { id: 'ru-21', code: '3.5', glyph: 'ᛚ', translit: 'l', ipa: '/l/', conv: '*laguz', label: { es: 'Agua / lago', en: 'Water / lake' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'En poemas nórdicos suele significar «agua» o «mar».', en: 'In Norse poems denotes "water" or "sea".' } },
      { id: 'ru-22', code: '3.6', glyph: 'ᛜ', translit: 'ŋ', ipa: '/ŋ/', conv: '*ingwaz', label: { es: 'Ing (héroe/dios)', en: 'Ing (hero/god)' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Representa la nasal velar /ŋ/, como ng en inglés «sing».', en: 'Velar nasal /ŋ/, as in English "sing".' } },
      { id: 'ru-23', code: '3.7', glyph: 'ᛞ', translit: 'd', ipa: '/d/', conv: '*dagaz', label: { es: 'Día', en: 'Day' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Su orden final respecto a ᛟ varía entre distintas inscripciones (ej. Kylver vs Vadstena).', en: 'Its final order relative to ᛟ varies across historical inscriptions (Kylver vs Vadstena).' } },
      { id: 'ru-24', code: '3.8', glyph: 'ᛟ', translit: 'o', ipa: '/o, oː/', conv: '*ōþalą', label: { es: 'Patrimonio / tierra heredada', en: 'Heritage / inherited land' }, group: 'Ætt 3 (Týr)', disputed: true, note: { es: 'Vocal /o/. En la runología académica se distingue estrictamente de usos ideológicos modernos ajenos al período.', en: 'Vowel /o/. Scholarly runology separates its historical use from modern unrelated appropriations.' } }
    ]
  },
  {
    id: 'H05',
    slug: 'aramaic',
    fontClass: 'script-heb',
    dir: 'rtl',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Arameo–hebreo cuadrado', en: 'Aramaic–Hebrew square script' },
    subtitle: { es: '22 letras, 5 finales y valor numérico', en: '22 letters, 5 finals & numeric value' },
    description: {
      es: 'Abyad consonántico escrito de derecha a izquierda (RTL). Incluye las 5 formas finales (sofit) y el valor numérico convencional.',
      en: 'Consonantal abjad written right-to-left (RTL). Includes all 5 final (sofit) forms and conventional numeric values.'
    },
    sources: [
      'F. Rosenthal, A Grammar of Biblical Aramaic (7.ª ed.).',
      'F. E. Greenspahn, An Introduction to Aramaic (2.ª ed.).'
    ],
    examples: [
      { glyph: 'שלום', translit: 'šlm (šālōm)', meaning: { es: '«Paz / saludo» (RTL, final mem sofit ם · suma 376)', en: '"Peace / greeting" (RTL, final mem sofit ם · sum 376)' }, source: 'Rosenthal', disputed: false },
      { glyph: 'מלך', translit: 'mlk (melek / melak)', meaning: { es: '«Rey» (RTL, final kaf sofit ך · suma 90)', en: '"King" (RTL, final kaf sofit ך · sum 90)' }, source: 'Rosenthal', disputed: false },
      { glyph: 'אמת', translit: 'ʾmt (ʾemet)', meaning: { es: '«Verdad» (alef + mem + taw · suma 441)', en: '"Truth" (alef + mem + taw · sum 441)' }, source: 'Greenspahn', disputed: false }
    ],
    items: [
      { id: 'he-1', code: '1', glyph: 'א', translit: 'ʾ', ipa: '/ʔ/ (o muda)', conv: 'Alef', label: { es: 'Alef (valor 1)', en: 'Alef (value 1)' }, group: 'Abyad', disputed: false, num: 1, note: { es: 'Oclusiva glotal; en arameo y hebreo suele funcionar como soporte vocálico (mater lectionis).', en: 'Glottal stop; often serves as vowel carrier (mater lectionis).' } },
      { id: 'he-2', code: '2', glyph: 'ב', translit: 'b / v', ipa: '/b/ o /v/', conv: 'Bet', label: { es: 'Bet (valor 2)', en: 'Bet (value 2)' }, group: 'Abyad', disputed: false, num: 2, note: { es: 'Letra begadkefat: oclusiva con dagesh (בּ), fricativa sin él tras vocal.', en: 'Begadkefat letter: stop with dagesh (בּ), fricative without.' } },
      { id: 'he-3', code: '3', glyph: 'ג', translit: 'g / ḡ', ipa: '/ɡ/ o /ɣ/', conv: 'Gimel', label: { es: 'Gimel (valor 3)', en: 'Gimel (value 3)' }, group: 'Abyad', disputed: false, num: 3, note: { es: 'Oclusiva velar sonora (también begadkefat en arameo/hebreo tiberiano).', en: 'Voiced velar stop (also begadkefat in Tiberian tradition).' } },
      { id: 'he-4', code: '4', glyph: 'ד', translit: 'd / ḏ', ipa: '/d/ o /ð/', conv: 'Dalet', label: { es: 'Dalet (valor 4)', en: 'Dalet (value 4)' }, group: 'Abyad', disputed: false, num: 4, note: { es: 'Cuidado al leer: tiene esquina superior derecha angulosa (frente a ר, redondeada).', en: 'Reading tip: angular upper-right corner (vs rounded ר).' } },
      { id: 'he-5', code: '5', glyph: 'ה', translit: 'h', ipa: '/h/', conv: 'He', label: { es: 'He (valor 5)', en: 'He (value 5)' }, group: 'Abyad', disputed: false, num: 5, note: { es: 'Tiene abertura en la esquina superior izquierda (distingue de ח cerrada).', en: 'Has an open gap at upper left (distinguishing it from closed ח).' } },
      { id: 'he-6', code: '6', glyph: 'ו', translit: 'w / v', ipa: '/w/ (o o/u)', conv: 'Waw', label: { es: 'Waw (valor 6)', en: 'Waw (value 6)' }, group: 'Abyad', disputed: false, num: 6, note: { es: 'Funciona como conjunción («y») y como mater lectionis para /o/ y /u/.', en: 'Conjunction ("and") and mater lectionis for /o/ and /u/.' } },
      { id: 'he-7', code: '7', glyph: 'ז', translit: 'z', ipa: '/z/', conv: 'Zayin', label: { es: 'Zayin (valor 7)', en: 'Zayin (value 7)' }, group: 'Abyad', disputed: false, num: 7, note: { es: 'Fricativa alveolar sonora.', en: 'Voiced alveolar fricative.' } },
      { id: 'he-8', code: '8', glyph: 'ח', translit: 'ḥ', ipa: '/ħ/', conv: 'Ḥet', label: { es: 'Ḥet (valor 8)', en: 'Ḥet (value 8)' }, group: 'Abyad', disputed: false, num: 8, note: { es: 'Fricativa faringea sorda clásica (en hebreo israelí suele ser uvular /χ/).', en: 'Classical pharyngeal /ħ/ (often uvular /χ/ in Modern Hebrew).' } },
      { id: 'he-9', code: '9', glyph: 'ט', translit: 'ṭ', ipa: '/tˤ/', conv: 'Ṭet', label: { es: 'Ṭet (valor 9)', en: 'Ṭet (value 9)' }, group: 'Abyad', disputed: false, num: 9, note: { es: 'Enfática clásica (diferente de ת).', en: 'Classical emphatic stop (distinct from ת).' } },
      { id: 'he-10', code: '10', glyph: 'י', translit: 'y', ipa: '/j/ (o i/e)', conv: 'Yod', label: { es: 'Yod (valor 10)', en: 'Yod (value 10)' }, group: 'Abyad', disputed: false, num: 10, note: { es: 'La letra más pequeña; también indica vocal /i/ o /e/.', en: 'Smallest letter; also marks vowels /i/ or /e/.' } },
      { id: 'he-11', code: '20', glyph: 'כ / ך', translit: 'k / kh', ipa: '/k/ o /x/', conv: 'Kaf (sofit ך)', label: { es: 'Kaf (valor 20 · final ך)', en: 'Kaf (value 20 · final ך)' }, group: 'Abyad', disputed: false, num: 20, note: { es: 'Primera letra con forma final (sofit): ך al cierre de palabra.', en: 'First letter with final (sofit) form: ך at word end.' } },
      { id: 'he-12', code: '30', glyph: 'ל', translit: 'l', ipa: '/l/', conv: 'Lamed', label: { es: 'Lamed (valor 30)', en: 'Lamed (value 30)' }, group: 'Abyad', disputed: false, num: 30, note: { es: 'Única letra que sobresale por encima de la línea superior.', en: 'Only letter ascending above the top guideline.' } },
      { id: 'he-13', code: '40', glyph: 'מ / ם', translit: 'm', ipa: '/m/', conv: 'Mem (sofit ם)', label: { es: 'Mem (valor 40 · final ם)', en: 'Mem (value 40 · final ם)' }, group: 'Abyad', disputed: false, num: 40, note: { es: 'Forma final cerrada ם (no confundir con ס, redondeada).', en: 'Closed final form ם (vs rounded ס).' } },
      { id: 'he-14', code: '50', glyph: 'נ / ן', translit: 'n', ipa: '/n/', conv: 'Nun (sofit ן)', label: { es: 'Nun (valor 50 · final ן)', en: 'Nun (value 50 · final ן)' }, group: 'Abyad', disputed: false, num: 50, note: { es: 'Forma final alargada hacia abajo: ן.', en: 'Descending final form: ן.' } },
      { id: 'he-15', code: '60', glyph: 'ס', translit: 's', ipa: '/s/', conv: 'Samek', label: { es: 'Samek (valor 60)', en: 'Samek (value 60)' }, group: 'Abyad', disputed: false, num: 60, note: { es: 'Fricativa alveolar sorda.', en: 'Voiceless alveolar fricative.' } },
      { id: 'he-16', code: '70', glyph: 'ע', translit: 'ʿ', ipa: '/ʕ/', conv: 'Ayin', label: { es: 'Ayin (valor 70)', en: 'Ayin (value 70)' }, group: 'Abyad', disputed: false, num: 70, note: { es: 'Faringea sonora clásica.', en: 'Classical voiced pharyngeal fricative.' } },
      { id: 'he-17', code: '80', glyph: 'פ / ף', translit: 'p / f', ipa: '/p/ o /f/', conv: 'Pe (sofit ף)', label: { es: 'Pe (valor 80 · final ף)', en: 'Pe (value 80 · final ף)' }, group: 'Abyad', disputed: false, num: 80, note: { es: 'Forma final ף.', en: 'Final form ף.' } },
      { id: 'he-18', code: '90', glyph: 'צ / ץ', translit: 'ṣ', ipa: '/sˤ/ → /ts/', conv: 'Ṣade (sofit ץ)', label: { es: 'Ṣade (valor 90 · final ץ)', en: 'Ṣade (value 90 · final ץ)' }, group: 'Abyad', disputed: true, note: { es: 'En arameo y hebreo antiguos era enfática (o africada); la realización /ts/ es de tradición asquenazí / moderna.', en: 'Historically emphatic (or affricate); /ts/ reflects Ashkenazi / Modern Hebrew.' } },
      { id: 'he-19', code: '100', glyph: 'ק', translit: 'q', ipa: '/q/', conv: 'Qof', label: { es: 'Qof (valor 100)', en: 'Qof (value 100)' }, group: 'Abyad', disputed: false, num: 100, note: { es: 'Asta vertical izquierda que baja bajo el renglón.', en: 'Left vertical stroke descends below baseline.' } },
      { id: 'he-20', code: '200', glyph: 'ר', translit: 'r', ipa: '/r/ ~ /ʁ/', conv: 'Resh', label: { es: 'Resh (valor 200)', en: 'Resh (value 200)' }, group: 'Abyad', disputed: false, note: { es: 'Esquina superior derecha redondeada (frente a ד).', en: 'Rounded upper-right corner (vs angular ד).' }, num: 200 },
      { id: 'he-21', code: '300', glyph: 'ש', translit: 'š / ś', ipa: '/ʃ/ o /s/', conv: 'Shin / Sin', label: { es: 'Shin / Sin (valor 300)', en: 'Shin / Sin (value 300)' }, group: 'Abyad', disputed: false, num: 300, note: { es: 'Un punto a la derecha (שׁ) marca /ʃ/; a la izquierda (שׂ) marca /s/.', en: 'Right dot (שׁ) marks /ʃ/; left dot (שׂ) marks /s/.' } },
      { id: 'he-22', code: '400', glyph: 'ת', translit: 't / ṯ', ipa: '/t/ o /θ/', conv: 'Taw', label: { es: 'Taw (valor 400)', en: 'Taw (value 400)' }, group: 'Abyad', disputed: false, num: 400, note: { es: 'Última letra del abyad; begadkefat.', en: 'Final letter of the abjad; begadkefat.' } }
    ]
  },
  {
    id: 'H06',
    slug: 'old-norse',
    fontClass: 'script-norse',
    dir: 'ltr',
    isFree: false,
    previewCount: 6,
    priceUsd: 6,
    title: { es: 'Nórdico antiguo', en: 'Old Norse' },
    subtitle: { es: 'Grafemas, declinación fuerte y artículo sufijado', en: 'Graphemes, strong nouns & suffixed article' },
    description: {
      es: 'Estándar normalizado del islandés/nórdico antiguo occidental (siglos XII–XIV): consonantes þ/ð, umlaut en -u, artículo pospuesto y verbos kalla/vera.',
      en: 'Normalized Old West Norse (12th–14th c.): þ/ð consonants, u-umlaut, suffixed definite article, and kalla/vera verbs.'
    },
    sources: [
      'M. P. Barnes, A New Introduction to Old Norse (Part I: Grammar, Viking Society).',
      'E. V. Gordon, An Introduction to Old Norse (rev. Taylor, 1957).'
    ],
    examples: [
      { glyph: 'Deyr fé, deyja frændr', translit: 'Hávamál, estr. 77', meaning: { es: '«Muere el ganado, mueren los parientes» (poesía éddica)', en: '"Cattle die, kinsmen die" (Eddic verse)' }, source: 'Hávamál 77 (Codex Regius)', disputed: false },
      { glyph: 'land → landit → lǫnd', translit: 'sg. / def. / pl.', meaning: { es: '«Tierra → la tierra → tierras» (artículo pospuesto y u-umlaut)', en: '"Land → the land → lands" (suffixed article & u-umlaut)' }, source: 'Barnes, Old Norse Grammar', disputed: false }
    ],
    items: [
      { id: 'on-thorn', code: 'GRAF 1', glyph: 'Þ þ', translit: 'þ', ipa: '/θ/', conv: 'thorn', label: { es: 'Thorn (sorda inicial)', en: 'Thorn (voiceless initial)' }, group: 'Grafemas', disputed: false, note: { es: 'Siempre inicial (ej. þú «tú»); en posición media/final suele aparecer ð.', en: 'Typically word-initial (e.g., þú "you"); medial/final normally uses ð.' } },
      { id: 'on-eth', code: 'GRAF 2', glyph: 'Ð ð', translit: 'ð', ipa: '/ð/', conv: 'eth', label: { es: 'Eth (sonora media/final)', en: 'Eth (voiced medial/final)' }, group: 'Grafemas', disputed: false, note: { es: 'Como th en inglés «this» (ej. maðr «hombre», goð «dios»).', en: 'Like English "th" in "this" (e.g., maðr "man").' } },
      { id: 'on-ae', code: 'GRAF 3', glyph: 'Æ æ', translit: 'æ', ipa: '/æː/', conv: 'ash', label: { es: 'Vocal larga æ', en: 'Long vowel æ' }, group: 'Grafemas', disputed: false, note: { es: 'Vocal anterior abierta larga (como en inglés «cat», pero alargada).', en: 'Long open front vowel.' } },
      { id: 'on-o-ogonek', code: 'GRAF 4', glyph: 'Ǫ ǫ', translit: 'ǫ', ipa: '/ɒ/', conv: 'o caudata', label: { es: 'Resultado de u-umlaut', en: 'u-umlaut vowel ǫ' }, group: 'Grafemas', disputed: true, note: { es: 'Cuando una /u/ en la sílaba siguiente desaparecía o seguía, /a/ pasaba a /ɒ/: *landu → lǫnd («tierras»). Muchas ediciones usan ö en su lugar.', en: 'Triggered by following /u/: *landu → lǫnd ("lands"). Later editions often print ö instead.' } },
      { id: 'on-art', code: 'GRAM', glyph: '-inn / -in / -it', translit: 'artículo', ipa: 'pospuesto', conv: 'el / la / lo', label: { es: 'Artículo definido sufijado', en: 'Suffixed definite article' }, group: 'Gramática', disputed: false, note: { es: 'Se une al final del sustantivo: armr → armrinn («el brazo»), borg → borgin («la fortaleza»), land → landit («la tierra»).', en: 'Attaches to the end of the noun: armr → armrinn ("the arm"), land → landit ("the land").' } },
      { id: 'on-kalla', code: 'VERBO', glyph: 'kalla', translit: 'llamar', ipa: 'débil', conv: 'kalla, kallar, kallar', label: { es: 'Presente de kalla', en: 'Present of kalla' }, group: 'Verbos', disputed: false, note: { es: 'Sg.: ek kalla, þú kallar, hann/hon kallar. Pl.: vér kǫllum, þér kallið, þeir kalla.', en: 'Sg.: ek kalla, þú kallar, hann/hon kallar. Pl.: vér kǫllum, þér kallið, þeir kalla.' } },
      { id: 'on-vera', code: 'VERBO', glyph: 'vera', translit: 'ser / estar', ipa: 'irregular', conv: 'em, ert, er', label: { es: 'Presente de vera', en: 'Present of vera' }, group: 'Verbos', disputed: false, note: { es: 'Sg.: ek em, þú ert, hann er. Pl.: vér erum, þér eruð, þeir eru.', en: 'Sg.: ek em, þú ert, hann er. Pl.: vér erum, þér eruð, þeir eru.' } },
      { id: 'on-pron', code: 'PRON', glyph: 'ek · þú · hann', translit: 'pronombres', ipa: 'personales', conv: 'vér · þér · þeir', label: { es: 'Pronombres sujeto', en: 'Subject pronouns' }, group: 'Gramática', disputed: false, note: { es: 'El nórdico antiguo también conserva formas de dual (vit «nosotros dos», þit «vosotros dos»).', en: 'Old Norse also retains dual pronouns (vit "we two", þit "you two").' } }
    ]
  }
];

export const ALL_SCRIPT_ITEMS = SCRIPTS.flatMap((s) =>
  s.items.map((item) => ({
    ...item,
    scriptId: s.id,
    scriptSlug: s.slug,
    fontClass: s.fontClass,
    dir: s.dir,
    scriptTitle: s.title,
    sources: s.sources,
    isFreeScript: s.isFree
  }))
);

export function getScriptById(id) {
  return SCRIPTS.find((s) => s.id === id) || SCRIPTS[0];
}

export function getItemById(id) {
  return ALL_SCRIPT_ITEMS.find((item) => item.id === id) || null;
}

export function isItemUnlocked(item, scriptId, unlockedProducts, demoUnlock) {
  if (demoUnlock) return true;
  if (unlockedProducts.includes('coleccion')) return true;
  const script = getScriptById(scriptId);
  if (script.isFree || unlockedProducts.includes(script.id)) return true;
  const idx = script.items.findIndex((i) => i.id === item.id);
  return idx >= 0 && idx < script.previewCount;
}
