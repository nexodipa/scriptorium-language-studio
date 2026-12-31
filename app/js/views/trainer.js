/* Scriptorium — Pillar 1B & 1C: SM-2 Trainer, Daily Goal, Configurable Quiz & Calligraphy host */
import { SCRIPTS, ALL_SCRIPT_ITEMS, isItemUnlocked } from '../data/scripts.js';
import { M1_VOCAB, M2_VOCAB, M3_VOCAB } from '../data/latin-course.js';
import { GRC_VOCAB } from '../data/greek-course.js';
import { getState, saveSm2Review, updateDailyGoal } from '../state.js';
import { reviewCard, previewIntervals, isDue, isMastered } from '../sm2.js';
import { t, pick, escapeHtml } from '../i18n.js';
import { renderCalligraphyStudio } from './calligraphy.js';

let activeTab = 'sm2';
let activeDeck = 'H00';
let reviewAllMode = false;
let isRevealed = false;
let currentCardId = null;

// Configurable Quiz state
let quizScope = 'all';
let quizCount = 10;
let quizQueue = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizSelected = null;
let quizMissed = [];

export function setTrainerState(opts = {}) {
  if (opts.tab) activeTab = opts.tab;
  if (opts.deck) {
    activeDeck = opts.deck;
    reviewAllMode = false;
    isRevealed = false;
    currentCardId = null;
  }
}

function buildDeckCards(deckId, state) {
  if (deckId === 'latin-m1' || deckId === 'latin-m2' || deckId === 'latin-m3') {
    const src = deckId === 'latin-m1' ? M1_VOCAB : (deckId === 'latin-m2' ? M2_VOCAB : M3_VOCAB);
    const label = deckId === 'latin-m1' ? 'Módulo 1' : (deckId === 'latin-m2' ? 'Módulo 2' : 'Módulo 3 · Fedro');
    return src.map((v) => ({
      id: v.id,
      front: v.lemma,
      frontSub: v.decl,
      fontClass: 'script-latin',
      dir: 'ltr',
      translit: v.decl,
      answer: pick(v.gloss, state.lang),
      note: '',
      disputed: false,
      source: `Scriptorium Latín · ${label}`
    }));
  }

  if (deckId === 'greek-m1') {
    return GRC_VOCAB.map((v) => ({
      id: v.id,
      front: v.lemma,
      frontSub: v.decl,
      fontClass: 'script-greek',
      dir: 'ltr',
      translit: v.translit,
      answer: pick(v.gloss, state.lang),
      note: '',
      disputed: false,
      source: 'Scriptorium Griego antiguo · M0–1'
    }));
  }

  const pool = deckId === 'saved'
    ? ALL_SCRIPT_ITEMS.filter((i) => state.bookmarks.includes(i.id))
    : ALL_SCRIPT_ITEMS.filter((i) => i.scriptId === deckId);

  return pool
    .filter((item) => isItemUnlocked(item, item.scriptId, state.unlockedProducts, state.demoUnlock))
    .map((item) => ({
      id: item.id,
      front: item.glyph,
      frontSub: `${item.scriptId} · ${item.code}`,
      fontClass: item.fontClass,
      dir: item.dir,
      translit: item.translit,
      answer: `${pick(item.label, state.lang)} (${item.ipa})`,
      note: pick(item.note, state.lang),
      disputed: item.disputed,
      source: item.sources[0] || ''
    }));
}

