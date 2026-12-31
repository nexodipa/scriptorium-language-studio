/* Scriptorium — Main Router, Google Auth Header, Cloud Sync, Dialog Fallbacks & Service Worker */
import {
  getState,
  setLang,
  setAiSettings,
  setCanDemo,
  applyCloudSnapshot,
  clearUserCloudState
} from './state.js';
import {
  initCloud,
  isCloudReady,
  onAuthChange,
  onCloudData,
  onCloudError,
  signInWithGoogle,
  signOutUser,
  getCurrentUser,
  getStandaloneAuthUrl,
  fetchAccountCapabilities
} from './firebase-sync.js';
import { t, escapeHtml } from './i18n.js';
import { renderAtlas, setAtlasFilter } from './views/atlas.js';
import { renderTrainer, setTrainerState } from './views/trainer.js';
import { setCalligraphyGlyph } from './views/calligraphy.js';
import { renderClassics, setClassicsTab } from './views/classics.js';
import { queueTutorPrompt } from './views/tutor.js';
import { renderWorkbench, setWorkbenchTab } from './views/workbench.js';
import { renderFreemium, renderLicenseDialogContent } from './views/freemium.js';

const ROUTES = ['atlas', 'practicar', 'clasicas', 'taller', 'licencia'];
let currentRoute = 'atlas';
let deferredInstallPrompt = null;
let authBanner = null;

