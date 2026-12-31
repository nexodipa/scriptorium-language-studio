/* Scriptorium — Pillar 2: Interactive Classical Latin (M0–M3), Ancient Greek (M0–1) & Tutor */
import {
  MODULE_0_RULES,
  STRESS_WORDS,
  M0_SOUND_QUIZ,
  M1_VOCAB,
  M1_READING,
  M1_EXERCISES,
  M2_RULES,
  M2_VOCAB,
  M2_READING,
  M2_EXERCISES,
  M3_RULES,
  M3_VOCAB,
  M3_READING,
  M3_EXERCISES,
  M2_M3_ROADMAP
} from '../data/latin-course.js';
import {
  GRC_RULES,
  GRC_VOCAB,
  GRC_READING,
  GRC_EXERCISES
} from '../data/greek-course.js';
import { getState, markExerciseComplete } from '../state.js';
import { t, pick, escapeHtml } from '../i18n.js';
import { renderTutorPane } from './tutor.js';

const VALID_TABS = new Set(['m0', 'm1', 'm2', 'm3', 'grc', 'tutor']);
let activeTab = 'm1';
let showMacrons = true;
let showTranslations = false;
let selectedTokenM1 = { line: 7, idx: 1 };
let selectedTokenM2 = { line: 3, idx: 2 };
let selectedTokenM3 = { line: 3, idx: 2 }; // agnum
let selectedTokenGrc = { line: 1, idx: 1 }; // φιλόσοφος
let stressAnswers = {};
let m0QuizAnswers = {};
let m1Answers = {};
let m2Answers = {};
let m3Answers = {};
let grcAnswers = {};

export function setClassicsTab(tab) {
  if (VALID_TABS.has(tab)) activeTab = tab;
}

function speakText(text, langCode = 'it-IT') {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode;
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  } catch { /* ignore */ }
}

