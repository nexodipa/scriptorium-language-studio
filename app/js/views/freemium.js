/* Scriptorium — Pillar 4: Unified Freemium Access, Server-Verified License & Backup */
import { SCRIPTS } from '../data/scripts.js';
import {
  getState,
  unlockProduct,
  setEntitlementState,
  exportStateJson,
  importStateJson,
  resetProgress
} from '../state.js';
import { isCloudReady, callVerifyLicense } from '../firebase-sync.js';
import { t, pick, escapeHtml } from '../i18n.js';

export function renderFreemium(root, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);
  const isAllOpen = state.demoUnlock || state.unlockedProducts.includes('coleccion');
  const showDemoControls = isCloudReady() && state.canDemo === true;
  const shop = window.SCRIPTORIUM_SHOP || {};

  root.innerHTML = `
    <section class="view-header">
      <div class="view-header__copy">
        <p class="kicker">${escapeHtml(copy.licencia.kicker)}</p>
        <h1>${escapeHtml(copy.licencia.title)}</h1>
        <p class="muted">${escapeHtml(copy.licencia.lead)}</p>
      </div>
    </section>

    <div class="grid-2" style="margin-bottom:1.25rem;">
      <article class="tier-card">
        <span class="badge badge--free" style="align-self:flex-start;">$0 USD</span>
        <h2>${escapeHtml(copy.licencia.freeTier)}</h2>
        <ul class="ticks">
          <li>${lang === 'en' ? 'Middle Egyptian (H00): all 24 uniliterals + PDF downloads' : 'Egipcio medio (H00): 24 signos uniliterales completos + PDFs'}</li>
          <li>${lang === 'en' ? 'Interactive previews for H01–H06' : 'Vistas previas interactivas de H01–H06'}</li>
          <li>${lang === 'en' ? 'Classical Latin Modules 0–3 + Ancient Greek M0–1 readers' : 'Latín clásico Módulos 0–3 + Griego antiguo M0–1'}</li>
          <li>${lang === 'en' ? 'Calligraphy tracing studio with stroke guides' : 'Estudio de caligrafía con guías de trazo'}</li>
          <li>${lang === 'en' ? 'SM-2 trainer, configurable quiz, transliterator & bounded tutor' : 'Repaso SM-2, quiz configurable, transliterador y tutor filológico'}</li>
        </ul>
      </article>

      <article class="tier-card tier-card--featured">
        <span class="badge badge--pro" style="align-self:flex-start;background:var(--crimson);color:#fff;">$24 USD · ${lang === 'en' ? 'One-time' : 'Pago único'}</span>
        <h2>${escapeHtml(copy.licencia.proTier)}</h2>
        <p class="small" style="color:var(--mute-lt);">${lang === 'en' ? 'Unlock individual sheets ($6 each) or the complete 6-sheet bundle ($24 on Gumroad).' : 'Desbloquea hojas individuales ($6 c/u) o la colección completa ($24 en Gumroad).'}</p>
        <ul class="ticks sheet-status-list">
          ${SCRIPTS.slice(1).map((s) => {
            const isOpen = isAllOpen || state.unlockedProducts.includes(s.id);
            const url = shop[s.id]?.url || '';
            return `
              <li style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span>${escapeHtml(s.id)} · ${escapeHtml(pick(s.title, lang))}</span>
                ${isOpen
                  ? `<span class="badge badge--free">${lang === 'en' ? 'Unlocked' : 'Activa'}</span>`
                  : (url ? `<a class="small" style="color:#ffd0d3;text-decoration:underline;white-space:nowrap;" href="${escapeHtml(url)}" target="_blank" rel="noopener">$6 →</a>` : '')}
              </li>
            `;
          }).join('')}
        </ul>
        <div style="margin-top:auto;padding-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.6rem;">
          ${shop.coleccion?.url ? `<a class="btn btn--solid btn--sm" href="${escapeHtml(shop.coleccion.url)}" target="_blank" rel="noopener">${escapeHtml(copy.licencia.openShop)} · $24</a>` : ''}
        </div>
      </article>
    </div>

    <div class="${showDemoControls ? 'grid-2' : ''}" style="margin-bottom:1.25rem;">
      ${showDemoControls ? `
      <section class="panel stack">
        <div>
          <p class="kicker">${escapeHtml(copy.licencia.demoLabel)}</p>
          <h3>${isAllOpen ? (lang === 'en' ? 'All 7 scripts are currently unlocked' : 'Las 7 escrituras están desbloqueadas') : (lang === 'en' ? 'Test the entire collection' : 'Prueba la colección completa')}</h3>
          <p class="small muted" style="margin-top:0.35rem;">${escapeHtml(copy.licencia.demoDesc)}</p>
        </div>
        <div>
          <button type="button" class="btn ${state.demoUnlock ? 'btn--ghost' : 'btn--ink'}" id="toggle-demo-btn">
            ${escapeHtml(state.demoUnlock ? copy.licencia.demoDisable : copy.licencia.demoEnable)}
          </button>
          <p class="small muted" id="demo-msg" role="status" aria-live="polite" style="margin-top:0.4rem;"></p>
        </div>
      </section>
      ` : ''}

      <section class="panel stack">
        <div>
          <p class="kicker">Gumroad License</p>
          <h3>${escapeHtml(copy.licencia.activateBtn)}</h3>
          <p class="small muted" style="margin-top:0.25rem;">${escapeHtml(copy.licencia.productSelectHint)}</p>
        </div>
        <form id="license-key-form" class="stack-sm" style="margin:0;">
          <label class="sr-only" for="license-product-select">${escapeHtml(copy.licencia.productLabel)}</label>
          <select id="license-product-select" class="select" name="productCode" style="width:100%;">
            <option value="auto">${escapeHtml(copy.licencia.productAuto)}</option>
            <option value="coleccion">${lang === 'en' ? 'Complete Bundle (H01–H06)' : 'Colección completa (H01–H06)'}</option>
            ${SCRIPTS.slice(1).map((s) => `<option value="${s.id}">${s.id} · ${escapeHtml(pick(s.title, lang))}</option>`).join('')}
          </select>
          <div class="controls-bar" style="margin:0;">
            <input class="input" style="flex:1 1 180px;min-width:0;" type="text" name="key" value="${escapeHtml(state.licenseKey)}" placeholder="${escapeHtml(copy.licencia.licensePlaceholder)}" autocomplete="off">
            <button type="submit" class="btn btn--solid btn--sm">${escapeHtml(copy.licencia.activateBtn)}</button>
          </div>
        </form>
        <p class="small" id="license-msg" role="status" aria-live="polite"></p>
      </section>
    </div>

    <section class="panel stack">
      <div>
        <p class="kicker">${escapeHtml(copy.licencia.backupTitle)}</p>
        <p class="small muted">${lang === 'en' ? 'Export your study history, notes, and bookmarks as a backup file.' : 'Exporta tu historial de estudio, notas y marcadores como archivo de respaldo.'}</p>
      </div>
      <div class="controls-bar" style="margin:0;">
        <button type="button" class="btn btn--ink btn--sm" id="btn-export-json">${escapeHtml(copy.licencia.exportBtn)}</button>
        <label class="btn btn--ghost btn--sm" style="cursor:pointer;">
          <span>${escapeHtml(copy.licencia.importBtn)}</span>
          <input type="file" id="input-import-json" accept="application/json" hidden>
        </label>
        <button type="button" class="btn btn--subtle btn--sm" id="btn-reset-data">${escapeHtml(copy.licencia.resetBtn)}</button>
      </div>
      <p class="small muted" id="backup-msg" role="status" aria-live="polite"></p>
    </section>
  `;

  root.querySelector('#toggle-demo-btn')?.addEventListener('click', async () => {
    if (!isCloudReady() || !getState().canDemo) return;
    const next = !getState().demoUnlock;
    const msg = root.querySelector('#demo-msg');
    try {
      if (msg) msg.textContent = lang === 'en' ? 'Updating account…' : 'Actualizando tu cuenta…';
      const res = await callVerifyLicense({ mode: 'demo', enabled: next });
      setEntitlementState({ unlockedProducts: res.unlockedProducts, demoUnlock: res.demoUnlock });
      renderFreemium(root, ctx);
    } catch (err) {
      ctx.handleAuthError(err);
      if (msg) msg.textContent = err?.message || 'Error';
    }
  });

  bindLicenseForm(root.querySelector('#license-key-form'), root.querySelector('#license-msg'), lang, ctx, () => renderFreemium(root, ctx));

  root.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([exportStateJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scriptorium-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  root.querySelector('#input-import-json')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    const msg = root.querySelector('#backup-msg');
    if (!file || !msg) return;
    try {
      const txt = await file.text();
      importStateJson(txt);
      msg.textContent = lang === 'en' ? 'Backup loaded.' : 'Respaldo cargado.';
      ctx.rerender();
    } catch {
      msg.textContent = lang === 'en' ? 'Invalid backup file.' : 'Archivo de respaldo no válido.';
    }
  });

  root.querySelector('#btn-reset-data')?.addEventListener('click', () => {
    resetProgress();
    const msg = root.querySelector('#backup-msg');
    if (msg) msg.textContent = lang === 'en' ? 'View cleared.' : 'Vista reiniciada.';
    ctx.rerender();
  });
}