function parseRoute() {
  const raw = (window.location.hash || '#atlas').replace(/^#/, '');
  const [routePart, queryPart = ''] = raw.split('?');
  const route = routePart.toLowerCase();
  const params = new URLSearchParams(queryPart);
  if (route === 'atlas' && params.get('script')) setAtlasFilter(params.get('script'));
  if (route === 'practicar') {
    const opts = {};
    if (params.get('tab')) opts.tab = params.get('tab');
    if (params.get('deck')) opts.deck = params.get('deck');
    if (Object.keys(opts).length) setTrainerState(opts);
  }
  if (route === 'clasicas' && params.get('tab')) setClassicsTab(params.get('tab'));
  if (route === 'taller' && params.get('tab')) setWorkbenchTab(params.get('tab'));
  return ROUTES.includes(route) ? route : 'atlas';
}

function renderAuthBanner() {
  const mount = document.getElementById('auth-fallback-root');
  if (!mount) return;
  if (!authBanner) {
    mount.innerHTML = '';
    return;
  }
  const copy = t(getState().lang);
  mount.innerHTML = `
    <div class="auth-banner" role="alert">
      <span class="small"><strong>${escapeHtml(authBanner.msg)}</strong></span>
      <div style="display:flex;gap:0.5rem;align-items:center;">
        ${authBanner.url ? `<a class="btn btn--ink btn--sm" href="${escapeHtml(authBanner.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.openBrowserSignIn)}</a>` : ''}
        <button type="button" class="btn btn--subtle btn--sm" id="dismiss-auth-banner">${escapeHtml(copy.close)}</button>
      </div>
    </div>
  `;
  mount.querySelector('#dismiss-auth-banner')?.addEventListener('click', () => {
    authBanner = null;
    renderAuthBanner();
  });
}

function handleAuthError(err) {
  const copy = t(getState().lang);
  if (err?.needsStandalone) {
    authBanner = {
      msg: copy.popupBlockedMsg,
      url: err.standaloneUrl || getStandaloneAuthUrl()
    };
  } else {
    authBanner = {
      msg: err?.message || copy.popupBlockedMsg,
      url: ''
    };
  }
  renderAuthBanner();
}

function updateAuthButton(user) {
  const btn = document.getElementById('auth-action-btn');
  const avatar = document.getElementById('auth-avatar');
  const label = document.getElementById('auth-btn-label');
  const copy = t(getState().lang);
  if (!btn || !label || !avatar) return;
  btn.hidden = !isCloudReady();

  if (user) {
    const initial = (user.displayName || user.email || 'S').trim()[0].toUpperCase();
    avatar.textContent = initial;
    avatar.hidden = false;
    label.textContent = user.displayName ? user.displayName.split(' ')[0] : copy.signOut;
    btn.setAttribute('aria-label', `${user.email || ''} — ${copy.signOut}`);
    btn.title = `${user.email || ''} · ${copy.signOut}`;
  } else {
    avatar.hidden = true;
    label.textContent = copy.signIn;
    btn.setAttribute('aria-label', copy.signIn);
    btn.title = copy.signIn;
  }
}

function updateShellText() {
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);
  document.documentElement.lang = lang;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt('skip-link', copy.skip);
  setTxt('brand-sub', copy.brandSub);
  setTxt('footer-note', copy.footer.note);
  setTxt('footer-site', copy.footer.site);
  setTxt('footer-shop', copy.footer.shop);
  setTxt('footer-privacy', copy.footer.privacy);

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'es' ? 'EN' : 'ES';

  const settingsBtn = document.getElementById('open-settings-btn');
  if (settingsBtn) settingsBtn.setAttribute('aria-label', copy.settings.title);

  document.querySelectorAll('[data-route]').forEach((link) => {
    const r = link.dataset.route;
    link.textContent = copy.nav[r] || r;
    if (r === currentRoute) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.title = `${copy.nav[currentRoute]} | Scriptorium`;
  updateAuthButton(getCurrentUser());
  updateNetworkStatus();
  renderAuthBanner();
}

function updateNetworkStatus() {
  const dot = document.getElementById('network-status');
  const lbl = document.getElementById('network-status-label');
  const copy = t(getState().lang);
  const online = navigator.onLine;
  if (dot) dot.classList.toggle('is-offline', !online);
  if (lbl) lbl.textContent = online ? copy.online : copy.offline;
}

/**
 * Reusable accessible tabs helper (Modern Web Guidance pattern).
 */
function initTabs(container, onSelect) {
  if (!container) return;
  const tablist = container.querySelector('[role="tablist"]');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = [...container.querySelectorAll(':scope > [role="tabpanel"]')];

  const activate = (targetTab, focusTab = false) => {
    const targetId = targetTab.dataset.tabTarget;
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });
    panels.forEach((panel) => {
      const match = panel.getAttribute('aria-labelledby') === targetTab.id;
      if (match) {
        panel.removeAttribute('hidden');
        panel.setAttribute('tabindex', '0');
      } else {
        panel.setAttribute('hidden', 'until-found');
        panel.removeAttribute('tabindex');
      }
    });
    if (focusTab) {
      targetTab.focus();
      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    if (typeof onSelect === 'function') onSelect(targetId);
  };

  tabs.forEach((tab) => {
    const selected = tab.getAttribute('aria-selected') === 'true';
    tab.setAttribute('tabindex', selected ? '0' : '-1');
    tab.addEventListener('click', () => activate(tab, false));
    tab.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(tab);
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const tab = tabs.find((tEl) => tEl.id === panel.getAttribute('aria-labelledby'));
      if (tab) activate(tab, false);
    });
  });
}

function openLicenseDialog() {
  const dlg = document.getElementById('license-dialog');
  const body = document.getElementById('license-dialog-body');
  if (!dlg || !body) return;
  renderLicenseDialogContent(body, dlg, ctx);
  dlg.showModal();
}

function openSettingsDialog() {
  const dlg = document.getElementById('settings-dialog');
  const body = document.getElementById('settings-dialog-body');
  if (!dlg || !body) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  body.innerHTML = `
    <div class="dlg-head">
      <h1 id="settings-dialog-title">${escapeHtml(copy.settings.title)}</h1>
      <form method="dialog"><button class="btn btn--subtle btn--sm" value="close" autofocus>${escapeHtml(copy.close)}</button></form>
    </div>

    <div class="panel panel--bone stack-sm">
      <strong>${escapeHtml(copy.settings.installTitle)}</strong>
      <p class="small muted">${escapeHtml(copy.settings.installDone)}</p>
      ${deferredInstallPrompt
        ? `<button type="button" class="btn btn--solid btn--sm" id="pwa-install-btn" style="align-self:flex-start;">${escapeHtml(copy.settings.installBtn)}</button>`
        : ''}
    </div>

    <form id="settings-ai-form" class="stack-sm">
      <strong>${escapeHtml(copy.settings.aiTitle)}</strong>
      <p class="small muted">${escapeHtml(copy.settings.aiDesc)}</p>
      <label for="ai-key-input" class="small" style="font-weight:700;">${escapeHtml(copy.settings.aiKeyLabel)}</label>
      <input id="ai-key-input" class="input" type="password" value="${escapeHtml(state.aiSettings.apiKey)}" placeholder="AIza..." autocomplete="off">
      <div class="dlg-actions">
        <button type="submit" class="btn btn--ink btn--sm">${escapeHtml(copy.settings.saveBtn)}</button>
        ${state.aiSettings.apiKey ? `<button type="button" class="btn btn--subtle btn--sm" id="ai-clear-btn">${lang === 'en' ? 'Remove key' : 'Quitar clave'}</button>` : ''}
      </div>
      <p class="small muted" id="settings-msg" role="status"></p>
    </form>
  `;

  body.querySelector('#pwa-install-btn')?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    dlg.close();
  });

  body.querySelector('#settings-ai-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = body.querySelector('#ai-key-input')?.value || '';
    setAiSettings({ apiKey: val });
    const msg = body.querySelector('#settings-msg');
    if (msg) msg.textContent = lang === 'en' ? 'Saved.' : 'Guardado.';
    if (currentRoute === 'clasicas') renderRoute();
  });

  body.querySelector('#ai-clear-btn')?.addEventListener('click', () => {
    setAiSettings({ apiKey: '' });
    openSettingsDialog();
    if (currentRoute === 'clasicas') renderRoute();
  });

  dlg.showModal();
}

const ctx = {
  get currentRoute() { return currentRoute; },
  initTabs,
  openLicenseDialog,
  openSettingsDialog,
  handleAuthError,
  rerender: () => renderRoute(),
  askTutor: (promptText) => queueTutorPrompt(promptText),
  navigate: (route, opts = {}) => {
    if (route === 'atlas' && opts.script) setAtlasFilter(opts.script);
    if (route === 'practicar') {
      setTrainerState(opts);
      if (opts.specimenGlyph) setCalligraphyGlyph(opts.specimenGlyph);
    }
    if (route === 'clasicas' && opts.tab) setClassicsTab(opts.tab);
    if (window.location.hash !== `#${route}`) {
      window.location.hash = `#${route}`;
    } else {
      currentRoute = route;
      renderRoute();
    }
  }
};