export function renderClassics(root, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  root.innerHTML = `
    <section class="view-header">
      <div class="view-header__copy">
        <p class="kicker">${escapeHtml(copy.clasicas.kicker)}</p>
        <h1>${escapeHtml(copy.clasicas.title)}</h1>
        <p class="muted">${escapeHtml(copy.clasicas.lead)}</p>
      </div>
    </section>

    <div class="tabs" id="classics-tabs">
      <div class="tablist" role="tablist" aria-label="${escapeHtml(copy.nav.clasicas)}">
        <button type="button" role="tab" id="ctab-m0" aria-selected="${activeTab === 'm0'}" data-tab-target="m0">${escapeHtml(copy.clasicas.tabM0)}</button>
        <button type="button" role="tab" id="ctab-m1" aria-selected="${activeTab === 'm1'}" data-tab-target="m1">${escapeHtml(copy.clasicas.tabM1)}</button>
        <button type="button" role="tab" id="ctab-m2" aria-selected="${activeTab === 'm2'}" data-tab-target="m2">${escapeHtml(copy.clasicas.tabM2)}</button>
        <button type="button" role="tab" id="ctab-m3" aria-selected="${activeTab === 'm3'}" data-tab-target="m3">${escapeHtml(copy.clasicas.tabM3)}</button>
        <button type="button" role="tab" id="ctab-grc" aria-selected="${activeTab === 'grc'}" data-tab-target="grc">${escapeHtml(copy.clasicas.tabGrc)}</button>
        <button type="button" role="tab" id="ctab-tutor" aria-selected="${activeTab === 'tutor'}" data-tab-target="tutor">${escapeHtml(copy.clasicas.tabTutor)}</button>
      </div>

      <div role="tabpanel" aria-labelledby="ctab-m0" id="cpanel-m0" ${activeTab === 'm0' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="m0-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="ctab-m1" id="cpanel-m1" ${activeTab === 'm1' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="m1-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="ctab-m2" id="cpanel-m2" ${activeTab === 'm2' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="m2-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="ctab-m3" id="cpanel-m3" ${activeTab === 'm3' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="m3-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="ctab-grc" id="cpanel-grc" ${activeTab === 'grc' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="grc-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="ctab-tutor" id="cpanel-tutor" ${activeTab === 'tutor' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="tutor-mount"></div>
      </div>
    </div>
  `;

  ctx.initTabs(root.querySelector('#classics-tabs'), (tabId) => {
    activeTab = tabId;
  });

  renderM0(root.querySelector('#m0-mount'), ctx);
  renderReaderModule(root.querySelector('#m1-mount'), ctx, {
    modId: 'm1',
    deckId: 'latin-m1',
    scriptClass: 'script-latin',
    speechLang: 'it-IT',
    speechHint: copy.clasicas.listenHint,
    langLabel: lang === 'en' ? 'Latin' : 'latina',
    title: copy.clasicas.m1ReaderTitle,
    lead: copy.clasicas.m1ReaderLead,
    reading: M1_READING,
    exercises: M1_EXERCISES,
    answers: m1Answers,
    selected: selectedTokenM1,
    setSelected: (sel) => { selectedTokenM1 = sel; },
    vocab: M1_VOCAB,
    vocabTitle: copy.clasicas.vocabTitle,
    hasMacrons: true,
    showRoadmap: false
  });
  renderReaderModule(root.querySelector('#m2-mount'), ctx, {
    modId: 'm2',
    deckId: 'latin-m2',
    scriptClass: 'script-latin',
    speechLang: 'it-IT',
    speechHint: copy.clasicas.listenHint,
    langLabel: lang === 'en' ? 'Latin' : 'latina',
    title: copy.clasicas.m2ReaderTitle,
    lead: copy.clasicas.m2ReaderLead,
    rules: M2_RULES,
    reading: M2_READING,
    exercises: M2_EXERCISES,
    answers: m2Answers,
    selected: selectedTokenM2,
    setSelected: (sel) => { selectedTokenM2 = sel; },
    vocab: M2_VOCAB,
    vocabTitle: copy.clasicas.vocabTitleM2,
    hasMacrons: true,
    showRoadmap: true
  });
  renderReaderModule(root.querySelector('#m3-mount'), ctx, {
    modId: 'm3',
    deckId: 'latin-m3',
    scriptClass: 'script-latin',
    speechLang: 'it-IT',
    speechHint: copy.clasicas.listenHint,
    langLabel: lang === 'en' ? 'Latin' : 'latina',
    title: copy.clasicas.m3ReaderTitle,
    lead: copy.clasicas.m3ReaderLead,
    rules: M3_RULES,
    reading: M3_READING,
    exercises: M3_EXERCISES,
    answers: m3Answers,
    selected: selectedTokenM3,
    setSelected: (sel) => { selectedTokenM3 = sel; },
    vocab: M3_VOCAB,
    vocabTitle: copy.clasicas.vocabTitleM3,
    hasMacrons: true,
    showRoadmap: true
  });
  renderReaderModule(root.querySelector('#grc-mount'), ctx, {
    modId: 'grc-m1',
    deckId: 'greek-m1',
    scriptClass: 'script-greek',
    speechLang: 'el-GR',
    speechHint: copy.clasicas.listenHintGreek,
    langLabel: lang === 'en' ? 'Ancient Greek' : 'griega antigua',
    title: copy.clasicas.grcReaderTitle,
    lead: copy.clasicas.grcReaderLead,
    rules: GRC_RULES,
    reading: GRC_READING,
    exercises: GRC_EXERCISES,
    answers: grcAnswers,
    selected: selectedTokenGrc,
    setSelected: (sel) => { selectedTokenGrc = sel; },
    vocab: GRC_VOCAB,
    vocabTitle: copy.clasicas.vocabTitleGrc,
    hasMacrons: false,
    showRoadmap: false
  });
  renderTutorPane(root.querySelector('#tutor-mount'), ctx);
}

