/* Scriptorium — Pillar 1A: 7-Script Interactive Atlas & Personal Philological Notebook */
import { SCRIPTS, ALL_SCRIPT_ITEMS, getScriptById, isItemUnlocked } from '../data/scripts.js';
import { getState, isBookmarked, getNote, toggleBookmark, saveNote, removeNote } from '../state.js';
import { t, pick, escapeHtml } from '../i18n.js';

let activeFilter = 'H00';
let searchQuery = '';
let disputedOnly = false;

export function setAtlasFilter(scriptId) {
  activeFilter = scriptId || 'all';
}

export function renderAtlas(root, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  const visibleEntries = getFilteredItems(state);
  const currentScript = SCRIPTS.find((s) => s.id === activeFilter) || null;
  const isUnlockedAll = state.demoUnlock || state.unlockedProducts.includes('coleccion');
  const noteCount = Object.values(state.notes || {}).filter((n) => n.body && n.body.trim()).length;

  root.innerHTML = `
    <section class="view-header">
      <div class="view-header__copy">
        <p class="kicker">${escapeHtml(copy.atlas.kicker)}</p>
        <h1>${escapeHtml(copy.atlas.title)}</h1>
        <p class="muted">${escapeHtml(copy.atlas.lead)}</p>
      </div>
      <div class="view-header__actions">
        ${isUnlockedAll ? `<span class="badge badge--free">${lang === 'en' ? '7/7 unlocked' : '7/7 desbloqueadas'}</span>` : `
          <button type="button" class="btn btn--solid btn--sm" data-open-license>${escapeHtml(copy.atlas.unlockCta)}</button>
        `}
      </div>
    </section>

    <div class="stats-strip" aria-label="${lang === 'en' ? 'Study summary' : 'Resumen de estudio'}">
      <div class="stat-item"><b>${visibleEntries.length}</b><span>${escapeHtml(copy.atlas.statsItems)}</span></div>
      <div class="stat-item"><b>${state.bookmarks.length}</b><span>${escapeHtml(copy.atlas.statsSaved)}</span></div>
      <div class="stat-item"><b>${noteCount}</b><span>${escapeHtml(copy.atlas.statsNotes)}</span></div>
      <div class="stat-item"><b>${state.stats.reviewsTotal || 0}</b><span>${escapeHtml(copy.atlas.statsReviews)}</span></div>
      <div class="stat-item"><b>${state.stats.streakDays || 0}d</b><span>${escapeHtml(copy.atlas.statsStreak)}</span></div>
      <div class="stat-item"><b>${state.stats.dailyCount || 0}/${state.stats.dailyGoal || 15}</b><span>${escapeHtml(copy.atlas.statsToday)}</span></div>
    </div>

    <div class="pill-row" role="group" aria-label="${lang === 'en' ? 'Filter by writing system' : 'Filtrar por sistema de escritura'}">
      <button type="button" class="pill" data-script-pill="all" aria-pressed="${activeFilter === 'all'}">
        ${escapeHtml(copy.atlas.allScripts)} <span class="pill__count">${ALL_SCRIPT_ITEMS.length}</span>
      </button>
      <button type="button" class="pill" data-script-pill="saved" aria-pressed="${activeFilter === 'saved'}">
        ★ ${escapeHtml(copy.atlas.savedOnly)} <span class="pill__count">${state.bookmarks.length}</span>
      </button>
      <button type="button" class="pill" data-script-pill="notes" aria-pressed="${activeFilter === 'notes'}">
        ✎ ${escapeHtml(copy.atlas.notebookOnly)} <span class="pill__count">${noteCount}</span>
      </button>
      ${SCRIPTS.map((s) => `
        <button type="button" class="pill" data-script-pill="${s.id}" aria-pressed="${activeFilter === s.id}">
          ${escapeHtml(pick(s.title, lang))}
          <span class="pill__count">${s.isFree ? '✓' : (isUnlockedAll || state.unlockedProducts.includes(s.id) ? '✓' : 'PRO')}</span>
        </button>
      `).join('')}
    </div>

    <div class="controls-bar">
      <div class="search-field">
        <label for="atlas-search" class="sr-only">${escapeHtml(copy.atlas.searchPlaceholder)}</label>
        <input id="atlas-search" class="input" type="search" value="${escapeHtml(searchQuery)}" placeholder="${escapeHtml(copy.atlas.searchPlaceholder)}" autocomplete="off">
      </div>
      <label class="check-label">
        <input type="checkbox" id="atlas-disputed" ${disputedOnly ? 'checked' : ''}>
        <span>${escapeHtml(copy.atlas.disputedOnly)}</span>
      </label>
    </div>

    ${currentScript ? renderScriptBanner(currentScript, state, lang, copy) : ''}

    <div class="atlas-grid" id="atlas-grid">
      ${visibleEntries.length ? visibleEntries.map((item) => renderGlyphCard(item, state, lang, copy)).join('') : `
        <div class="panel" style="grid-column:1/-1;text-align:center;">
          <p class="muted">${escapeHtml(copy.atlas.empty)}</p>
        </div>
      `}
    </div>
  `;

  root.querySelectorAll('[data-script-pill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.scriptPill;
      renderAtlas(root, ctx);
    });
  });

  const searchEl = root.querySelector('#atlas-search');
  searchEl?.addEventListener('input', () => {
    searchQuery = searchEl.value;
    const grid = root.querySelector('#atlas-grid');
    const items = getFilteredItems(getState());
    if (grid) {
      grid.innerHTML = items.length
        ? items.map((item) => renderGlyphCard(item, getState(), lang, copy)).join('')
        : `<div class="panel" style="grid-column:1/-1;text-align:center;"><p class="muted">${escapeHtml(copy.atlas.empty)}</p></div>`;
      bindGlyphCards(grid, ctx);
    }
  });

  root.querySelector('#atlas-disputed')?.addEventListener('change', (e) => {
    disputedOnly = Boolean(e.target.checked);
    renderAtlas(root, ctx);
  });

  root.querySelectorAll('[data-open-license]').forEach((btn) => {
    btn.addEventListener('click', () => ctx.openLicenseDialog());
  });

  bindGlyphCards(root.querySelector('#atlas-grid'), ctx);
}