function renderRoute() {
  currentRoute = parseRoute();
  updateShellText();
  const root = document.getElementById('view-root');
  if (!root) return;

  if (currentRoute === 'atlas') renderAtlas(root, ctx);
  else if (currentRoute === 'practicar') renderTrainer(root, ctx);
  else if (currentRoute === 'clasicas') renderClassics(root, ctx);
  else if (currentRoute === 'taller') renderWorkbench(root, ctx);
  else if (currentRoute === 'licencia') renderFreemium(root, ctx);
}

function setupDialogFallbacks() {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  document.getElementById('open-settings-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openSettingsDialog();
  });

  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('close', () => { dlg.returnValue = ''; });
  });
}

function registerPwa() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => null);
    });
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });
  window.addEventListener('online', updateNetworkStatus);
  window.addEventListener('offline', updateNetworkStatus);
}

async function boot() {
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    const next = getState().lang === 'es' ? 'en' : 'es';
    setLang(next);
    renderRoute();
  });

  document.getElementById('auth-action-btn')?.addEventListener('click', async () => {
    try {
      if (getCurrentUser()) {
        await signOutUser();
        clearUserCloudState();
      } else {
        await signInWithGoogle();
        authBanner = null;
      }
      renderRoute();
    } catch (err) {
      handleAuthError(err);
    }
  });

  window.addEventListener('hashchange', () => {
    renderRoute();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  setupDialogFallbacks();
  registerPwa();
  renderRoute();

  // Initialize cloud auth & scoped realtime listeners (non-blocking)
  onAuthChange(async (user) => {
    updateAuthButton(user);
    if (!user) {
      clearUserCloudState();
      renderRoute();
      return;
    }
    try {
      const caps = await fetchAccountCapabilities();
      setCanDemo(caps?.canDemo === true);
    } catch {
      setCanDemo(false);
    }
    renderRoute();
  });
  onCloudData((event) => {
    applyCloudSnapshot(event);
    renderRoute();
  });
  onCloudError((errInfo) => {
    console.warn('Cloud sync alert:', errInfo.path);
  });

  await initCloud();
  updateAuthButton(getCurrentUser());
}

boot();