export function renderTrainer(root, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  root.innerHTML = `
    <section class="view-header">
      <div class="view-header__copy">
        <p class="kicker">${escapeHtml(copy.practicar.kicker)}</p>
        <h1>${escapeHtml(copy.practicar.title)}</h1>
        <p class="muted">${escapeHtml(copy.practicar.lead)}</p>
      </div>
    </section>

    <div class="tabs" id="trainer-tabs">
      <div class="tablist" role="tablist" aria-label="${escapeHtml(copy.nav.practicar)}">
        <button type="button" role="tab" id="tab-sm2" aria-selected="${activeTab === 'sm2'}" data-tab-target="sm2">${escapeHtml(copy.practicar.tabSm2)}</button>
        <button type="button" role="tab" id="tab-quiz" aria-selected="${activeTab === 'quiz'}" data-tab-target="quiz">${escapeHtml(copy.practicar.tabQuiz)}</button>
        <button type="button" role="tab" id="tab-calligraphy" aria-selected="${activeTab === 'calligraphy'}" data-tab-target="calligraphy">${escapeHtml(copy.practicar.tabCalligraphy)}</button>
      </div>

      <div role="tabpanel" aria-labelledby="tab-sm2" id="panel-sm2" ${activeTab === 'sm2' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="sm2-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="tab-quiz" id="panel-quiz" ${activeTab === 'quiz' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="quiz-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="tab-calligraphy" id="panel-calligraphy" ${activeTab === 'calligraphy' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="calligraphy-mount"></div>
      </div>
    </div>
  `;

  ctx.initTabs(root.querySelector('#trainer-tabs'), (tabId) => {
    activeTab = tabId;
    if (tabId === 'calligraphy') {
      renderCalligraphyStudio(root.querySelector('#calligraphy-mount'), ctx);
    }
  });

  renderSm2Pane(root.querySelector('#sm2-mount'), ctx);
  renderQuizPane(root.querySelector('#quiz-mount'), ctx);
  renderCalligraphyStudio(root.querySelector('#calligraphy-mount'), ctx);
}

