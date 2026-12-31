/* Scriptorium — Unified App State (Cloud-synced when signed in via Google) */
import {
  isCloudReady,
  getCurrentUser,
  upsertStudyCard,
  upsertStudyNote,
  deleteStudyNote,
  upsertExerciseProgress,
  upsertUserStats,
  createA4Preset,
  deleteA4Preset
} from './firebase-sync.js';

const STORAGE_KEY = 'scriptorium_pwa_v1';

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDefaultState() {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  return {
    version: 2,
    lang: urlLang === 'en' ? 'en' : 'es',
    unlockedProducts: ['H00'],
    demoUnlock: false,
    canDemo: false,
    licenseKey: '',
    sm2: {},
    notes: {},
    bookmarks: [],
    completedExercises: {},
    a4Presets: [],
    stats: {
      reviewsTotal: 0,
      streakDays: 0,
      lastStudyDate: '',
      dailyCount: 0,
      dailyGoal: 15
    },
    aiSettings: {
      apiKey: '',
      model: 'gemini-2.5-flash'
    }
  };
}

let state = loadLocalPreferences();
const listeners = new Set();

function loadLocalPreferences() {
  const base = getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    return {
      ...base,
      ...parsed,
      lang: urlLang === 'en' || urlLang === 'es' ? urlLang : (parsed.lang || base.lang),
      unlockedProducts: ['H00'],
      demoUnlock: false,
      canDemo: false,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      a4Presets: Array.isArray(parsed.a4Presets) ? parsed.a4Presets : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      sm2: parsed.sm2 && typeof parsed.sm2 === 'object' ? parsed.sm2 : {},
      completedExercises: parsed.completedExercises && typeof parsed.completedExercises === 'object' ? parsed.completedExercises : {},
      stats: { ...base.stats, ...(parsed.stats || {}) },
      aiSettings: { ...base.aiSettings, ...(parsed.aiSettings || {}) }
    };
  } catch {
    return base;
  }
}