export function renderLicenseDialogContent(body, dlg, ctx) {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);
  const showDemoControls = isCloudReady() && state.canDemo === true;
  const shopUrl = window.SCRIPTORIUM_SHOP?.coleccion?.url || '';

  body.innerHTML = `
    <div class="dlg-head">
      <div>
        <p class="kicker">${escapeHtml(copy.licencia.proTier)}</p>
        <h1 id="license-dialog-title">${escapeHtml(copy.atlas.unlockCta)}</h1>
      </div>
      <form method="dialog"><button class="btn btn--subtle btn--sm" value="close" autofocus>${escapeHtml(copy.close)}</button></form>
    </div>

    <p class="small muted">${escapeHtml(showDemoControls ? copy.licencia.demoDesc : copy.licencia.productSelectHint)}</p>

    <div class="dlg-actions">
      ${showDemoControls ? `
        <button type="button" class="btn ${state.demoUnlock ? 'btn--ghost' : 'btn--ink'}" id="dlg-demo-btn">
          ${escapeHtml(state.demoUnlock ? copy.licencia.demoDisable : copy.licencia.demoEnable)}
        </button>
      ` : ''}
      ${shopUrl ? `<a class="btn btn--solid" href="${escapeHtml(shopUrl)}" target="_blank" rel="noopener">${escapeHtml(copy.licencia.openShop)} · $24</a>` : ''}
    </div>

    <form id="dlg-license-form" class="stack-sm" style="margin:0;">
      <select class="select" name="productCode" style="width:100%;" aria-label="${escapeHtml(copy.licencia.productLabel)}">
        <option value="auto">${escapeHtml(copy.licencia.productAuto)}</option>
        <option value="coleccion">${lang === 'en' ? 'Complete Bundle (H01–H06)' : 'Colección completa (H01–H06)'}</option>
        ${SCRIPTS.slice(1).map((s) => `<option value="${s.id}">${s.id} · ${escapeHtml(pick(s.title, lang))}</option>`).join('')}
      </select>
      <div class="controls-bar" style="margin:0;">
        <input class="input" style="flex:1 1 180px;min-width:0;" type="text" name="key" value="${escapeHtml(state.licenseKey)}" placeholder="${escapeHtml(copy.licencia.licensePlaceholder)}" autocomplete="off">
        <button type="submit" class="btn btn--solid btn--sm">${escapeHtml(copy.licencia.activateBtn)}</button>
      </div>
    </form>
    <p class="small" id="dlg-license-msg" role="status" aria-live="polite"></p>
  `;

  body.querySelector('#dlg-demo-btn')?.addEventListener('click', async () => {
    if (!isCloudReady() || !getState().canDemo) return;
    const next = !getState().demoUnlock;
    try {
      const res = await callVerifyLicense({ mode: 'demo', enabled: next });
      setEntitlementState({ unlockedProducts: res.unlockedProducts, demoUnlock: res.demoUnlock });
      dlg.close();
      ctx.rerender();
    } catch (err) {
      dlg.close();
      ctx.handleAuthError(err);
    }
  });

  bindLicenseForm(body.querySelector('#dlg-license-form'), body.querySelector('#dlg-license-msg'), lang, ctx, () => {
    dlg.close();
    ctx.rerender();
  });
}