function renderSm2Pane(mount, ctx) {
  if (!mount) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  const cards = buildDeckCards(activeDeck, state);
  const dueCards = cards.filter((c) => isDue(state.sm2[c.id]));
  const masteredCount = cards.filter((c) => isMastered(state.sm2[c.id])).length;
  const queue = reviewAllMode ? cards : dueCards;

  let activeCard = queue.find((c) => c.id === currentCardId) || queue[0] || null;
  currentCardId = activeCard ? activeCard.id : null;
  const intervals = activeCard ? previewIntervals(state.sm2[activeCard.id]) : null;

  const dailyCount = Number(state.stats?.dailyCount) || 0;
  const dailyGoal = Number(state.stats?.dailyGoal) || 15;
  const streakDays = Number(state.stats?.streakDays) || 0;
  const pct = Math.min(100, Math.round((dailyCount / Math.max(1, dailyGoal)) * 100));

  mount.innerHTML = `
    <div class="goal-strip panel panel--bone">
      <div class="goal-strip__info">
        <span class="small"><strong>${escapeHtml(copy.practicar.dailyProgress)}: ${dailyCount} / ${dailyGoal}</strong> · ${escapeHtml(copy.practicar.streakLabel)}: <strong>${streakDays}d</strong></span>
        <div class="goal-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="goal-bar__fill" style="width:${pct}%"></div>
        </div>
      </div>
      <label class="small" style="display:flex;align-items:center;gap:0.4rem;">
        <span class="muted">${escapeHtml(copy.practicar.dailyGoalLabel)}:</span>
        <select class="select" id="sm2-goal-select" style="min-height:36px;padding:0.2rem 0.5rem;">
          ${[10, 15, 25, 40].map((g) => `<option value="${g}" ${dailyGoal === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
      </label>
    </div>

    <div class="controls-bar">
      <label class="stack-sm" style="min-width:230px;">
        <span class="kicker">${escapeHtml(copy.practicar.deckLabel)}</span>
        <select class="select" id="sm2-deck-select">
          ${SCRIPTS.map((s) => `<option value="${s.id}" ${activeDeck === s.id ? 'selected' : ''}>${escapeHtml(pick(s.title, lang))} (${s.id})</option>`).join('')}
          <option value="latin-m1" ${activeDeck === 'latin-m1' ? 'selected' : ''}>${lang === 'en' ? 'Latin Module 1 Vocabulary' : 'Vocabulario Latín Módulo 1'}</option>
          <option value="latin-m2" ${activeDeck === 'latin-m2' ? 'selected' : ''}>${lang === 'en' ? 'Latin Module 2 (Past Tenses)' : 'Vocabulario Latín Módulo 2'}</option>
          <option value="latin-m3" ${activeDeck === 'latin-m3' ? 'selected' : ''}>${lang === 'en' ? 'Latin Module 3 (Phaedrus I.1)' : 'Vocabulario Latín Módulo 3'}</option>
          <option value="greek-m1" ${activeDeck === 'greek-m1' ? 'selected' : ''}>${lang === 'en' ? 'Ancient Greek M0–1 Vocabulary' : 'Vocabulario Griego antiguo'}</option>
          <option value="saved" ${activeDeck === 'saved' ? 'selected' : ''}>★ ${escapeHtml(copy.atlas.savedOnly)} (${state.bookmarks.length})</option>
        </select>
      </label>
      <div class="stats-strip" style="margin:0;flex:1;">
        <div class="stat-item"><b>${dueCards.length}</b><span>${escapeHtml(copy.practicar.due)}</span></div>
        <div class="stat-item"><b>${masteredCount}</b><span>${escapeHtml(copy.practicar.mastered)}</span></div>
        <div class="stat-item"><b>${cards.length}</b><span>${escapeHtml(copy.practicar.total)}</span></div>
      </div>
    </div>

    ${!cards.length ? `
      <div class="panel" style="text-align:center;">
        <p class="muted">${lang === 'en' ? 'No unlocked cards in this deck yet. Bookmark signs in Atlas or activate a sheet license.' : 'Aún no hay tarjetas desbloqueadas en este mazo. Guarda signos en el Atlas o activa tu licencia.'}</p>
      </div>
    ` : !activeCard ? `
      <div class="panel" style="text-align:center;display:grid;gap:0.85rem;justify-items:center;">
        <h2>${escapeHtml(copy.practicar.allCaughtUp)}</h2>
        <p class="muted" style="max-width:46ch;">${escapeHtml(copy.practicar.allCaughtUpDesc)}</p>
        <button type="button" class="btn btn--solid" id="sm2-review-all">${escapeHtml(copy.practicar.practiceAnyway)}</button>
      </div>
    ` : `
      <div class="flashcard-stage">
        <button type="button" class="flashcard" id="sm2-card-btn" aria-expanded="${isRevealed}">
          <span class="kicker">${escapeHtml(activeCard.frontSub)}</span>
          <span class="flashcard__front-glyph ${escapeHtml(activeCard.fontClass)}" dir="${escapeHtml(activeCard.dir)}">${escapeHtml(activeCard.front)}</span>
          ${isRevealed ? `
            <div class="flashcard__answer">
              <div style="font-size:1.3rem;font-family:var(--font-display);font-weight:700;color:var(--crimson-d);">${escapeHtml(activeCard.translit)}</div>
              <div><strong>${escapeHtml(activeCard.answer)}</strong></div>
              ${activeCard.note ? `<p class="small ${activeCard.disputed ? 'panel--note' : 'muted'}">${activeCard.disputed ? `<strong>${escapeHtml(copy.badges.disputed)}:</strong> ` : ''}${escapeHtml(activeCard.note)}</p>` : ''}
              ${activeCard.source ? `<p class="small muted">${escapeHtml(activeCard.source)}</p>` : ''}
            </div>
          ` : `<span class="small muted" style="margin-top:0.75rem;">${escapeHtml(copy.practicar.tapHint)}</span>`}
        </button>

        ${!isRevealed ? `
          <button type="button" class="btn btn--ink" id="sm2-reveal-btn">${escapeHtml(copy.practicar.reveal)}</button>
        ` : `
          <div class="rating-row" role="group" aria-label="${lang === 'en' ? 'Rate recall quality' : 'Califica tu recuerdo'}">
            <button type="button" class="rate-btn rate-btn--again" data-rate="0"><span>${escapeHtml(copy.practicar.rateAgain)}</span><small>${intervals[0]}${copy.practicar.dayUnit}</small></button>
            <button type="button" class="rate-btn rate-btn--hard" data-rate="3"><span>${escapeHtml(copy.practicar.rateHard)}</span><small>${intervals[3]}${copy.practicar.dayUnit}</small></button>
            <button type="button" class="rate-btn rate-btn--good" data-rate="4"><span>${escapeHtml(copy.practicar.rateGood)}</span><small>${intervals[4]}${copy.practicar.dayUnit}</small></button>
            <button type="button" class="rate-btn rate-btn--easy" data-rate="5"><span>${escapeHtml(copy.practicar.rateEasy)}</span><small>${intervals[5]}${copy.practicar.dayUnit}</small></button>
          </div>
        `}
      </div>
    `}
  `;

  mount.querySelector('#sm2-goal-select')?.addEventListener('change', (e) => {
    updateDailyGoal(Number(e.target.value)).catch(() => null);
    renderSm2Pane(mount, ctx);
  });

  mount.querySelector('#sm2-deck-select')?.addEventListener('change', (e) => {
    activeDeck = e.target.value;
    reviewAllMode = false;
    isRevealed = false;
    currentCardId = null;
    renderSm2Pane(mount, ctx);
  });

  mount.querySelector('#sm2-review-all')?.addEventListener('click', () => {
    reviewAllMode = true;
    isRevealed = false;
    currentCardId = null;
    renderSm2Pane(mount, ctx);
  });

  const reveal = () => {
    isRevealed = true;
    renderSm2Pane(mount, ctx);
  };
  mount.querySelector('#sm2-card-btn')?.addEventListener('click', () => {
    if (!isRevealed) reveal();
  });
  mount.querySelector('#sm2-reveal-btn')?.addEventListener('click', reveal);

  mount.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!activeCard) return;
      const quality = Number(btn.dataset.rate);
      const next = reviewCard(state.sm2[activeCard.id], quality);
      const deckCode = activeDeck === 'saved' ? (activeCard.frontSub.split(' ')[0] || 'H00') : activeDeck;
      try {
        await saveSm2Review(activeCard.id, next, deckCode);
      } catch (err) {
        ctx.handleAuthError(err);
        return;
      }
      if (reviewAllMode) {
        const idx = queue.findIndex((c) => c.id === activeCard.id);
        currentCardId = queue[idx + 1]?.id || null;
        if (!currentCardId) reviewAllMode = false;
      } else {
        currentCardId = null;
      }
      isRevealed = false;
      renderSm2Pane(mount, ctx);
    });
  });
}

const PHILOLOGY_BANK = [
  {
    id: 'ph-lat-acc',
    scope: 'latin-grammar',
    tag: 'LAT · CASOS',
    prompt: { es: '¿Qué caso marca habitualmente el objeto directo singular en 1.ª y 2.ª declinación latina?', en: 'Which case marks the singular direct object in Latin 1st & 2nd declensions?' },
    options: [
      { id: 'a', main: '-am / -um', sub: { es: 'Acusativo singular', en: 'Accusative singular' } },
      { id: 'b', main: '-a / -us', sub: { es: 'Nominativo singular', en: 'Nominative singular' } },
      { id: 'c', main: '-ārum / -ōrum', sub: { es: 'Genitivo plural', en: 'Genitive plural' } },
      { id: 'd', main: '-t / -nt', sub: { es: 'Desinencias verbales', en: 'Verb endings' } }
    ],
    answer: 'a',
    explain: { es: 'En singular, el acusativo suele acabar en -m (puellam, dominum).', en: 'In singular, accusative typically ends in -m (puellam, dominum).' },
    source: 'Allen & Greenough §§43–45'
  },
  {
    id: 'ph-lat-imp',
    scope: 'latin-grammar',
    tag: 'LAT · M2',
    prompt: { es: '¿Qué indica el infijo -bā- en «portābat»?', en: 'What does the infix -bā- indicate in "portābat"?' },
    options: [
      { id: 'a', main: 'Imperfecto', sub: { es: 'Pasado continuo / habitual', en: 'Ongoing / habitual past' } },
      { id: 'b', main: 'Perfecto', sub: { es: 'Acción puntual completada', en: 'Completed past' } },
      { id: 'c', main: 'Presente', sub: { es: 'Acción actual', en: 'Present action' } },
      { id: 'd', main: 'Participio', sub: { es: 'Adjetivo verbal', en: 'Verbal adjective' } }
    ],
    answer: 'a',
    explain: { es: 'portābat = 3.ª sg. imperfecto activo («llevaba»).', en: 'portābat = 3rd sg. imperfect active ("was carrying").' },
    source: 'Allen & Greenough §169'
  },
  {
    id: 'ph-lat-aci',
    scope: 'latin-grammar',
    tag: 'LAT · M3',
    prompt: { es: 'En la construcción AcI («dīxit agnum aquam turbāre»), ¿en qué caso va el sujeto del infinitivo?', en: 'In AcI ("dīxit agnum aquam turbāre"), what case is the subject of the infinitive?' },
    options: [
      { id: 'a', main: 'Acusativo', sub: { es: 'agnum', en: 'agnum' } },
      { id: 'b', main: 'Nominativo', sub: { es: 'agnus', en: 'agnus' } },
      { id: 'c', main: 'Dativo', sub: { es: 'sibi', en: 'sibi' } },
      { id: 'd', main: 'Ablativo', sub: { es: 'sitī', en: 'sitī' } }
    ],
    answer: 'a',
    explain: { es: 'AcI = Accusātīvus cum īnfīnītīvō: sujeto en acusativo + verbo en infinitivo.', en: 'AcI = Accusative + Infinitive.' },
    source: 'Allen & Greenough §459'
  },
  {
    id: 'ph-lat-quan',
    scope: 'latin-grammar',
    tag: 'LAT · M0',
    prompt: { es: 'En latín clásico, ¿qué distingue «videt» de «vīdit»?', en: 'In Classical Latin, what distinguishes "videt" from "vīdit"?' },
    options: [
      { id: 'a', main: 'vīdit = vio (perfecto)', sub: { es: 'Raíz vīd- con vocal larga ī', en: 'Long ī stem vīd-' } },
      { id: 'b', main: 'videt = vio (perfecto)', sub: { es: 'Presente inverso', en: 'Inverse present' } },
      { id: 'c', main: 'Son sinónimos exactos', sub: { es: 'Solo cambia la ortografía', en: 'Spelling only' } },
      { id: 'd', main: 'vīdit = verá (futuro)', sub: { es: 'Tiempo futuro', en: 'Future tense' } }
    ],
    answer: 'a',
    explain: { es: 'La cantidad vocálica (ī larga) cambia tanto el tiempo como la pronunciación.', en: 'Vowel length (long ī) differentiates present from perfect.' },
    source: 'W. S. Allen, Vox Latina'
  },
  {
    id: 'ph-grc-br',
    scope: 'greek-starter',
    tag: 'GRC · M0',
    prompt: { es: '¿Qué sonido añade el espíritu áspero (ἁ) en griego ático clásico?', en: 'What sound does rough breathing (ἁ) add in Classical Attic Greek?' },
    options: [
      { id: 'a', main: '/h/ inicial', sub: { es: 'Como en ὁ (ho)', en: 'As in ὁ (ho)' } },
      { id: 'b', main: 'Sin sonido extra', sub: { es: 'Ese es el espíritu suave ἀ', en: 'That is smooth ἀ' } },
      { id: 'c', main: 'Vocal larga', sub: { es: 'Solo cambia duración', en: 'Length only' } },
      { id: 'd', main: 'Nasalisación', sub: { es: 'Gamma nasal', en: 'Nasal gamma' } }
    ],
    answer: 'a',
    explain: { es: 'El espíritu áspero indica aspiración glotal /h/ inicial (ej. ἡ σοφία = hē sophía).', en: 'Rough breathing signals initial /h/ (e.g., ἡ σοφία = hē sophía).' },
    source: 'H. W. Smyth §9'
  },
  {
    id: 'ph-grc-sig',
    scope: 'greek-starter',
    tag: 'GRC · M0',
    prompt: { es: '¿Dónde se escribe la forma «ς» (sigma final)?', en: 'Where is the form "ς" (final sigma) written?' },
    options: [
      { id: 'a', main: 'Solo al final de palabra', sub: { es: 'Ej. λόγος', en: 'e.g., λόγος' } },
      { id: 'b', main: 'Solo al inicio', sub: { es: 'Ej. σοφία', en: 'e.g., σοφία' } },
      { id: 'c', main: 'En mayúsculas', sub: { es: 'Σ es minúscula', en: 'Σ is lowercase' } },
      { id: 'd', main: 'Antes de vocal', sub: { es: 'Regla de eufonía', en: 'Euphony rule' } }
    ],
    answer: 'a',
    explain: { es: 'σ aparece al inicio y medio; ς únicamente al cierre de palabra.', en: 'σ is initial/medial; ς occurs solely at word end.' },
    source: 'H. W. Smyth §1'
  },
  {
    id: 'ph-he-sofit',
    scope: 'H05',
    tag: 'H05 · SOFIT',
    prompt: { es: 'En arameo–hebreo cuadrado, ¿cuál es la forma final (sofit) de מ (mem, valor 40)?', en: 'In Aramaic–Hebrew square script, what is the final (sofit) form of מ (mem, 40)?' },
    options: [
      { id: 'a', main: 'ם', sub: { es: 'Mem sofit (cerrada)', en: 'Closed mem sofit' } },
      { id: 'b', main: 'ן', sub: { es: 'Nun sofit', en: 'Nun sofit' } },
      { id: 'c', main: 'ך', sub: { es: 'Kaf sofit', en: 'Kaf sofit' } },
      { id: 'd', main: 'ץ', sub: { es: 'Ṣade sofit', en: 'Ṣade sofit' } }
    ],
    answer: 'a',
    explain: { es: 'Las 5 letras sofit son ך ם ן ף ץ; ם es la final de מ.', en: 'The 5 sofit forms are ך ם ן ף ץ; ם closes מ.' },
    source: 'Rosenthal, Biblical Aramaic'
  },
  {
    id: 'ph-ru-aett',
    scope: 'H04',
    tag: 'H04 · ÆTT',
    prompt: { es: '¿A qué ætt pertenece la primera secuencia ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ?', en: 'Which ætt holds the opening sequence ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ?' },
    options: [
      { id: 'a', main: 'Ætt 1 (Freyr)', sub: { es: 'Runas 1.1–1.8', en: 'Runes 1.1–1.8' } },
      { id: 'b', main: 'Ætt 2 (Hagall)', sub: { es: 'Runas 2.1–2.8', en: 'Runes 2.1–2.8' } },
      { id: 'c', main: 'Ætt 3 (Týr)', sub: { es: 'Runas 3.1–3.8', en: 'Runes 3.1–3.8' } },
      { id: 'd', main: 'Futhark joven', sub: { es: '16 runas', en: '16 runes' } }
    ],
    answer: 'a',
    explain: { es: 'El futhark antiguo se divide en tres grupos de 8 runas (ætts); el primero comienza con ᚠ (*fehu).', en: 'Elder Futhark divides into three groups of 8 runes (ætts); Ætt 1 begins with ᚠ.' },
    source: 'Barnes, Runes (2012)'
  }
];

function buildQuizRound(state, scope, count) {
  const customPool = scope === 'all'
    ? PHILOLOGY_BANK
    : PHILOLOGY_BANK.filter((q) => q.scope === scope);

  let scriptPool = [];
  if (scope !== 'latin-grammar' && scope !== 'greek-starter') {
    scriptPool = ALL_SCRIPT_ITEMS.filter((item) =>
      (scope === 'all' || item.scriptId === scope)
      && isItemUnlocked(item, item.scriptId, state.unlockedProducts, state.demoUnlock)
    );
  }

  const questions = [];
  const shuffledCustom = [...customPool].sort(() => Math.random() - 0.5);
  const customTake = scope === 'latin-grammar' || scope === 'greek-starter'
    ? Math.min(count, shuffledCustom.length)
    : Math.min(Math.max(1, Math.floor(count / 3)), shuffledCustom.length);

  for (const ph of shuffledCustom.slice(0, customTake)) {
    questions.push({
      kind: 'philology',
      id: ph.id,
      tag: ph.tag,
      prompt: ph.prompt,
      options: [...ph.options].sort(() => Math.random() - 0.5),
      answer: ph.answer,
      explain: ph.explain,
      source: ph.source
    });
  }

  const remaining = Math.max(0, count - questions.length);
  const shuffledItems = [...scriptPool].sort(() => Math.random() - 0.5).slice(0, remaining);
  shuffledItems.forEach((item, idx) => {
    const mode = idx % 2 === 0 ? 'glyph-to-translit' : 'translit-to-glyph';
    const sameScript = scriptPool.filter((x) => x.id !== item.id && x.scriptId === item.scriptId);
    const distractorsSource = sameScript.length >= 3 ? sameScript : ALL_SCRIPT_ITEMS.filter((x) => x.id !== item.id);
    const distractors = [...distractorsSource].sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...distractors, item].sort(() => Math.random() - 0.5);
    questions.push({ kind: 'glyph', id: item.id, item, mode, options });
  });

  return questions.sort(() => Math.random() - 0.5);
}

function renderQuizPane(mount, ctx) {
  if (!mount) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  if (!quizQueue.length) {
    mount.innerHTML = `
      <div class="panel stack" style="max-width:640px;margin-inline:auto;text-align:center;justify-items:center;">
        <h2>${escapeHtml(copy.practicar.tabQuiz)}</h2>
        <p class="muted">${escapeHtml(copy.practicar.quizHint)}</p>
        <div class="controls-bar" style="justify-content:center;margin-bottom:0;">
          <label class="stack-sm" style="text-align:left;">
            <span class="kicker">${escapeHtml(copy.practicar.quizScopeLabel)}</span>
            <select class="select" id="quiz-scope-select">
              <option value="all" ${quizScope === 'all' ? 'selected' : ''}>${lang === 'en' ? 'Mixed (scripts + grammar)' : 'Mixto (escrituras + gramática)'}</option>
              <option value="latin-grammar" ${quizScope === 'latin-grammar' ? 'selected' : ''}>${lang === 'en' ? 'Latin Grammar (M0–M3)' : 'Gramática latina (M0–M3)'}</option>
              <option value="greek-starter" ${quizScope === 'greek-starter' ? 'selected' : ''}>${lang === 'en' ? 'Ancient Greek (M0–1)' : 'Griego antiguo (M0–1)'}</option>
              ${SCRIPTS.map((s) => `<option value="${s.id}" ${quizScope === s.id ? 'selected' : ''}>${s.id} · ${escapeHtml(pick(s.title, lang))}</option>`).join('')}
            </select>
          </label>
          <label class="stack-sm" style="text-align:left;">
            <span class="kicker">${escapeHtml(copy.practicar.quizCountLabel)}</span>
            <select class="select" id="quiz-count-select">
              ${[5, 10, 15].map((n) => `<option value="${n}" ${quizCount === n ? 'selected' : ''}>${n}</option>`).join('')}
            </select>
          </label>
        </div>
        <button type="button" class="btn btn--solid" id="quiz-start-btn">${escapeHtml(copy.practicar.quizStart)}</button>
      </div>
    `;
    mount.querySelector('#quiz-scope-select')?.addEventListener('change', (e) => { quizScope = e.target.value; });
    mount.querySelector('#quiz-count-select')?.addEventListener('change', (e) => { quizCount = Number(e.target.value) || 10; });
    mount.querySelector('#quiz-start-btn')?.addEventListener('click', () => {
      quizQueue = buildQuizRound(getState(), quizScope, quizCount);
      quizIndex = 0;
      quizScore = 0;
      quizMissed = [];
      quizAnswered = false;
      quizSelected = null;
      renderQuizPane(mount, ctx);
    });
    return;
  }

  if (quizIndex >= quizQueue.length) {
    mount.innerHTML = `
      <div class="panel stack" style="max-width:580px;margin-inline:auto;text-align:center;justify-items:center;">
        <p class="kicker">${escapeHtml(copy.practicar.quizScore)}</p>
        <h2 style="font-size:3rem;">${quizScore} / ${quizQueue.length}</h2>
        <p class="muted">${quizScore / quizQueue.length >= 0.8 ? (lang === 'en' ? 'Strong philological recall.' : 'Excelente precisión filológica.') : (lang === 'en' ? 'Review missed items or drill SM-2 to lock them in.' : 'Repasa los fallos o practica SM-2 para fijarlos.')}</p>
        <div class="controls-bar" style="justify-content:center;margin-bottom:0;">
          ${quizMissed.length ? `<button type="button" class="btn btn--ink" id="quiz-retry-missed">${escapeHtml(copy.practicar.quizRetryMissed)} (${quizMissed.length})</button>` : ''}
          <button type="button" class="btn btn--solid" id="quiz-restart-btn">${escapeHtml(copy.practicar.quizStart)}</button>
          <button type="button" class="btn btn--ghost" id="quiz-config-btn">${lang === 'en' ? 'Change topic' : 'Cambiar tema'}</button>
        </div>
      </div>
    `;
    mount.querySelector('#quiz-retry-missed')?.addEventListener('click', () => {
      quizQueue = [...quizMissed];
      quizMissed = [];
      quizIndex = 0;
      quizScore = 0;
      quizAnswered = false;
      quizSelected = null;
      renderQuizPane(mount, ctx);
    });
    mount.querySelector('#quiz-restart-btn')?.addEventListener('click', () => {
      quizQueue = buildQuizRound(getState(), quizScope, quizCount);
      quizMissed = [];
      quizIndex = 0;
      quizScore = 0;
      quizAnswered = false;
      quizSelected = null;
      renderQuizPane(mount, ctx);
    });
    mount.querySelector('#quiz-config-btn')?.addEventListener('click', () => {
      quizQueue = [];
      renderQuizPane(mount, ctx);
    });
    return;
  }

  const q = quizQueue[quizIndex];
  const isPhil = q.kind === 'philology';
  const promptText = isPhil
    ? pick(q.prompt, lang)
    : (q.mode === 'glyph-to-translit'
      ? (lang === 'en' ? 'Select the transliteration / value of this sign:' : 'Elige la transliteración o valor de este signo:')
      : (lang === 'en' ? `Which sign corresponds to «${q.item.translit}» (${pick(q.item.label, lang)})?` : `¿Qué signo corresponde a «${q.item.translit}» (${pick(q.item.label, lang)})?`));

  const correctId = isPhil ? q.answer : q.item.id;
  const tagText = isPhil ? q.tag : q.item.scriptId;

  mount.innerHTML = `
    <div class="panel stack" style="max-width:680px;margin-inline:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;">
        <span class="kicker">${escapeHtml(tagText)} · ${quizIndex + 1} / ${quizQueue.length}</span>
        <span class="badge badge--free">${lang === 'en' ? 'Score' : 'Aciertos'}: ${quizScore}</span>
      </div>
      <h2 style="font-size:1.45rem;">${escapeHtml(promptText)}</h2>
      ${!isPhil && q.mode === 'glyph-to-translit' ? `
        <div class="${escapeHtml(q.item.fontClass)}" dir="${escapeHtml(q.item.dir)}" style="font-size:4.2rem;line-height:1.15;text-align:center;padding:0.75rem;background:var(--bone);border:1.5px solid var(--line);border-radius:var(--r);">${escapeHtml(q.item.glyph)}</div>
      ` : ''}

      <div class="quiz-options">
        ${q.options.map((opt) => {
          const isChosen = quizSelected === opt.id;
          const isCorrect = opt.id === correctId;
          const cls = quizAnswered ? (isCorrect ? 'is-correct' : (isChosen ? 'is-wrong' : '')) : '';
          return `
            <button type="button" class="quiz-option ${cls}" data-opt-id="${escapeHtml(opt.id)}" ${quizAnswered ? 'disabled' : ''}>
              ${isPhil
                ? `<span><strong>${escapeHtml(opt.main)}</strong> — <span class="small muted">${escapeHtml(pick(opt.sub, lang))}</span></span>`
                : (q.mode === 'glyph-to-translit'
                  ? `<span><strong>${escapeHtml(opt.translit)}</strong> — <span class="small muted">${escapeHtml(pick(opt.label, lang))}</span></span>`
                  : `<span class="${escapeHtml(opt.fontClass)}" dir="${escapeHtml(opt.dir)}" style="font-size:2rem;line-height:1;">${escapeHtml(opt.glyph)}</span> <span class="small muted">${escapeHtml(opt.code)}</span>`)}
            </button>
          `;
        }).join('')}
      </div>

      ${quizAnswered ? `
        <div class="panel--note">
          <strong>${quizSelected === correctId ? escapeHtml(copy.practicar.quizCorrect) : escapeHtml(copy.practicar.quizWrong)}</strong>
          <p class="small" style="margin-top:0.25rem;">${isPhil ? escapeHtml(pick(q.explain, lang)) : `${escapeHtml(q.item.translit)} · ${escapeHtml(q.item.ipa)} — ${escapeHtml(pick(q.item.note, lang))}`}</p>
          <p class="small muted" style="margin-top:0.25rem;">${escapeHtml(isPhil ? q.source : (q.item.sources[0] || ''))}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn--ink" id="quiz-next-btn">${escapeHtml(quizIndex + 1 >= quizQueue.length ? copy.practicar.quizFinish : copy.practicar.quizNext)}</button>
        </div>
      ` : ''}
    </div>
  `;

  mount.querySelectorAll('[data-opt-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      quizAnswered = true;
      quizSelected = btn.dataset.optId;
      if (quizSelected === correctId) {
        quizScore += 1;
      } else {
        quizMissed.push(q);
      }
      renderQuizPane(mount, ctx);
    });
  });

  mount.querySelector('#quiz-next-btn')?.addEventListener('click', () => {
    quizIndex += 1;
    quizAnswered = false;
    quizSelected = null;
    renderQuizPane(mount, ctx);
  });
}
