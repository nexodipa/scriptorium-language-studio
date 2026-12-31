/* Scriptorium — Firebase Auth (Google Sign-In) & Firestore Enterprise Cloud Sync */
const PLACEHOLDER_PREFIX_RE = /^(?:YOUR_|REPLACE_|CHANGE_ME|EXAMPLE|PLACEHOLDER|<.*>|TODO)/i;
const PLACEHOLDER_DOMAIN_RE = /(?:^|[@.])(?:example\.com|example\.org|example\.net)$/i;

function isPlaceholderValue(val) {
  if (typeof val !== 'string') return true;
  const trimmed = val.trim();
  if (!trimmed) return true;
  if (PLACEHOLDER_PREFIX_RE.test(trimmed)) return true;
  if (PLACEHOLDER_DOMAIN_RE.test(trimmed)) return true;
  if (trimmed.includes('YOUR_FIREBASE_') || trimmed.includes('YOUR_GCP_')) return true;
  return false;
}

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

const MAX_EPOCH_MS = 4102444800000;
const VALID_SCRIPT_IDS = new Set(['H00', 'H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'latin-m1', 'latin-m2', 'latin-m3', 'greek-m1', 'saved']);
const VALID_MODULE_IDS = new Set(['m0', 'm1', 'm2', 'm3', 'grc-m1']);

let sdk = null;
let app = null;
let auth = null;
let db = null;
let initPromise = null;
let cloudAvailable = false;
let currentUser = null;
let unsubscribers = [];

const authListeners = new Set();
const dataListeners = new Set();
const errorListeners = new Set();

export function isCloudReady() {
  return cloudAvailable && Boolean(sdk) && Boolean(auth) && Boolean(db);
}

export function getCurrentUser() {
  return currentUser;
}

export function onAuthChange(fn) {
  authListeners.add(fn);
  fn(currentUser);
  return () => authListeners.delete(fn);
}

export function onCloudData(fn) {
  dataListeners.add(fn);
  return () => dataListeners.delete(fn);
}

export function onCloudError(fn) {
  errorListeners.add(fn);
  return () => errorListeners.delete(fn);
}

export function handleFirestoreError(error, operationType, path, shouldThrow = true) {
  const u = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  errorListeners.forEach((fn) => fn(errInfo));
  if (shouldThrow) throw new Error(JSON.stringify(errInfo));
}

function clearSubscriptions() {
  unsubscribers.forEach((unsub) => {
    try { unsub(); } catch { /* ignore */ }
  });
  unsubscribers = [];
}

function attachUserSubscriptions(user) {
  clearSubscriptions();
  if (!user || !sdk || !db) return;

  const cardsQ = sdk.query(sdk.collection(db, 'study_cards'), sdk.where('ownerId', '==', user.uid));
  unsubscribers.push(sdk.onSnapshot(
    cardsQ,
    (snap) => {
      const cards = {};
      snap.forEach((d) => {
        const data = d.data();
        if (data.itemId) {
          cards[data.itemId] = {
            repetitions: data.repetitions || 0,
            intervalDays: data.intervalDays || 0,
            easeFactor: data.easeFactor || 2.5,
            lapses: data.lapses || 0,
            lastReviewedAt: data.lastReviewedAt || 0,
            nextDueAt: data.nextDueAt || 0
          };
        }
      });
      dataListeners.forEach((fn) => fn({ type: 'study_cards', data: cards }));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'study_cards', false)
  ));

  const notesQ = sdk.query(sdk.collection(db, 'study_notes'), sdk.where('ownerId', '==', user.uid));
  unsubscribers.push(sdk.onSnapshot(
    notesQ,
    (snap) => {
      const notes = {};
      snap.forEach((d) => {
        const data = d.data();
        if (data.refId) {
          notes[data.refId] = {
            refId: data.refId,
            scriptId: data.scriptId || 'H00',
            title: data.title || '',
            body: data.body || '',
            bookmarked: Boolean(data.bookmarked)
          };
        }
      });
      dataListeners.forEach((fn) => fn({ type: 'study_notes', data: notes }));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'study_notes', false)
  ));

  const exQ = sdk.query(sdk.collection(db, 'exercise_progress'), sdk.where('ownerId', '==', user.uid));
  unsubscribers.push(sdk.onSnapshot(
    exQ,
    (snap) => {
      const progress = {};
      snap.forEach((d) => {
        const data = d.data();
        if (data.exerciseId) {
          progress[data.exerciseId] = {
            moduleId: data.moduleId || 'm1',
            isCorrect: Boolean(data.isCorrect),
            attempts: data.attempts || 1
          };
        }
      });
      dataListeners.forEach((fn) => fn({ type: 'exercise_progress', data: progress }));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'exercise_progress', false)
  ));

  const presetsQ = sdk.query(sdk.collection(db, 'a4_presets'), sdk.where('ownerId', '==', user.uid));
  unsubscribers.push(sdk.onSnapshot(
    presetsQ,
    (snap) => {
      const presets = [];
      snap.forEach((d) => {
        const data = d.data();
        presets.push({
          id: d.id,
          title: data.title || '',
          sections: Array.isArray(data.sections) ? data.sections : [],
          includeBookmarks: Boolean(data.includeBookmarks)
        });
      });
      dataListeners.forEach((fn) => fn({ type: 'a4_presets', data: presets }));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'a4_presets', false)
  ));

  const statsRef = sdk.doc(db, 'user_stats', user.uid);
  unsubscribers.push(sdk.onSnapshot(
    statsRef,
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        dataListeners.forEach((fn) => fn({
          type: 'user_stats',
          data: {
            reviewsTotal: Number(data.reviewsTotal) || 0,
            streakDays: Number(data.streakDays) || 0,
            lastStudyDate: typeof data.lastStudyDate === 'string' ? data.lastStudyDate : '',
            dailyCount: Number(data.dailyCount) || 0,
            dailyGoal: Number(data.dailyGoal) || 15
          }
        }));
      }
    },
    (err) => handleFirestoreError(err, OperationType.GET, `user_stats/${user.uid}`, false)
  ));

  const entRef = sdk.doc(db, 'user_entitlements', user.uid);
  unsubscribers.push(sdk.onSnapshot(
    entRef,
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        dataListeners.forEach((fn) => fn({
          type: 'user_entitlements',
          data: {
            unlockedProducts: Array.isArray(data.unlockedProducts) ? data.unlockedProducts : ['H00'],
            demoUnlock: Boolean(data.demoUnlock)
          }
        }));
      }
    },
    (err) => handleFirestoreError(err, OperationType.GET, `user_entitlements/${user.uid}`, false)
  ));
}

