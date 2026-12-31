/* Scriptorium PWA — Pillar 3: Philological Workbench (Transliterator, Comparator, A4 Sheet Builder) */
import { SCRIPTS, ALL_SCRIPT_ITEMS, isItemUnlocked } from '../data/scripts.js';
import { M1_VOCAB, M2_VOCAB, M3_VOCAB } from '../data/latin-course.js';
import { GRC_VOCAB } from '../data/greek-course.js';
import {
  PARADIGM_SETS,
  COMPARATIVE_NOTES,
  EGYPTIAN_MAP,
  RUNIC_DIGRAPHS,
  HEBREW_TRANSLIT_MAP,
  HEBREW_GEMATRIA,
  GREEK_DIGRAPHS,
  DEVA_CONS,
  DEVA_VOWELS
} from '../data/paradigms.js';
import { getState, saveA4Preset, removeA4Preset } from '../state.js';
import { t, pick, escapeHtml } from '../i18n.js';

let activeTab = 'translit';
let transMode = 'egyptian';
let transInput = 'ankh / m n r';
let compLeft = 'lat-1';
let compRight = 'grc-1';
let a4Title = 'Scriptorium · Hoja de referencia';
let a4Selected = ['H00', 'bookmarks', 'latin-m1'];

export function setWorkbenchTab(tab) {
  if (tab === 'translit' || tab === 'compare' || tab === 'a4') activeTab = tab;
}

export function renderWorkbench(root, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  root.innerHTML = `
    <section class="view-header">
      <div class="view-header__copy">
        <p class="kicker">${escapeHtml(copy.taller.kicker)}</p>
        <h1>${escapeHtml(copy.taller.title)}</h1>
        <p class="muted">${escapeHtml(copy.taller.lead)}</p>
      </div>
    </section>

    <div class="tabs" id="workbench-tabs">
      <div class="tablist" role="tablist" aria-label="${escapeHtml(copy.nav.taller)}">
        <button type="button" role="tab" id="wtab-translit" aria-selected="${activeTab === 'translit'}" data-tab-target="translit">${escapeHtml(copy.taller.tabTranslit)}</button>
        <button type="button" role="tab" id="wtab-compare" aria-selected="${activeTab === 'compare'}" data-tab-target="compare">${escapeHtml(copy.taller.tabCompare)}</button>
        <button type="button" role="tab" id="wtab-a4" aria-selected="${activeTab === 'a4'}" data-tab-target="a4">${escapeHtml(copy.taller.tabA4)}</button>
      </div>

      <div role="tabpanel" aria-labelledby="wtab-translit" id="wpanel-translit" ${activeTab === 'translit' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="translit-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="wtab-compare" id="wpanel-compare" ${activeTab === 'compare' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="compare-mount"></div>
      </div>
      <div role="tabpanel" aria-labelledby="wtab-a4" id="wpanel-a4" ${activeTab === 'a4' ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner" id="a4-mount"></div>
      </div>
    </div>
  `;

  ctx.initTabs(root.querySelector('#workbench-tabs'), (tabId) => {
    activeTab = tabId;
  });

  renderTransliterator(root.querySelector('#translit-mount'), ctx);
  renderComparator(root.querySelector('#compare-mount'), ctx);
  renderA4Builder(root.querySelector('#a4-mount'), ctx);
}