function getFilteredItems(state) {
  const q = searchQuery.trim().toLowerCase();
  return ALL_SCRIPT_ITEMS.filter((item) => {
    const note = state.notes?.[item.id];
    const hasNote = Boolean(note && note.body && note.body.trim());
    if (activeFilter === 'saved' && !state.bookmarks.includes(item.id)) return false;
    if (activeFilter === 'notes' && !hasNote) return false;
    if (activeFilter !== 'all' && activeFilter !== 'saved' && activeFilter !== 'notes' && item.scriptId !== activeFilter) return false;
    if (disputedOnly && !item.disputed) return false;
    if (!q) return true;
    const hay = [
      item.glyph, item.code, item.translit, item.ipa, item.conv, item.group,
      item.label?.es, item.label?.en, item.note?.es, item.note?.en,
      item.scriptTitle?.es, item.scriptTitle?.en, note?.body || ''
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function renderScriptBanner(script, state, lang, copy) {
  const unlocked = state.demoUnlock || script.isFree || state.unlockedProducts.includes('coleccion') || state.unlockedProducts.includes(script.id);
  return `
    <article class="script-banner">
      <div class="script-banner__info">
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
          <span class="kicker">${escapeHtml(script.id)} · ${escapeHtml(pick(script.subtitle, lang))}</span>
          ${script.isFree
            ? `<span class="badge badge--free">${escapeHtml(copy.badges.free)}</span>`
            : unlocked
              ? `<span class="badge badge--free">${lang === 'en' ? 'Unlocked' : 'Desbloqueada'}</span>`
              : `<span class="badge badge--pro">${escapeHtml(copy.badges.preview)} (${script.previewCount}/${script.items.length})</span>`}
        </div>
        <h2>${escapeHtml(pick(script.title, lang))}</h2>
        <p class="small muted">${escapeHtml(pick(script.description, lang))}</p>
        <p class="small muted"><strong>${escapeHtml(copy.atlas.sourcesLabel)}</strong> ${escapeHtml(script.sources.join(' · '))}</p>
        ${Array.isArray(script.examples) && script.examples.length ? `
          <div class="examples-strip">
            <p class="kicker" style="margin-bottom:0.3rem;">${escapeHtml(copy.atlas.examplesTitle)}</p>
            <div class="examples-grid">
              ${script.examples.map((ex) => `
                <div class="example-chip">
                  <div class="example-chip__head">
                    <span class="example-chip__glyph ${escapeHtml(script.fontClass)}" dir="${escapeHtml(script.dir)}">${escapeHtml(ex.glyph)}</span>
                    ${ex.disputed ? `<span class="badge badge--disputed">${lang === 'en' ? 'Debated' : 'Discutido'}</span>` : ''}
                  </div>
                  <div class="example-chip__translit">${escapeHtml(ex.translit)}</div>
                  <div class="small muted">${escapeHtml(pick(ex.meaning, lang))}</div>
                  <div class="example-chip__src">${escapeHtml(ex.source)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
      <div class="script-banner__actions">
        ${script.pdfEs ? `<a class="btn btn--ghost btn--sm" href="${escapeHtml(script.pdfEs)}" target="_blank" rel="noopener">${escapeHtml(copy.atlas.downloadPdfEs)}</a>` : ''}
        ${script.pdfEn ? `<a class="btn btn--ghost btn--sm" href="${escapeHtml(script.pdfEn)}" target="_blank" rel="noopener">${escapeHtml(copy.atlas.downloadPdfEn)}</a>` : ''}
        ${!unlocked ? `<button type="button" class="btn btn--solid btn--sm" data-open-license>${escapeHtml(copy.atlas.unlockCta)}</button>` : ''}
      </div>
    </article>
  `;
}

function renderGlyphCard(item, state, lang, copy) {
  const unlocked = isItemUnlocked(item, item.scriptId, state.unlockedProducts, state.demoUnlock);
  const saved = isBookmarked(item.id);
  const note = state.notes?.[item.id];
  const hasNote = Boolean(note && note.body && note.body.trim());
  return `
    <button type="button" class="glyph-card ${unlocked ? '' : 'is-locked'}" data-item-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.code)} ${escapeHtml(unlocked ? item.translit : copy.badges.locked)}">
      <div class="glyph-card__top">
        <span class="glyph-card__code">${escapeHtml(item.scriptId)} · ${escapeHtml(item.code)}</span>
        <span style="display:inline-flex;gap:0.25rem;align-items:center;">
          ${hasNote ? '<span aria-label="Con nota" style="color:var(--crimson-d);font-size:0.85rem;">✎</span>' : ''}
          ${saved ? '<span aria-hidden="true" style="color:var(--crimson);">★</span>' : (unlocked ? '' : '<span class="badge badge--pro">PRO</span>')}
        </span>
      </div>
      <div class="glyph-card__glyph ${escapeHtml(item.fontClass)}" dir="${escapeHtml(item.dir)}">${escapeHtml(item.glyph)}</div>
      <div class="glyph-card__translit">${unlocked ? escapeHtml(item.translit) : '—'}</div>
      <div class="glyph-card__gloss">${unlocked ? escapeHtml(pick(item.label, lang)) : escapeHtml(copy.badges.locked)}</div>
      ${unlocked && hasNote ? `<div class="note-excerpt">${escapeHtml(note.body)}</div>` : ''}
      <div class="glyph-card__meta">
        ${item.disputed ? `<span class="badge badge--disputed">${lang === 'en' ? 'Debated' : 'Discutido'}</span>` : ''}
        ${item.num ? `<span class="badge badge--crimson">=${item.num}</span>` : ''}
      </div>
    </button>
  `;
}

function bindGlyphCards(container, ctx) {
  if (!container) return;
  container.querySelectorAll('[data-item-id]').forEach((btn) => {
    btn.addEventListener('click', () => openGlyphModal(btn.dataset.itemId, ctx));
  });
}

export function openGlyphModal(itemId, ctx) {
  const item = ALL_SCRIPT_ITEMS.find((x) => x.id === itemId);
  if (!item) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);
  const unlocked = isItemUnlocked(item, item.scriptId, state.unlockedProducts, state.demoUnlock);
  const dlg = document.getElementById('glyph-dialog');
  const body = document.getElementById('glyph-dialog-body');
  if (!dlg || !body) return;

  if (!unlocked) {
    const shopUrl = window.SCRIPTORIUM_SHOP?.[item.scriptId]?.url || window.SCRIPTORIUM_SHOP?.coleccion?.url || '';
    body.innerHTML = `
      <div class="dlg-head">
        <div>
          <p class="kicker">${escapeHtml(item.scriptId)} · ${escapeHtml(pick(item.scriptTitle, lang))}</p>
          <h1 id="glyph-dialog-title">${escapeHtml(copy.atlas.lockedTitle)}</h1>
        </div>
        <form method="dialog"><button class="btn btn--subtle btn--sm" value="close" autofocus>${escapeHtml(copy.close)}</button></form>
      </div>
      <p class="muted">${escapeHtml(copy.atlas.lockedDesc)}</p>
      <div class="dlg-actions">
        <button type="button" class="btn btn--solid" id="dlg-unlock-btn">${escapeHtml(copy.atlas.unlockCta)}</button>
        ${shopUrl ? `<a class="btn btn--ghost" href="${escapeHtml(shopUrl)}" target="_blank" rel="noopener">${escapeHtml(copy.licencia.openShop)}</a>` : ''}
      </div>
    `;
    body.querySelector('#dlg-unlock-btn')?.addEventListener('click', () => {
      dlg.close();
      ctx.openLicenseDialog();
    });
    dlg.showModal();
    return;
  }

  const saved = isBookmarked(item.id);
  const existingNote = getNote(item.id);
  const script = getScriptById(item.scriptId);

  body.innerHTML = `
    <div class="dlg-head">
      <div>
        <p class="kicker">${escapeHtml(item.scriptId)} · ${escapeHtml(pick(item.scriptTitle, lang))} · ${escapeHtml(item.code)}</p>
        <h1 id="glyph-dialog-title">${escapeHtml(pick(item.label, lang))}</h1>
      </div>
      <form method="dialog"><button class="btn btn--subtle btn--sm" value="close" autofocus>${escapeHtml(copy.close)}</button></form>
    </div>

    <div class="dlg-glyph-hero">
      <div class="dlg-glyph-hero__sym ${escapeHtml(item.fontClass)}" dir="${escapeHtml(item.dir)}">${escapeHtml(item.glyph)}</div>
      <div class="stack-sm">
        <div><strong>${lang === 'en' ? 'Transliteration' : 'Transliteración'}:</strong> <span>${escapeHtml(item.translit)}</span></div>
        <div><strong>${lang === 'en' ? 'Phonetic / IPA' : 'Valor fonético / AFI'}:</strong> <span>${escapeHtml(item.ipa)}</span></div>
        <div><strong>${lang === 'en' ? 'Convention / gloss' : 'Convención / glosa'}:</strong> <span>${escapeHtml(item.conv)}</span></div>
        ${item.num ? `<div><strong>${lang === 'en' ? 'Numeric value' : 'Valor numérico'}:</strong> <span>${item.num}</span></div>` : ''}
      </div>
    </div>

    ${item.disputed ? `
      <div class="panel--note">
        <strong>${escapeHtml(copy.badges.disputed)}</strong>
        <p class="small" style="margin-top:0.25rem;">${escapeHtml(pick(item.note, lang))}</p>
      </div>
    ` : `<p>${escapeHtml(pick(item.note, lang))}</p>`}

    <form id="dlg-note-form" class="stack-sm" style="padding-top:0.4rem;border-top:1px solid var(--line);">
      <label for="dlg-note-body" class="kicker">${escapeHtml(copy.atlas.noteTitle)}</label>
      <textarea id="dlg-note-body" class="textarea" rows="3" maxlength="2000" placeholder="${escapeHtml(copy.atlas.notePlaceholder)}">${escapeHtml(existingNote?.body || '')}</textarea>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
        <button type="submit" class="btn btn--ink btn--sm">${escapeHtml(copy.atlas.noteSave)}</button>
        ${existingNote?.body ? `<button type="button" class="btn btn--subtle btn--sm" id="dlg-note-del">${escapeHtml(copy.atlas.noteDelete)}</button>` : ''}
        <span class="small muted" id="dlg-note-status" role="status" aria-live="polite"></span>
      </div>
    </form>

    <div class="source-line">
      <strong>${escapeHtml(copy.atlas.sourcesLabel)}</strong> ${escapeHtml(script.sources.join(' · '))}
    </div>

    <div class="dlg-actions">
      <button type="button" class="btn ${saved ? 'btn--ghost' : 'btn--solid'} btn--sm" id="dlg-bookmark-btn">
        ${saved ? `★ ${escapeHtml(copy.atlas.bookmarkRemove)}` : `☆ ${escapeHtml(copy.atlas.bookmarkAdd)}`}
      </button>
      <button type="button" class="btn btn--ink btn--sm" id="dlg-practice-btn">${escapeHtml(copy.atlas.practiceBtn)}</button>
      <button type="button" class="btn btn--ghost btn--sm" id="dlg-trace-btn">${escapeHtml(copy.atlas.traceBtn)}</button>
    </div>
  `;

  body.querySelector('#dlg-bookmark-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      const nowSaved = await toggleBookmark(item.id, { scriptId: item.scriptId, title: `${item.code} ${item.translit}` });
      btn.textContent = nowSaved ? `★ ${copy.atlas.bookmarkRemove}` : `☆ ${copy.atlas.bookmarkAdd}`;
      btn.className = `btn ${nowSaved ? 'btn--ghost' : 'btn--solid'} btn--sm`;
      if (ctx.currentRoute === 'atlas') ctx.rerender();
    } catch (err) {
      ctx.handleAuthError(err);
    }
  });

  body.querySelector('#dlg-note-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const noteText = body.querySelector('#dlg-note-body')?.value || '';
    const statusEl = body.querySelector('#dlg-note-status');
    try {
      await saveNote({
        refId: item.id,
        scriptId: item.scriptId,
        title: `${item.code} ${item.translit}`,
        body: noteText.trim(),
        bookmarked: isBookmarked(item.id)
      });
      if (statusEl) statusEl.textContent = copy.atlas.noteSavedMsg;
      if (ctx.currentRoute === 'atlas') ctx.rerender();
    } catch (err) {
      ctx.handleAuthError(err);
      if (statusEl) statusEl.textContent = err?.message || 'Error';
    }
  });

  body.querySelector('#dlg-note-del')?.addEventListener('click', async () => {
    try {
      await removeNote(item.id);
      dlg.close();
      if (ctx.currentRoute === 'atlas') ctx.rerender();
    } catch (err) {
      ctx.handleAuthError(err);
    }
  });

  body.querySelector('#dlg-practice-btn')?.addEventListener('click', () => {
    dlg.close();
    ctx.navigate('practicar', { tab: 'sm2', deck: item.scriptId });
  });

  body.querySelector('#dlg-trace-btn')?.addEventListener('click', () => {
    dlg.close();
    ctx.navigate('practicar', { tab: 'calligraphy', specimenGlyph: item.glyph });
  });

  dlg.showModal();
}