export async function initCloud() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      const res = await fetch('/api/firebase-config', { cache: 'no-store' });
      if (!res.ok) return false;
      const cfg = await res.json();
      const required = ['apiKey', 'projectId', 'firestoreDatabaseId', 'authDomain', 'appId'];
      if (!cfg || typeof cfg !== 'object' || required.some((k) => isPlaceholderValue(cfg[k]))) {
        return false;
      }
      sdk = await import('./firebase-sdk-bundle.js');
      app = sdk.initializeApp(cfg);
      auth = sdk.getAuth(app);
      db = sdk.getFirestore(app, cfg.firestoreDatabaseId);
      cloudAvailable = true;

      sdk.onAuthStateChanged(auth, (user) => {
        currentUser = user || null;
        if (currentUser) attachUserSubscriptions(currentUser);
        else clearSubscriptions();
        authListeners.forEach((fn) => fn(currentUser));
      });
      return true;
    } catch {
      sdk = null;
      cloudAvailable = false;
      return false;
    }
  })();
  return initPromise;
}

export function getStandaloneAuthUrl() {
  const url = new URL(window.location.href);
  if (url.hostname === '127.0.0.1') url.hostname = 'localhost';
  return url.toString();
}

export async function signInWithGoogle() {
  await initCloud();
  if (!sdk || !auth) throw new Error('Cloud auth unavailable');

  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }

  try {
    const provider = new sdk.GoogleAuthProvider();
    const cred = await sdk.signInWithPopup(auth, provider);
    return cred.user;
  } catch (err) {
    const code = err?.code || '';
    const isPopupIssue = [
      'auth/popup-blocked',
      'auth/popup-closed-by-user',
      'auth/cancelled-popup-request',
      'auth/unauthorized-domain'
    ].includes(code) || window.self !== window.top;
    if (isPopupIssue) {
      const wrapped = new Error(code || 'popup-blocked');
      wrapped.needsStandalone = true;
      wrapped.standaloneUrl = getStandaloneAuthUrl();
      throw wrapped;
    }
    throw err;
  }
}