function transliterateText(input, mode) {
  const src = String(input || '');
  if (mode === 'latin') {
    return {
      text: src
        .replace(/a_/g, 'ā').replace(/e_/g, 'ē').replace(/i_/g, 'ī').replace(/o_/g, 'ō').replace(/u_/g, 'ū')
        .replace(/A_/g, 'Ā').replace(/E_/g, 'Ē').replace(/I_/g, 'Ī').replace(/O_/g, 'Ō').replace(/U_/g, 'Ū'),
      fontClass: 'script-latin',
      dir: 'ltr',
      gematria: null
    };
  }
  if (mode === 'egyptian') {
    const map = new Map(EGYPTIAN_MAP.map(([k, g]) => [k, g]));
    const out = [...src].map((ch) => map.get(ch) || map.get(ch.toLowerCase()) || ch).join('');
    return { text: out, fontClass: 'script-hiero', dir: 'ltr', gematria: null };
  }
  if (mode === 'runes') {
    const lower = src.toLowerCase();
    let out = '';
    for (let i = 0; i < lower.length; ) {
      const two = lower.slice(i, i + 2);
      const hit2 = RUNIC_DIGRAPHS.find(([k]) => k === two && k.length === 2);
      if (hit2) { out += hit2[1]; i += 2; continue; }
      const one = lower[i];
      const hit1 = RUNIC_DIGRAPHS.find(([k]) => k === one && k.length === 1);
      if (hit1) { out += hit1[1]; i += 1; continue; }
      out += src[i]; i += 1;
    }
    return { text: out, fontClass: 'script-runic', dir: 'ltr', gematria: null };
  }
  if (mode === 'greek') {
    const lower = src.toLowerCase();
    let out = '';
    for (let i = 0; i < lower.length; ) {
      const two = lower.slice(i, i + 2);
      const hit2 = GREEK_DIGRAPHS.find(([k]) => k === two && k.length === 2);
      if (hit2) { out += hit2[1]; i += 2; continue; }
      const one = lower[i];
      const hit1 = GREEK_DIGRAPHS.find(([k]) => k === one && k.length === 1);
      if (hit1) { out += hit1[1]; i += 1; continue; }
      out += src[i]; i += 1;
    }
    // Convert word-final sigma σ → ς
    out = out.replace(/σ(?=$|[\s.,;:!?»"'()—-])/g, 'ς');
    return { text: out, fontClass: 'script-greek', dir: 'ltr', gematria: null };
  }
  if (mode === 'aramaic') {
    // Allow direct Hebrew input OR Latin transliteration (handling final sofit forms)
    const hasHebrew = /[\u0590-\u05FF]/.test(src);
    let converted = src;
    if (!hasHebrew) {
      const tokens = src.split(/(\s+)/);
      converted = tokens.map((tok) => {
        if (/^\s+$/.test(tok)) return tok;
        const chars = [];
        for (let i = 0; i < tok.length; ) {
          const two = tok.slice(i, i + 2).toLowerCase();
          if (two === 'sh') { chars.push({ m: 'ש' }); i += 2; continue; }
          if (two === 'kh') { chars.push({ m: 'כ', f: 'ך' }); i += 2; continue; }
          if (two === 'ts') { chars.push({ m: 'צ', f: 'ץ' }); i += 2; continue; }
          const ch = tok[i];
          const entry = HEBREW_TRANSLIT_MAP[ch] || HEBREW_TRANSLIT_MAP[ch.toLowerCase()];
          chars.push(entry || { m: ch });
          i += 1;
        }
        return chars.map((c, idx) => (idx === chars.length - 1 && c.f ? c.f : c.m)).join('');
      }).join('');
    }
    const breakdown = [];
    let sum = 0;
    for (const ch of converted) {
      if (HEBREW_GEMATRIA[ch]) {
        sum += HEBREW_GEMATRIA[ch];
        breakdown.push(`${ch}=${HEBREW_GEMATRIA[ch]}`);
      }
    }
    return { text: converted, fontClass: 'script-heb', dir: 'rtl', gematria: { sum, breakdown } };
  }
  if (mode === 'sanskrit') {
    const s = src.toLowerCase();
    let out = '';
    let i = 0;
    while (i < s.length) {
      const cHit = DEVA_CONS.find(([k]) => s.startsWith(k, i));
      if (cHit) {
        const [k, glyph] = cHit;
        i += k.length;
        const vHit = Object.entries(DEVA_VOWELS)
          .sort((a, b) => b[0].length - a[0].length)
          .find(([vk]) => s.startsWith(vk, i));
        if (vHit) {
          out += glyph + vHit[1][1];
          i += vHit[0].length;
        } else if (i < s.length && !/[\s.,;:!?-]/.test(s[i])) {
          out += glyph + '्';
        } else {
          out += glyph;
        }
        continue;
      }
      const vHit = Object.entries(DEVA_VOWELS)
        .sort((a, b) => b[0].length - a[0].length)
        .find(([vk]) => s.startsWith(vk, i));
      if (vHit) {
        out += vHit[1][0];
        i += vHit[0].length;
        continue;
      }
      out += src[i];
      i += 1;
    }
    return { text: out, fontClass: 'script-deva', dir: 'ltr', gematria: null };
  }
  return { text: src, fontClass: '', dir: 'ltr', gematria: null };
}

const MODE_NOTES = {
  egyptian: {
    es: 'Solo signos uniliterales (A=ꜣ, a=ꜥ, H=ḥ, x=ḫ, X=ẖ, S=š, T=ṯ, D=ḏ). No sustituye determinativos ni signos biliterales.',
    en: 'Uniliteral signs only (A=ꜣ, a=ꜥ, H=ḥ, x=ḫ, X=ẖ, S=š, T=ṯ, D=ḏ). Does not replace biliterals or determinatives.'
  },
  latin: {
    es: 'Usa guion bajo tras la vocal para añadir macrón: a_ → ā, e_ → ē, i_ → ī, o_ → ō, u_ → ū.',
    en: 'Type an underscore after a vowel for a macron: a_ → ā, e_ → ē, i_ → ī, o_ → ō, u_ → ū.'
  },
  greek: {
    es: 'Dígrafos: th=θ, ph=φ, ch/kh=χ, ps=ψ, h=η, w=ω. Convierte sigma final automáticamente a ς.',
    en: 'Digraphs: th=θ, ph=φ, ch/kh=χ, ps=ψ, h=η, w=ω. Converts word-final sigma automatically to ς.'
  },
  sanskrit: {
    es: 'Transliteración básica IAST/ASCII a devanāgarī (aa→आ, dh→ध, sh→श). Aplica virāma (्) entre consonantes.',
    en: 'Basic IAST/ASCII to Devanāgarī (aa→आ, dh→ध, sh→श). Applies virāma (्) between adjacent consonants.'
  },
  runes: {
    es: 'Aviso histórico: las runas representan sonidos aproximados (th=ᚦ, ng=ᛜ), no ortografía moderna letra por letra.',
    en: 'Historical warning: runes approximate sounds (th=ᚦ, ng=ᛜ), not modern letter-by-letter spelling.'
  },
  aramaic: {
    es: 'Acepta hebreo directo (ej. שלום) o transliteración (shlm, mlk, sfr). Aplica formas finales sofit y calcula gematría.',
    en: 'Accepts Hebrew directly (e.g. שלום) or transliteration (shlm, mlk, sfr). Applies final sofit forms and sums gematria.'
  }
};

const MODE_SAMPLES = {
  egyptian: 'A j a w b p f m n r h H x X s S q k g t T d D',
  latin: 've_nit Marcus in vi_lla_ et ami_cus',
  greek: 'logos psuchh phws theos',
  sanskrit: 'dharma satya yoga nama',
  runes: 'futhark odin thing',
  aramaic: 'shlm'
};

function renderTransliterator(mount, ctx) {
  if (!mount) return;
  const lang = getState().lang;
  const copy = t(lang);
  const res = transliterateText(transInput, transMode);

  mount.innerHTML = `
    <div class="stack">
      <div class="controls-bar" style="margin-bottom:0;">
        <label class="stack-sm" style="min-width:240px;">
          <span class="kicker">${escapeHtml(copy.taller.transMode)}</span>
          <select class="select" id="trans-mode">
            <option value="egyptian" ${transMode === 'egyptian' ? 'selected' : ''}>Egipcio medio · Uniliterales</option>
            <option value="aramaic" ${transMode === 'aramaic' ? 'selected' : ''}>Arameo–hebreo + Gematría</option>
            <option value="greek" ${transMode === 'greek' ? 'selected' : ''}>Griego antiguo (σ/ς)</option>
            <option value="sanskrit" ${transMode === 'sanskrit' ? 'selected' : ''}>Sánscrito (Devanāgarī)</option>
            <option value="runes" ${transMode === 'runes' ? 'selected' : ''}>Futhark antiguo</option>
            <option value="latin" ${transMode === 'latin' ? 'selected' : ''}>Latín · Macrones (a_→ā)</option>
          </select>
        </label>
      </div>

      <div class="panel--note small">${escapeHtml(pick(MODE_NOTES[transMode], lang))}</div>

      <div class="grid-2">
        <div class="stack-sm">
          <label for="trans-input" class="kicker">${escapeHtml(copy.taller.transInput)}</label>
          <textarea id="trans-input" class="textarea" rows="3">${escapeHtml(transInput)}</textarea>
        </div>
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="kicker">${escapeHtml(copy.taller.transOutput)}</span>
            <button type="button" class="btn btn--subtle btn--sm" id="trans-copy">${escapeHtml(copy.copy)}</button>
          </div>
          <div id="trans-output" class="translit-output ${escapeHtml(res.fontClass)}" dir="${escapeHtml(res.dir)}">${escapeHtml(res.text)}</div>
          ${res.gematria ? `
            <div class="small" style="padding:0.5rem 0.75rem;background:var(--paper);border:1px solid var(--line);border-radius:var(--r-sm);">
              <strong>${escapeHtml(copy.taller.gematriaLabel)}</strong> ${res.gematria.sum}
              ${res.gematria.breakdown.length ? `<span class="muted"> (${escapeHtml(res.gematria.breakdown.join(' + '))})</span>` : ''}
            </div>
          ` : ''}
        </div>
      </div>

      ${transMode === 'egyptian' ? `
        <div class="stack-sm">
          <span class="kicker">${escapeHtml(copy.taller.transPalette)}</span>
          <div class="translit-palette">
            ${SCRIPTS[0].items.map((it) => `
              <button type="button" class="palette-key" data-insert="${escapeHtml(it.translit.split(' ')[0])}" title="${escapeHtml(pick(it.label, lang))}">
                <span class="script-hiero">${escapeHtml(it.glyph)}</span>
                <small>${escapeHtml(it.translit.split(' ')[0])}</small>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  mount.querySelector('#trans-mode')?.addEventListener('change', (e) => {
    transMode = e.target.value;
    transInput = MODE_SAMPLES[transMode] || '';
    renderTransliterator(mount, ctx);
  });

  mount.querySelector('#trans-input')?.addEventListener('input', (e) => {
    transInput = e.target.value;
    const out = transliterateText(transInput, transMode);
    const outEl = mount.querySelector('#trans-output');
    if (outEl) {
      outEl.textContent = out.text;
      outEl.className = `translit-output ${out.fontClass}`;
      outEl.dir = out.dir;
    }
    if (transMode === 'aramaic') {
      renderTransliterator(mount, ctx);
      const inp = mount.querySelector('#trans-input');
      inp?.focus();
      inp?.setSelectionRange(transInput.length, transInput.length);
    }
  });

  mount.querySelector('#trans-copy')?.addEventListener('click', async (e) => {
    const out = transliterateText(transInput, transMode);
    try {
      await navigator.clipboard.writeText(out.text);
      e.currentTarget.textContent = copy.copied;
      setTimeout(() => { if (e.currentTarget) e.currentTarget.textContent = copy.copy; }, 1400);
    } catch { /* ignore */ }
  });

  mount.querySelectorAll('[data-insert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      transInput = (transInput ? transInput + ' ' : '') + btn.dataset.insert;
      renderTransliterator(mount, ctx);
    });
  });
}

function renderComparator(mount, ctx) {
  if (!mount) return;
  const lang = getState().lang;
  const copy = t(lang);
  const left = PARADIGM_SETS.find((p) => p.id === compLeft) || PARADIGM_SETS[0];
  const right = PARADIGM_SETS.find((p) => p.id === compRight) || PARADIGM_SETS[2];

  const renderTable = (p) => `
    <div class="table-wrapper" tabindex="0" role="region" aria-label="${escapeHtml(pick(p.langLabel, lang))}">
      <table class="paradigm-table">
        <caption>${escapeHtml(pick(p.langLabel, lang))} — <span class="${escapeHtml(p.fontClass)}">${escapeHtml(p.model)}</span></caption>
        <thead>
          <tr><th>Caso</th><th>Singular</th><th>Plural</th><th>Función</th></tr>
        </thead>
        <tbody>
          ${p.rows.map((r) => `
            <tr>
              <th>${escapeHtml(r.k)}</th>
              <td class="${escapeHtml(p.fontClass)}" data-label="Singular">${escapeHtml(r.sg)}</td>
              <td class="${escapeHtml(p.fontClass)}" data-label="Plural">${escapeHtml(r.pl)}</td>
              <td data-label="Función">${escapeHtml(pick(r.fn, lang))}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <p class="small muted" style="padding:0.5rem 0.75rem;">${escapeHtml(p.source)}</p>
    </div>
  `;

  mount.innerHTML = `
    <div class="stack">
      <div class="grid-2">
        <label class="stack-sm">
          <span class="kicker">${escapeHtml(copy.taller.compLeft)}</span>
          <select class="select" id="comp-left">
            ${PARADIGM_SETS.map((p) => `<option value="${p.id}" ${p.id === left.id ? 'selected' : ''}>${escapeHtml(pick(p.langLabel, lang))}</option>`).join('')}
          </select>
        </label>
        <label class="stack-sm">
          <span class="kicker">${escapeHtml(copy.taller.compRight)}</span>
          <select class="select" id="comp-right">
            ${PARADIGM_SETS.map((p) => `<option value="${p.id}" ${p.id === right.id ? 'selected' : ''}>${escapeHtml(pick(p.langLabel, lang))}</option>`).join('')}
          </select>
        </label>
      </div>

      <div class="grid-2">
        ${renderTable(left)}
        ${renderTable(right)}
      </div>

      <div class="panel--note small">${escapeHtml(pick(COMPARATIVE_NOTES, lang))}</div>
    </div>
  `;

  mount.querySelector('#comp-left')?.addEventListener('change', (e) => {
    compLeft = e.target.value;
    renderComparator(mount, ctx);
  });
  mount.querySelector('#comp-right')?.addEventListener('change', (e) => {
    compRight = e.target.value;
    renderComparator(mount, ctx);
  });
}

function renderA4Builder(mount, ctx) {
  if (!mount) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  const selectedScripts = SCRIPTS.filter((s) => a4Selected.includes(s.id));
  const includeBookmarks = a4Selected.includes('bookmarks');
  const includeLatinM1 = a4Selected.includes('latin-m1');
  const includeLatinM2 = a4Selected.includes('latin-m2');
  const includeLatinM3 = a4Selected.includes('latin-m3');
  const includeGreekM1 = a4Selected.includes('greek-m1');
  const allSources = Array.from(new Set(selectedScripts.flatMap((s) => s.sources)));
  const presets = Array.isArray(state.a4Presets) ? state.a4Presets : [];
  const notedItems = ALL_SCRIPT_ITEMS.filter((it) => {
    const n = state.notes?.[it.id];
    return n && n.body && n.body.trim();
  });

  mount.innerHTML = `
    <div class="stack">
      <div class="panel stack no-print">
        <div class="grid-2" style="align-items:end;">
          <label class="stack-sm">
            <span class="kicker">${escapeHtml(copy.taller.a4TitleLabel)}</span>
            <input type="text" class="input" id="a4-title-input" maxlength="120" value="${escapeHtml(a4Title)}">
          </label>
          <div style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0.5rem;">
            <button type="button" class="btn btn--ink btn--sm" id="a4-save-preset">${escapeHtml(copy.taller.a4SavePreset)}</button>
            <button type="button" class="btn btn--solid btn--sm" id="a4-print-btn">${escapeHtml(copy.taller.a4PrintBtn)}</button>
          </div>
        </div>
        <p class="small muted" id="a4-preset-msg" role="status" aria-live="polite"></p>
        ${presets.length ? `
          <div class="stack-sm">
            <span class="kicker">${escapeHtml(copy.taller.a4SavedPresets)}</span>
            <div class="preset-list">
              ${presets.map((p) => `
                <span class="preset-chip">
                  <button type="button" data-load-preset="${escapeHtml(p.id)}">${escapeHtml(p.title)}</button>
                  <button type="button" class="preset-chip__del" data-del-preset="${escapeHtml(p.id)}" aria-label="${lang === 'en' ? 'Delete preset' : 'Eliminar plantilla'}">×</button>
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div>
          <p class="kicker" style="margin-bottom:0.45rem;">${escapeHtml(copy.taller.a4Select)}</p>
          <div class="controls-bar" style="margin-bottom:0;">
            ${SCRIPTS.map((s) => `
              <label class="check-label">
                <input type="checkbox" data-a4-sec="${s.id}" ${a4Selected.includes(s.id) ? 'checked' : ''}>
                <span>${escapeHtml(pick(s.title, lang))} (${s.id})</span>
              </label>
            `).join('')}
            <label class="check-label">
              <input type="checkbox" data-a4-sec="latin-m1" ${includeLatinM1 ? 'checked' : ''}>
              <span>${lang === 'en' ? 'Latin M1 Vocab' : 'Vocab. Latín M1'}</span>
            </label>
            <label class="check-label">
              <input type="checkbox" data-a4-sec="latin-m2" ${includeLatinM2 ? 'checked' : ''}>
              <span>${lang === 'en' ? 'Latin M2 Vocab' : 'Vocab. Latín M2'}</span>
            </label>
            <label class="check-label">
              <input type="checkbox" data-a4-sec="latin-m3" ${includeLatinM3 ? 'checked' : ''}>
              <span>${lang === 'en' ? 'Latin M3 (Phaedrus)' : 'Vocab. Latín M3'}</span>
            </label>
            <label class="check-label">
              <input type="checkbox" data-a4-sec="greek-m1" ${includeGreekM1 ? 'checked' : ''}>
              <span>${lang === 'en' ? 'Greek M0–1 Vocab' : 'Vocab. Griego M0–1'}</span>
            </label>
            <label class="check-label">
              <input type="checkbox" data-a4-sec="bookmarks" ${includeBookmarks ? 'checked' : ''}>
              <span>★ ${escapeHtml(copy.atlas.savedOnly)} & ${escapeHtml(copy.atlas.statsNotes)} (${state.bookmarks.length + notedItems.length})</span>
            </label>
          </div>
        </div>
      </div>

      <article class="a4-preview" id="a4-print-sheet">
        <header class="a4-header">
          <div>
            <p class="kicker">Scriptorium Language Studio</p>
            <h2 style="font-size:1.9rem;">${escapeHtml(a4Title)}</h2>
          </div>
          <span class="small muted">A4 · ${new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'es-EC')}</span>
        </header>

        ${selectedScripts.map((s) => {
          const items = s.items.filter((it) => isItemUnlocked(it, s.id, state.unlockedProducts, state.demoUnlock));
          return `
            <section class="a4-section stack-sm">
              <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">${escapeHtml(s.id)} · ${escapeHtml(pick(s.title, lang))}</h3>
              <div class="a4-grid">
                ${items.map((it) => `
                  <div class="a4-cell">
                    <span class="a4-cell__g ${escapeHtml(s.fontClass)}" dir="${escapeHtml(s.dir)}">${escapeHtml(it.glyph)}</span>
                    <span class="a4-cell__t">${escapeHtml(it.translit)}${it.disputed ? ' *' : ''}</span>
                    <span class="a4-cell__d">${escapeHtml(it.code)} · ${escapeHtml(pick(it.label, lang))}</span>
                  </div>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}

        ${includeBookmarks && (state.bookmarks.length || notedItems.length) ? `
          <section class="a4-section stack-sm">
            <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">★ ${escapeHtml(copy.atlas.savedOnly)} & ${escapeHtml(copy.atlas.noteTitle)}</h3>
            <div class="a4-grid">
              ${ALL_SCRIPT_ITEMS.filter((it) => state.bookmarks.includes(it.id) || state.notes?.[it.id]?.body).map((it) => {
                const nt = state.notes?.[it.id]?.body || '';
                return `
                  <div class="a4-cell">
                    <span class="a4-cell__g ${escapeHtml(it.fontClass)}" dir="${escapeHtml(it.dir)}">${escapeHtml(it.glyph)}</span>
                    <span class="a4-cell__t">${escapeHtml(it.translit)}${it.disputed ? ' *' : ''}</span>
                    <span class="a4-cell__d">${escapeHtml(it.scriptId)} · ${escapeHtml(pick(it.label, lang))}</span>
                    ${nt ? `<span class="a4-cell__d" style="color:#7d0f17;">✎ ${escapeHtml(nt.slice(0, 120))}</span>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}

        ${includeLatinM1 ? `
          <section class="a4-section stack-sm">
            <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">${escapeHtml(copy.clasicas.vocabTitle)}</h3>
            <div class="a4-grid">
              ${M1_VOCAB.map((v) => `
                <div class="a4-cell">
                  <span class="a4-cell__t script-latin">${escapeHtml(v.lemma)}</span>
                  <span class="a4-cell__d">${escapeHtml(v.decl)} · ${escapeHtml(pick(v.gloss, lang))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${includeLatinM2 ? `
          <section class="a4-section stack-sm">
            <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">${escapeHtml(copy.clasicas.vocabTitleM2)}</h3>
            <div class="a4-grid">
              ${M2_VOCAB.map((v) => `
                <div class="a4-cell">
                  <span class="a4-cell__t script-latin">${escapeHtml(v.lemma)}</span>
                  <span class="a4-cell__d">${escapeHtml(v.decl)} · ${escapeHtml(pick(v.gloss, lang))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${includeLatinM3 ? `
          <section class="a4-section stack-sm">
            <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">${escapeHtml(copy.clasicas.vocabTitleM3)}</h3>
            <div class="a4-grid">
              ${M3_VOCAB.map((v) => `
                <div class="a4-cell">
                  <span class="a4-cell__t script-latin">${escapeHtml(v.lemma)}</span>
                  <span class="a4-cell__d">${escapeHtml(v.decl)} · ${escapeHtml(pick(v.gloss, lang))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${includeGreekM1 ? `
          <section class="a4-section stack-sm">
            <h3 style="border-bottom:1.5px solid var(--ink);padding-bottom:0.25rem;">${escapeHtml(copy.clasicas.vocabTitleGrc)}</h3>
            <div class="a4-grid">
              ${GRC_VOCAB.map((v) => `
                <div class="a4-cell">
                  <span class="a4-cell__t script-greek">${escapeHtml(v.lemma)}</span>
                  <span class="a4-cell__d">${escapeHtml(v.translit)} · ${escapeHtml(v.decl)} · ${escapeHtml(pick(v.gloss, lang))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${allSources.length ? `
          <footer class="source-line">
            <strong>${escapeHtml(copy.atlas.sourcesLabel)}</strong> ${escapeHtml(allSources.join(' · '))}
            ${lang === 'en' ? ' (* = reconstructed/debated reading).' : ' (* = lectura reconstruida o discutida).'}
          </footer>
        ` : ''}
      </article>
    </div>
  `;

  mount.querySelector('#a4-title-input')?.addEventListener('input', (e) => {
    a4Title = e.target.value;
    const h2 = mount.querySelector('#a4-print-sheet h2');
    if (h2) h2.textContent = a4Title;
  });

  mount.querySelector('#a4-save-preset')?.addEventListener('click', async () => {
    const msg = mount.querySelector('#a4-preset-msg');
    try {
      await saveA4Preset({
        title: a4Title.trim() || 'Scriptorium',
        sections: a4Selected.filter((x) => x !== 'bookmarks'),
        includeBookmarks: a4Selected.includes('bookmarks')
      });
      if (msg) msg.textContent = lang === 'en' ? 'Preset saved.' : 'Plantilla guardada.';
      renderA4Builder(mount, ctx);
    } catch (err) {
      ctx.handleAuthError(err);
      if (msg) msg.textContent = err?.message || 'Error';
    }
  });

  mount.querySelectorAll('[data-load-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = (getState().a4Presets || []).find((x) => x.id === btn.dataset.loadPreset);
      if (!p) return;
      a4Title = p.title;
      a4Selected = [...p.sections, ...(p.includeBookmarks ? ['bookmarks'] : [])];
      renderA4Builder(mount, ctx);
    });
  });

  mount.querySelectorAll('[data-del-preset]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await removeA4Preset(btn.dataset.delPreset);
        renderA4Builder(mount, ctx);
      } catch (err) {
        ctx.handleAuthError(err);
      }
    });
  });

  mount.querySelectorAll('[data-a4-sec]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const id = chk.dataset.a4Sec;
      if (chk.checked && !a4Selected.includes(id)) a4Selected.push(id);
      if (!chk.checked) a4Selected = a4Selected.filter((x) => x !== id);
      renderA4Builder(mount, ctx);
    });
  });

  mount.querySelector('#a4-print-btn')?.addEventListener('click', () => {
    window.print();
  });
}