function renderM0(mount, ctx) {
  const lang = getState().lang;
  const copy = t(lang);

  mount.innerHTML = `
    <div class="stack">
      <div class="grid-2">
        ${MODULE_0_RULES.map((r) => `
          <article class="panel stack-sm">
            <h3>${escapeHtml(pick(r.title, lang))}</h3>
            <p class="small muted">${escapeHtml(pick(r.body, lang))}</p>
          </article>
        `).join('')}
      </div>

      <section class="panel stack">
        <div>
          <p class="kicker">${escapeHtml(copy.clasicas.m0StressTitle)}</p>
          <h2>${escapeHtml(copy.clasicas.m0StressLead)}</h2>
        </div>
        <div class="grid-2">
          ${STRESS_WORDS.map((w) => {
            const picked = stressAnswers[w.id];
            const isRight = picked === w.answerIndex;
            return `
              <div class="syllable-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-family:var(--font-display);font-size:1.25rem;">${escapeHtml(w.word)}</strong>
                  ${picked !== undefined ? `<span class="badge ${isRight ? 'badge--free' : 'badge--crimson'}">${isRight ? '✓' : '×'}</span>` : ''}
                </div>
                <div class="syllable-row">
                  ${w.syllables.map((syl, idx) => {
                    const cls = picked === idx ? (idx === w.answerIndex ? 'is-correct' : 'is-wrong') : '';
                    return `<button type="button" class="syllable-btn ${cls}" data-stress-id="${w.id}" data-syl-idx="${idx}">${escapeHtml(syl)}</button>`;
                  }).join('')}
                </div>
                ${picked !== undefined ? `<p class="small muted">${escapeHtml(pick(w.reason, lang))}</p>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="panel stack">
        <div>
          <p class="kicker">${escapeHtml(copy.clasicas.m0QuizTitle)}</p>
          <h2>${lang === 'en' ? 'Sound check' : 'Comprueba los sonidos'}</h2>
        </div>
        <div class="stack">
          ${M0_SOUND_QUIZ.map((q) => {
            const picked = m0QuizAnswers[q.id];
            const isRight = picked === q.answer;
            return `
              <div class="panel panel--bone stack-sm">
                <strong>${escapeHtml(pick(q.prompt, lang))}</strong>
                <div class="controls-bar" style="margin-bottom:0;">
                  ${q.options.map((opt) => {
                    const cls = picked === opt.id ? (opt.id === q.answer ? 'btn--ok' : 'btn--solid') : 'btn--ghost';
                    return `<button type="button" class="btn btn--sm ${cls}" data-m0q-id="${q.id}" data-m0q-opt="${opt.id}">${escapeHtml(pick(opt.label, lang))}</button>`;
                  }).join('')}
                </div>
                ${picked !== undefined ? `<p class="small ${isRight ? '' : 'muted'}">${isRight ? '✓ ' : '× '}${escapeHtml(pick(q.explain, lang))}</p>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;

  mount.querySelectorAll('[data-stress-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.stressId;
      const idx = Number(btn.dataset.sylIdx);
      stressAnswers[id] = idx;
      const w = STRESS_WORDS.find((x) => x.id === id);
      markExerciseComplete(id, idx === w.answerIndex, 'm0').catch(() => null);
      renderM0(mount, ctx);
    });
  });

  mount.querySelectorAll('[data-m0q-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.m0qId;
      const opt = btn.dataset.m0qOpt;
      m0QuizAnswers[id] = opt;
      const q = M0_SOUND_QUIZ.find((x) => x.id === id);
      markExerciseComplete(id, opt === q.answer, 'm0').catch(() => null);
      renderM0(mount, ctx);
    });
  });
}

function renderReaderModule(mount, ctx, cfg) {
  if (!mount) return;
  const lang = getState().lang;
  const copy = t(lang);
  const canSpeak = 'speechSynthesis' in window;

  const lineObj = cfg.reading.find((l) => l.line === cfg.selected.line) || cfg.reading[0];
  const tok = lineObj.tokens[cfg.selected.idx] || lineObj.tokens[0];

  mount.innerHTML = `
    <div class="stack">
      ${cfg.rules ? `
        <div class="grid-2">
          ${cfg.rules.map((r) => `
            <article class="panel stack-sm">
              <h3>${escapeHtml(pick(r.title, lang))}</h3>
              <p class="small muted">${escapeHtml(pick(r.body, lang))}</p>
            </article>
          `).join('')}
        </div>
      ` : ''}

      <div class="controls-bar" style="margin-bottom:0;">
        ${cfg.hasMacrons ? `
          <label class="check-label">
            <input type="checkbox" class="js-macrons" ${showMacrons ? 'checked' : ''}>
            <span>${escapeHtml(copy.clasicas.showMacrons)}</span>
          </label>
        ` : ''}
        <label class="check-label">
          <input type="checkbox" class="js-translations" ${showTranslations ? 'checked' : ''}>
          <span>${escapeHtml(copy.clasicas.showTranslations)}</span>
        </label>
        ${canSpeak ? `<span class="small muted">${escapeHtml(cfg.speechHint)}</span>` : ''}
      </div>

      <div class="split-grid">
        <section class="panel" style="padding:0;">
          <div style="padding:1rem 1.15rem;border-bottom:2px solid var(--ink);">
            <p class="kicker">${escapeHtml(cfg.title)}</p>
            <p class="small muted">${escapeHtml(cfg.lead)}</p>
          </div>
          <div>
            ${cfg.reading.map((l) => {
              const plainLine = l.tokens.map((tk) => tk.surface).join(' ');
              return `
                <div class="reading-line">
                  <div class="reading-line__head">
                    <span class="line-num">${l.line}.</span>
                    <div class="token-row">
                      ${l.tokens.map((tk, i) => `
                        <button type="button" class="word-token ${escapeHtml(cfg.scriptClass)}"
                          data-line="${l.line}" data-idx="${i}"
                          aria-pressed="${cfg.selected.line === l.line && cfg.selected.idx === i}">${escapeHtml(cfg.hasMacrons && showMacrons ? tk.macrons : tk.surface)}</button>${l.punctAfter?.[i] ? `<span class="token-punct">${escapeHtml(l.punctAfter[i])}</span>` : ''}
                      `).join('')}
                    </div>
                    ${canSpeak ? `<button type="button" class="listen-btn" data-speak="${escapeHtml(plainLine)}" aria-label="${escapeHtml(copy.clasicas.listenBtn)}">♪ ${escapeHtml(copy.clasicas.listenBtn)}</button>` : ''}
                  </div>
                  ${showTranslations ? `<p class="line-translation">${escapeHtml(pick(l.translation, lang))}</p>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <aside class="panel inspector-sticky stack-sm" aria-live="polite">
          <p class="kicker">${escapeHtml(copy.clasicas.inspectorTitle)}</p>
          ${tok ? `
            <h2 class="${escapeHtml(cfg.scriptClass)}" style="font-size:2rem;color:var(--crimson-d);">${escapeHtml(cfg.hasMacrons && showMacrons ? tok.macrons : tok.surface)}</h2>
            <p class="muted small">${lang === 'en' ? 'Line' : 'Línea'} ${lineObj.line}</p>
            <dl class="morph-grid" style="margin:0.25rem 0 0;">
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.lemma)}</dt><dd class="${escapeHtml(cfg.scriptClass)}">${escapeHtml(tok.lemma)}</dd></div>
              ${tok.translit ? `<div class="morph-cell"><dt>${escapeHtml(copy.clasicas.translit)}</dt><dd>${escapeHtml(tok.translit)}</dd></div>` : ''}
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.caseName)}</dt><dd>${escapeHtml(tok.caseName)}</dd></div>
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.number)}</dt><dd>${escapeHtml(tok.number)}</dd></div>
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.gender)}</dt><dd>${escapeHtml(tok.gender)}</dd></div>
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.decl)}</dt><dd>${escapeHtml(tok.declension)}</dd></div>
              <div class="morph-cell"><dt>${escapeHtml(copy.clasicas.gloss)}</dt><dd>${escapeHtml(pick(tok.gloss, lang))}</dd></div>
            </dl>
            <div class="panel--note" style="margin-top:0.5rem;">
              <strong class="small">${escapeHtml(copy.clasicas.fn)}: ${escapeHtml(pick(tok.fn, lang))}</strong>
              <p class="small" style="margin-top:0.25rem;">${escapeHtml(pick(tok.note, lang))}</p>
            </div>
            <button type="button" class="btn btn--subtle btn--sm js-ask-tutor">
              ${lang === 'en' ? 'Ask philological tutor about this word' : 'Preguntar al tutor sobre esta palabra'}
            </button>
          ` : `<p class="muted">${escapeHtml(copy.clasicas.inspectorEmpty)}</p>`}
        </aside>
      </div>

      <section class="panel stack">
        <p class="kicker">${escapeHtml(copy.clasicas.exercisesTitle)}</p>
        <div class="grid-2">
          ${cfg.exercises.map((ex) => {
            const ans = cfg.answers[ex.id];
            const solved = ans?.checked;
            const ok = ans?.ok;
            return `
              <article class="panel panel--bone stack-sm">
                <strong class="small">${escapeHtml(pick(ex.prompt, lang))}</strong>
                ${ex.type === 'choice' ? `
                  <div class="stack-sm">
                    ${ex.options.map((opt) => {
                      const chosen = ans?.value === opt.id;
                      const cls = solved && chosen ? (ok ? 'btn--ok' : 'btn--solid') : 'btn--ghost';
                      return `<button type="button" class="btn btn--sm ${cls}" style="justify-content:flex-start;text-align:left;" data-ex-choice="${ex.id}" data-val="${opt.id}">${escapeHtml(pick(opt.label, lang))}</button>`;
                    }).join('')}
                  </div>
                ` : `
                  <form class="controls-bar" style="margin:0;" data-ex-form="${ex.id}">
                    <input class="input" style="flex:1;min-width:120px;" type="text" name="ans" value="${escapeHtml(ans?.value || '')}" placeholder="${escapeHtml(ex.placeholder)}" autocomplete="off">
                    <button type="submit" class="btn btn--ink btn--sm">${escapeHtml(copy.clasicas.checkBtn)}</button>
                  </form>
                `}
                ${solved ? `
                  <p class="small" style="color:${ok ? 'var(--ok)' : 'var(--crimson-d)'};font-weight:700;">
                    ${ok ? escapeHtml(copy.clasicas.correctMsg) : escapeHtml(copy.clasicas.wrongMsg)}
                    <span style="font-weight:400;color:var(--ink);"> ${escapeHtml(pick(ex.explain, lang))}</span>
                  </p>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </section>

      ${cfg.vocab ? `
        <section class="panel stack">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
            <p class="kicker">${escapeHtml(cfg.vocabTitle)}</p>
            ${cfg.deckId ? `<button type="button" class="btn btn--ink btn--sm js-practice-deck">${escapeHtml(copy.clasicas.practiceDeckBtn)} →</button>` : ''}
          </div>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="${escapeHtml(cfg.vocabTitle)}">
            <table class="paradigm-table">
              <thead>
                <tr>
                  <th>${escapeHtml(copy.clasicas.lemma)}</th>
                  ${cfg.vocab[0]?.translit ? `<th>${escapeHtml(copy.clasicas.translit)}</th>` : ''}
                  <th>${escapeHtml(copy.clasicas.decl)}</th>
                  <th>${lang === 'en' ? 'Meaning' : 'Significado'}</th>
                </tr>
              </thead>
              <tbody>
                ${cfg.vocab.map((v) => `
                  <tr>
                    <th class="${escapeHtml(cfg.scriptClass)}">${escapeHtml(v.lemma)}</th>
                    ${cfg.vocab[0]?.translit ? `<td data-label="${escapeHtml(copy.clasicas.translit)}">${escapeHtml(v.translit || '—')}</td>` : ''}
                    <td data-label="${escapeHtml(copy.clasicas.decl)}">${escapeHtml(v.decl)}</td>
                    <td data-label="${lang === 'en' ? 'Meaning' : 'Significado'}">${escapeHtml(pick(v.gloss, lang))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}

      ${cfg.showRoadmap ? `
        <section class="panel panel--ink stack">
          <div>
            <p class="kicker kicker--lt">${escapeHtml(copy.clasicas.roadmapTitle)}</p>
            <h2>${lang === 'en' ? 'Keep reading with Greek & continuous authors' : 'Sigue leyendo con griego y autores continuos'}</h2>
          </div>
          <div class="grid-2">
            ${M2_M3_ROADMAP.map((m) => `
              <div style="border-top:3px solid var(--red-lt);padding-top:0.75rem;">
                <p class="kicker kicker--lt">${escapeHtml(m.code)}</p>
                <h3 style="margin-top:0.2rem;">${escapeHtml(pick(m.title, lang))}</h3>
                <p class="small" style="color:var(--mute-lt);margin-top:0.35rem;">${escapeHtml(pick(m.desc, lang))}</p>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            <button type="button" class="btn btn--solid btn--sm js-go-grc">${lang === 'en' ? 'Open Greek M0–1 →' : 'Abrir Griego M0–1 →'}</button>
            <a class="btn btn--ghost btn--sm" href="../lenguas-clasicas.html#lista" target="_blank" rel="noopener">${escapeHtml(copy.clasicas.waitlistCta)}</a>
          </div>
        </section>
      ` : ''}
    </div>
  `;

  mount.querySelector('.js-macrons')?.addEventListener('change', (e) => {
    showMacrons = Boolean(e.target.checked);
    ctx.rerender();
  });

  mount.querySelector('.js-translations')?.addEventListener('change', (e) => {
    showTranslations = Boolean(e.target.checked);
    ctx.rerender();
  });

  mount.querySelectorAll('.word-token').forEach((btn) => {
    btn.addEventListener('click', () => {
      cfg.setSelected({ line: Number(btn.dataset.line), idx: Number(btn.dataset.idx) });
      cfg.selected = { line: Number(btn.dataset.line), idx: Number(btn.dataset.idx) };
      renderReaderModule(mount, ctx, cfg);
    });
  });

  mount.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => speakText(btn.dataset.speak, cfg.speechLang));
  });

  mount.querySelector('.js-ask-tutor')?.addEventListener('click', () => {
    if (!tok) return;
    ctx.askTutor(lang === 'en'
      ? `Analyze the ${cfg.langLabel} word "${tok.macrons}" in line ${lineObj.line}`
      : `Analiza la palabra ${cfg.langLabel} "${tok.macrons}" de la línea ${lineObj.line}`);
    activeTab = 'tutor';
    ctx.rerender();
  });

  mount.querySelector('.js-practice-deck')?.addEventListener('click', () => {
    ctx.navigate('practicar', { tab: 'sm2', deck: cfg.deckId });
  });

  mount.querySelector('.js-go-grc')?.addEventListener('click', () => {
    activeTab = 'grc';
    ctx.rerender();
  });

  mount.querySelectorAll('[data-ex-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.exChoice;
      const val = btn.dataset.val;
      const ex = cfg.exercises.find((x) => x.id === id);
      const ok = val === ex.answer;
      cfg.answers[id] = { checked: true, ok, value: val };
      markExerciseComplete(id, ok, cfg.modId).catch(() => null);
      renderReaderModule(mount, ctx, cfg);
    });
  });

  mount.querySelectorAll('[data-ex-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = form.dataset.exForm;
      const raw = String(new FormData(form).get('ans') || '').trim().toLowerCase();
      const ex = cfg.exercises.find((x) => x.id === id);
      const ok = ex.accepted.map((a) => a.toLowerCase()).includes(raw);
      cfg.answers[id] = { checked: true, ok, value: raw };
      markExerciseComplete(id, ok, cfg.modId).catch(() => null);
      renderReaderModule(mount, ctx, cfg);
    });
  });
}