export async function signOutUser() {
  if (!sdk || !auth) return;
  clearSubscriptions();
  await sdk.signOut(auth);
}

export async function ensureSignedIn() {
  if (!cloudAvailable || !sdk || !auth) return null;
  if (auth.currentUser) return auth.currentUser;
  return await signInWithGoogle();
}

export async function getIdToken() {
  if (!auth?.currentUser) return null;
  return await auth.currentUser.getIdToken();
}

function sanitizeId(rawId, maxLen = 64) {
  return String(rawId || 'item').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, maxLen) || 'item';
}

function safeScriptId(val) {
  return VALID_SCRIPT_IDS.has(val) ? val : 'H00';
}

function clampInt(val, min, max) {
  const n = Math.trunc(Number(val));
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function clampNum(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function uuidSuffix() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function upsertStudyCard(itemId, scriptId, cardState) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return;
  const cleanItemId = sanitizeId(itemId, 64);
  const id = `${user.uid}_${cleanItemId}`;
  const ref = sdk.doc(db, 'study_cards', id);
  const path = `study_cards/${id}`;
  try {
    await sdk.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      const metrics = {
        repetitions: clampInt(cardState.repetitions, 0, 10000),
        intervalDays: clampNum(cardState.intervalDays, 0, 36500),
        easeFactor: clampNum(cardState.easeFactor, 1.3, 10),
        lapses: clampInt(cardState.lapses, 0, 10000),
        lastReviewedAt: clampInt(cardState.lastReviewedAt ?? Date.now(), 0, MAX_EPOCH_MS),
        nextDueAt: clampInt(cardState.nextDueAt ?? Date.now(), 0, MAX_EPOCH_MS),
        updatedAt: sdk.serverTimestamp()
      };
      if (!snap.exists()) {
        tx.set(ref, {
          ownerId: user.uid,
          itemId: cleanItemId,
          scriptId: safeScriptId(scriptId),
          ...metrics
        });
      } else {
        tx.update(ref, metrics);
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, true);
  }
}

export async function upsertStudyNote({ refId, scriptId, title, body, bookmarked }) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return;
  const cleanRefId = sanitizeId(refId, 64);
  const id = `${user.uid}_${cleanRefId}`;
  const ref = sdk.doc(db, 'study_notes', id);
  const path = `study_notes/${id}`;
  try {
    await sdk.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          ownerId: user.uid,
          refId: cleanRefId,
          scriptId: safeScriptId(scriptId),
          title: String(title ?? '').slice(0, 120),
          body: String(body ?? '').slice(0, 2000),
          bookmarked: Boolean(bookmarked),
          createdAt: sdk.serverTimestamp(),
          updatedAt: sdk.serverTimestamp()
        });
      } else {
        tx.update(ref, {
          title: (title != null ? String(title) : String(snap.data().title ?? '')).slice(0, 120),
          body: String(body ?? '').slice(0, 2000),
          bookmarked: Boolean(bookmarked),
          updatedAt: sdk.serverTimestamp()
        });
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, true);
  }
}