function persistLocal() {
  // Keep lightweight UI preferences (language, optional BYOK key). Never persist entitlements or license keys locally.
  try {
    const copy = isCloudReady()
      ? { lang: state.lang, aiSettings: state.aiSettings }
      : {
          version: state.version,
          lang: state.lang,
          sm2: state.sm2,
          notes: state.notes,
          bookmarks: state.bookmarks,
          completedExercises: state.completedExercises,
          a4Presets: state.a4Presets,
          stats: state.stats,
          aiSettings: state.aiSettings
        };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function emit(reason = 'change') {
  persistLocal();
  listeners.forEach((fn) => fn(state, reason));
}

export function applyCloudSnapshot(event) {
  if (!event) return;
  if (event.type === 'study_cards') {
    state.sm2 = event.data || {};
    const derivedTotal = Object.values(state.sm2).reduce(
      (acc, c) => acc + Math.max(0, Number(c.repetitions) || 0) + Math.max(0, Number(c.lapses) || 0),
      0
    );
    state.stats.reviewsTotal = Math.max(state.stats.reviewsTotal || 0, derivedTotal);
    emit('cloud-cards');
  } else if (event.type === 'study_notes') {
    state.notes = event.data || {};
    state.bookmarks = Object.values(state.notes)
      .filter((n) => n.bookmarked)
      .map((n) => n.refId);
    emit('cloud-notes');
  } else if (event.type === 'exercise_progress') {
    state.completedExercises = event.data || {};
    emit('cloud-exercises');
  } else if (event.type === 'a4_presets') {
    state.a4Presets = event.data || [];
    emit('cloud-presets');
  } else if (event.type === 'user_stats') {
    const d = event.data || {};
    const today = todayIso();
    state.stats = {
      reviewsTotal: Math.max(0, Number(d.reviewsTotal) || 0),
      streakDays: Math.max(0, Number(d.streakDays) || 0),
      lastStudyDate: typeof d.lastStudyDate === 'string' ? d.lastStudyDate : '',
      dailyCount: d.lastStudyDate === today ? Math.max(0, Number(d.dailyCount) || 0) : 0,
      dailyGoal: Math.min(500, Math.max(1, Number(d.dailyGoal) || 15))
    };
    emit('cloud-stats');
  } else if (event.type === 'user_entitlements') {
    state.unlockedProducts = Array.from(new Set(['H00', ...(event.data?.unlockedProducts || [])]));
    state.demoUnlock = Boolean(event.data?.demoUnlock);
    emit('cloud-entitlements');
  }
}

export function clearUserCloudState() {
  state.sm2 = {};
  state.notes = {};
  state.bookmarks = [];
  state.completedExercises = {};
  state.a4Presets = [];
  state.unlockedProducts = ['H00'];
  state.demoUnlock = false;
  state.canDemo = false;
  state.stats = { reviewsTotal: 0, streakDays: 0, lastStudyDate: '', dailyCount: 0, dailyGoal: 15 };
  emit('cloud-signout');
}

export function setCanDemo(flag) {
  state.canDemo = Boolean(flag);
  emit('capabilities');
}

export function setLang(lang) {
  if (lang !== 'es' && lang !== 'en') return;
  state.lang = lang;
  document.documentElement.lang = lang;
  emit('lang');
}

export function isBookmarked(itemId) {
  return state.bookmarks.includes(itemId);
}

export function getNote(refId) {
  return state.notes[refId] || null;
}

export async function toggleBookmark(itemId, meta = {}) {
  const existing = state.notes[itemId];
  const nextBookmarked = !isBookmarked(itemId);

  if (isCloudReady()) {
    await upsertStudyNote({
      refId: itemId,
      scriptId: meta.scriptId || existing?.scriptId || 'H00',
      title: meta.title !== undefined ? meta.title : (existing?.title ?? itemId),
      body: existing?.body || '',
      bookmarked: nextBookmarked
    });
    return nextBookmarked;
  }

  // Fallback for pure static mode without backend
  const idx = state.bookmarks.indexOf(itemId);
  if (idx >= 0) state.bookmarks.splice(idx, 1);
  else state.bookmarks.push(itemId);
  state.notes[itemId] = {
    refId: itemId,
    scriptId: meta.scriptId || existing?.scriptId || 'H00',
    title: meta.title !== undefined ? meta.title : (existing?.title ?? itemId),
    body: existing?.body || '',
    bookmarked: nextBookmarked
  };
  emit('bookmarks');
  return nextBookmarked;
}

export async function saveNote({ refId, scriptId, title, body, bookmarked }) {
  const existing = state.notes[refId];
  const nextBookmarked = typeof bookmarked === 'boolean' ? bookmarked : Boolean(existing?.bookmarked);
  const nextTitle = title !== undefined ? String(title) : String(existing?.title ?? refId);

  if (isCloudReady()) {
    await upsertStudyNote({
      refId,
      scriptId: scriptId || existing?.scriptId || 'H00',
      title: nextTitle,
      body: body || '',
      bookmarked: nextBookmarked
    });
    return;
  }

  state.notes[refId] = {
    refId,
    scriptId: scriptId || existing?.scriptId || 'H00',
    title: nextTitle,
    body: body || '',
    bookmarked: nextBookmarked
  };
  if (nextBookmarked && !state.bookmarks.includes(refId)) state.bookmarks.push(refId);
  emit('notes');
}

export async function removeNote(refId) {
  if (isCloudReady()) {
    await deleteStudyNote(refId);
    return;
  }
  delete state.notes[refId];
  state.bookmarks = state.bookmarks.filter((id) => id !== refId);
  emit('notes');
}

function computeNextStats(prev) {
  const today = todayIso();
  const yesterday = new Date(Date.now() - 86400000);
  const yIso = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  const isSameDay = prev.lastStudyDate === today;
  const streakDays = isSameDay
    ? Math.max(1, Number(prev.streakDays) || 1)
    : (prev.lastStudyDate === yIso ? (Number(prev.streakDays) || 0) + 1 : 1);
  return {
    reviewsTotal: (Number(prev.reviewsTotal) || 0) + 1,
    streakDays,
    lastStudyDate: today,
    dailyCount: isSameDay ? (Number(prev.dailyCount) || 0) + 1 : 1,
    dailyGoal: Math.min(500, Math.max(1, Number(prev.dailyGoal) || 15))
  };
}

export async function saveSm2Review(itemId, nextCardState, scriptId = 'H00') {
  const nextStats = computeNextStats(state.stats);
  if (isCloudReady()) {
    await upsertStudyCard(itemId, scriptId, nextCardState);
    state.stats = nextStats;
    await upsertUserStats(nextStats).catch(() => null);
    emit('sm2-stats');
    return;
  }

  state.sm2[itemId] = nextCardState;
  state.stats = nextStats;
  emit('sm2');
}

export async function updateDailyGoal(goal) {
  const cleanGoal = Math.min(500, Math.max(1, Math.trunc(Number(goal) || 15)));
  const nextStats = { ...state.stats, dailyGoal: cleanGoal };
  state.stats = nextStats;
  if (isCloudReady() && getCurrentUser()) {
    await upsertUserStats(nextStats).catch(() => null);
  }
  emit('goal');
}

export async function markExerciseComplete(exId, isCorrect, moduleId = 'm1') {
  const prev = state.completedExercises[exId];
  const attempts = (Number(prev?.attempts) || 0) + 1;

  if (isCloudReady()) {
    // Only sync when already signed in to avoid interrupting quiz clicks unexpectedly, unless caller prompts sign-in.
    if (getCurrentUser()) {
      await upsertExerciseProgress(exId, moduleId, isCorrect, attempts);
      return;
    }
  }
  state.completedExercises[exId] = { moduleId, isCorrect: Boolean(isCorrect), attempts, updatedAt: Date.now() };
  emit('exercise');
}

export async function saveA4Preset({ title, sections, includeBookmarks }) {
  if (isCloudReady()) {
    return await createA4Preset({ title, sections, includeBookmarks });
  }
  const id = `local_${Date.now()}`;
  state.a4Presets.push({ id, title, sections: [...sections], includeBookmarks: Boolean(includeBookmarks) });
  emit('presets');
  return id;
}

export async function removeA4Preset(presetId) {
  if (isCloudReady()) {
    await deleteA4Preset(presetId);
    return;
  }
  state.a4Presets = state.a4Presets.filter((p) => p.id !== presetId);
  emit('presets');
}

export function setEntitlementState({ unlockedProducts, demoUnlock }) {
  if (Array.isArray(unlockedProducts)) {
    state.unlockedProducts = Array.from(new Set(['H00', ...unlockedProducts]));
  }
  if (typeof demoUnlock === 'boolean') state.demoUnlock = demoUnlock;
  emit('license');
}

export function unlockProduct(productCode, licenseKey = '') {
  if (!state.unlockedProducts.includes(productCode)) {
    state.unlockedProducts.push(productCode);
  }
  if (licenseKey) state.licenseKey = licenseKey;
  emit('license');
}

export function setAiSettings({ apiKey, model }) {
  if (typeof apiKey === 'string') state.aiSettings.apiKey = apiKey.trim();
  if (typeof model === 'string' && model.trim()) state.aiSettings.model = model.trim();
  emit('ai');
}

export function exportStateJson() {
  const safeCopy = { ...state, licenseKey: '', aiSettings: { model: state.aiSettings.model, apiKey: '' } };
  return JSON.stringify(safeCopy, null, 2);
}

export function importStateJson(rawJson) {
  const parsed = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== 'object') throw new Error('Invalid file');
  const currentKey = state.aiSettings.apiKey;
  state = {
    ...getDefaultState(),
    ...parsed,
    unlockedProducts: ['H00'],
    demoUnlock: false,
    canDemo: false,
    licenseKey: '',
    aiSettings: {
      model: parsed.aiSettings?.model || 'gemini-2.5-flash',
      apiKey: currentKey
    }
  };
  emit('import');
}

export function resetProgress() {
  const lang = state.lang;
  const keepKey = state.aiSettings.apiKey;
  state = getDefaultState();
  state.lang = lang;
  state.aiSettings.apiKey = keepKey;
  emit('reset');
}