const OFFLINE_PERMALINKS = {
  coleccion: 'scriptorium-coleccion',
  H01: 'scriptorium-h01',
  H02: 'scriptorium-h02',
  H03: 'scriptorium-h03',
  H04: 'scriptorium-h04',
  H05: 'scriptorium-h05',
  H06: 'scriptorium-h06'
};

function bindLicenseForm(form, msgEl, lang, ctx, onSuccess) {
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const key = String(fd.get('key') || '').trim();
    const productCode = String(fd.get('productCode') || 'auto');
    if (!key) {
      if (msgEl) msgEl.textContent = lang === 'en' ? 'Enter a license key first.' : 'Introduce una clave de licencia.';
      return;
    }

    if (msgEl) msgEl.textContent = lang === 'en' ? 'Verifying license…' : 'Verificando licencia…';

    if (isCloudReady()) {
      try {
        const res = await callVerifyLicense({ licenseKey: key, productCode });
        setEntitlementState({ unlockedProducts: res.unlockedProducts, demoUnlock: res.demoUnlock });
        if (msgEl) {
          msgEl.textContent = lang === 'en'
            ? `Verified (${res.productCode || productCode}) on your account!`
            : `¡Compra verificada (${res.productCode || productCode}) en tu cuenta!`;
        }
        onSuccess();
      } catch (err) {
        if (err?.needsStandalone) ctx.handleAuthError(err);
        if (msgEl) msgEl.textContent = err?.message || (lang === 'en' ? 'Verification failed.' : 'No se pudo verificar.');
      }
      return;
    }

    const candidates = productCode === 'auto'
      ? ['coleccion', 'H01', 'H02', 'H03', 'H04', 'H05', 'H06']
      : [productCode];

    try {
      for (const code of candidates) {
        const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            product_permalink: OFFLINE_PERMALINKS[code] || 'scriptorium-coleccion',
            license_key: key,
            increment_uses_count: 'false'
          })
        });
        if (!res.ok) continue;
        const data = await res.json();
        if (data?.success && !data?.purchase?.refunded && !data?.purchase?.chargebacked && !data?.purchase?.disputed) {
          unlockProduct(code, key);
          if (msgEl) msgEl.textContent = lang === 'en' ? `License verified (${code})!` : `¡Licencia verificada (${code})!`;
          onSuccess();
          return;
        }
      }
      if (msgEl) msgEl.textContent = lang === 'en' ? 'Key not verified for the selected sheet or bundle.' : 'No se pudo verificar la clave para esa hoja o colección.';
    } catch {
      if (msgEl) msgEl.textContent = lang === 'en' ? 'Offline or Gumroad unreachable.' : 'Sin conexión o Gumroad inaccesible.';
    }
  });
}