export async function upsertUserStats({ reviewsTotal, streakDays, lastStudyDate, dailyCount, dailyGoal }) {
  const user = auth?.currentUser;
  if (!user || !sdk || !db) return;
  const ref = sdk.doc(db, 'user_stats', user.uid);
  const path = `user_stats/${user.uid}`;
  const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(String(lastStudyDate || '')) ? String(lastStudyDate) : '';
  const payload = {
    reviewsTotal: clampInt(reviewsTotal, 0, 1000000),
    streakDays: clampInt(streakDays, 0, 36500),
    lastStudyDate: cleanDate,
    dailyCount: clampInt(dailyCount, 0, 10000),
    dailyGoal: clampInt(dailyGoal, 1, 500),
    updatedAt: sdk.serverTimestamp()
  };
  try {
    await sdk.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, { ownerId: user.uid, ...payload });
      } else {
        tx.update(ref, payload);
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function deleteStudyNote(refId) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return;
  const cleanRefId = sanitizeId(refId, 64);
  const id = `${user.uid}_${cleanRefId}`;
  const path = `study_notes/${id}`;
  try {
    await sdk.deleteDoc(sdk.doc(db, 'study_notes', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path, true);
  }
}

export async function upsertExerciseProgress(exerciseId, moduleId, isCorrect, attempts = 1) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return;
  const cleanExId = sanitizeId(exerciseId, 64);
  const cleanMod = VALID_MODULE_IDS.has(moduleId) ? moduleId : 'm1';
  const id = `${user.uid}_${cleanExId}`;
  const ref = sdk.doc(db, 'exercise_progress', id);
  const path = `exercise_progress/${id}`;
  try {
    await sdk.runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          ownerId: user.uid,
          exerciseId: cleanExId,
          moduleId: cleanMod,
          isCorrect: Boolean(isCorrect),
          attempts: clampInt(attempts, 1, 10000),
          updatedAt: sdk.serverTimestamp()
        });
      } else {
        const nextAttempts = Math.min(10000, Math.max(Number(snap.data()?.attempts) || 0, 0) + 1);
        tx.update(ref, {
          isCorrect: Boolean(isCorrect),
          attempts: nextAttempts,
          updatedAt: sdk.serverTimestamp()
        });
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, true);
  }
}

export async function createA4Preset({ title, sections, includeBookmarks }) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return null;
  const id = `${user.uid}_${uuidSuffix()}`;
  const path = `a4_presets/${id}`;
  const cleanSections = (Array.isArray(sections) ? sections : [])
    .slice(0, 12)
    .map((s) => String(s || '').trim().slice(0, 32))
    .filter((s) => s.length > 0);
  try {
    await sdk.setDoc(sdk.doc(db, 'a4_presets', id), {
      ownerId: user.uid,
      title: String(title || 'Scriptorium').trim().slice(0, 120) || 'Scriptorium',
      sections: cleanSections,
      includeBookmarks: Boolean(includeBookmarks),
      createdAt: sdk.serverTimestamp(),
      updatedAt: sdk.serverTimestamp()
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, true);
  }
}

export async function deleteA4Preset(presetId) {
  const user = await ensureSignedIn();
  if (!user || !sdk || !db) return;
  const path = `a4_presets/${presetId}`;
  try {
    await sdk.deleteDoc(sdk.doc(db, 'a4_presets', presetId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path, true);
  }
}

export async function fetchAccountCapabilities() {
  try {
    const headers = {};
    const token = await getIdToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch('/api/me', { headers, cache: 'no-store' });
    if (!res.ok) return { authenticated: false, canDemo: false };
    const data = await res.json();
    return {
      authenticated: Boolean(data?.authenticated),
      canDemo: Boolean(data?.canDemo)
    };
  } catch {
    return { authenticated: false, canDemo: false };
  }
}

export async function callVerifyLicense(body) {
  const user = await ensureSignedIn();
  if (!user) throw new Error('Inicia sesión para verificar tu licencia.');
  const token = await user.getIdToken();
  const res = await fetch('/api/verify-license', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(body)
  });
  let data = {};
  try { data = await res.json(); } catch { /* non-JSON error */ }
  if (!res.ok) throw new Error(data.error || 'No se pudo verificar');
  return data;
}

export async function callServerTutor(queryText, lang) {
  const headers = { 'Content-Type': 'application/json' };
  const token = await getIdToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch('/api/tutor/analyze', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query: queryText, lang })
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.reply || null;
}
