/* Scriptorium Language Studio — Cloud Run Express Backend */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

import { ALL_SCRIPT_ITEMS } from './app/js/data/scripts.js';
import { M1_READING, M2_READING, M3_READING } from './app/js/data/latin-course.js';
import { GRC_READING } from './app/js/data/greek-course.js';
import { HEBREW_GEMATRIA } from './app/js/data/paradigms.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRODUCT_PERMALINKS = {
  coleccion: { permalink: 'scriptorium-coleccion', unlocks: ['H00', 'H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'coleccion'] },
  H01: { permalink: 'scriptorium-h01', unlocks: ['H00', 'H01'] },
  H02: { permalink: 'scriptorium-h02', unlocks: ['H00', 'H02'] },
  H03: { permalink: 'scriptorium-h03', unlocks: ['H00', 'H03'] },
  H04: { permalink: 'scriptorium-h04', unlocks: ['H00', 'H04'] },
  H05: { permalink: 'scriptorium-h05', unlocks: ['H00', 'H05'] },
  H06: { permalink: 'scriptorium-h06', unlocks: ['H00', 'H06'] }
};
const INDIVIDUAL_CODES = ['H01', 'H02', 'H03', 'H04', 'H05', 'H06'];
const REQUIRED_FIREBASE_KEYS = [
  'apiKey',
  'appId',
  'authDomain',
  'messagingSenderId',
  'projectId',
  'storageBucket',
  'firestoreDatabaseId'
];
const PROJECT_ID_RE = /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/;
const DATABASE_ID_RE = /^(?:\(default\)|[a-z][a-z0-9-]{2,62})$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLACEHOLDER_PREFIX_RE = /^(?:YOUR_|REPLACE_|CHANGE_ME|EXAMPLE|PLACEHOLDER|<.*>|TODO)/i;
const PLACEHOLDER_DOMAIN_RE = /(?:^|[@.])(?:example\.com|example\.org|example\.net)$/i;

export function isPlaceholderValue(val) {
  if (typeof val !== 'string') return true;
  const trimmed = val.trim();
  if (!trimmed) return true;
  if (PLACEHOLDER_PREFIX_RE.test(trimmed)) return true;
  if (PLACEHOLDER_DOMAIN_RE.test(trimmed)) return true;
  if (trimmed.includes('YOUR_FIREBASE_') || trimmed.includes('YOUR_GCP_')) return true;
  return false;
}

export function parseOwnerEmail(raw) {
  if (typeof raw !== 'string') return '';
  const email = raw.trim().toLowerCase();
  if (!email || isPlaceholderValue(email)) return '';
  if (!EMAIL_RE.test(email)) return '';
  return email;
}

export function validateFirebaseConfig(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out = {};
  for (const key of REQUIRED_FIREBASE_KEYS) {
    const val = raw[key];
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    if (isPlaceholderValue(trimmed)) return null;
    out[key] = trimmed;
  }
  if (!PROJECT_ID_RE.test(out.projectId)) return null;
  if (!DATABASE_ID_RE.test(out.firestoreDatabaseId)) return null;
  return out;
}

export function loadFirebaseConfig({ env = process.env, baseDir = __dirname } = {}) {
  if (typeof env.FIREBASE_WEB_CONFIG_JSON === 'string' && env.FIREBASE_WEB_CONFIG_JSON.trim()) {
    try {
      const parsed = JSON.parse(env.FIREBASE_WEB_CONFIG_JSON);
      return validateFirebaseConfig(parsed);
    } catch {
      return null;
    }
  }
  const rawPath = typeof env.FIREBASE_CONFIG_PATH === 'string' && env.FIREBASE_CONFIG_PATH.trim()
    ? env.FIREBASE_CONFIG_PATH.trim()
    : 'firebase-applet-config.json';
  const configPath = path.isAbsolute(rawPath) ? rawPath : path.resolve(baseDir, rawPath);
  if (!fs.existsSync(configPath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    return validateFirebaseConfig(parsed);
  } catch {
    return null;
  }
}

function createRateLimiter({ windowMs, max }) {
  const hits = new Map();
  const MAX_ENTRIES = 5000;
  return (req, res, next) => {
    const now = Date.now();
    if (hits.size >= MAX_ENTRIES) {
      for (const [k, v] of hits) {
        if (now > v.resetAt) hits.delete(k);
      }
      if (hits.size >= MAX_ENTRIES) {
        const oldestKey = hits.keys().next().value;
        if (oldestKey !== undefined) hits.delete(oldestKey);
      }
    }
    const key = String(req.rateKey || req.ip || 'unknown');
    let entry = hits.get(key);
    if (!entry || now > entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
    }
    entry.count += 1;
    hits.delete(key);
    hits.set(key, entry);
    if (entry.count > max) {
      res.setHeader('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      res.status(429).json({ error: 'Demasiadas solicitudes. Intenta de nuevo en un minuto.' });
      return;
    }
    next();
  };
}

export function safeTokenEquals(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string' || !provided || !expected) return false;
  const a = crypto.createHash('sha256').update(provided, 'utf8').digest();
  const b = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

export function isDemoAuthorized(decoded, ownerEmail) {
  const normalizedOwner = parseOwnerEmail(ownerEmail);
  if (!normalizedOwner) return false;
  if (!decoded || typeof decoded !== 'object') return false;
  if (decoded.firebase?.sign_in_provider === 'anonymous') return false;
  if (decoded.email_verified !== true) return false;
  const candidate = String(decoded.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(candidate)) return false;
  return safeTokenEquals(candidate, normalizedOwner);
}

function isTruthyFlag(val) {
  return val === true || val === 'true' || val === '1' || val === 1;
}

async function verifyWithGumroad(code, key) {
  const spec = PRODUCT_PERMALINKS[code];
  if (!spec) return null;
  let gumRes;
  try {
    gumRes = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({
        product_permalink: spec.permalink,
        license_key: key,
        increment_uses_count: 'false'
      })
    });
  } catch {
    return { networkError: true };
  }
  if (gumRes.status === 429 || gumRes.status >= 500) {
    return { networkError: true };
  }
  if (!gumRes.ok) {
    return null;
  }
  let data;
  try {
    data = await gumRes.json();
  } catch {
    return null;
  }
  const purchaseId = typeof data?.purchase?.id === 'string' ? data.purchase.id.trim() : '';
  const validPurchase = Boolean(
    data?.success === true
    && purchaseId.length > 0
    && !data?.purchase?.test
    && !data?.purchase?.refunded
    && !data?.purchase?.chargebacked
    && !data?.purchase?.disputed
  );
  if (!validPurchase) return null;
  return { code, purchaseId, unlocks: spec.unlocks };
}

export function createServerApp({
  env = process.env,
  baseDir = __dirname,
  adminAuth: injectedAdminAuth,
  adminDb: injectedAdminDb,
  disableAdminInit = false
} = {}) {
  const firebaseConfig = loadFirebaseConfig({ env, baseDir });
  const ownerEmail = parseOwnerEmail(env.DEMO_OWNER_EMAIL);
  const hasInjectedAdmin = injectedAdminAuth !== undefined || injectedAdminDb !== undefined;
  let adminAuth = injectedAdminAuth ?? null;
  let adminDb = injectedAdminDb ?? null;

  if (firebaseConfig && !disableAdminInit && !hasInjectedAdmin) {
    try {
      const adminApp = initializeApp({
        credential: applicationDefault(),
        projectId: firebaseConfig.projectId
      });
      adminAuth = getAuth(adminApp);
      if (firebaseConfig.firestoreDatabaseId) {
        adminDb = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
      }
    } catch (err) {
      console.warn('Firebase Admin init warning:', err.message);
    }
  }

  const licenseLimiter = createRateLimiter({ windowMs: 60_000, max: 15 });
  const meLimiter = createRateLimiter({ windowMs: 60_000, max: 30 });
  const tutorLimiter = createRateLimiter({ windowMs: 60_000, max: 60 });
  const webhookLimiter = createRateLimiter({ windowMs: 60_000, max: 60 });

  const app = express();
  app.disable('x-powered-by');
  if (env.K_SERVICE) {
    app.set('trust proxy', 1);
  }
  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '32kb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Helper: verify Firebase ID token from Authorization header
  async function verifyBearerToken(req, required = true, checkRevoked = false) {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      if (required) {
        const err = new Error('Missing Authorization bearer token');
        err.status = 401;
        throw err;
      }
      return null;
    }
    if (!adminAuth) {
      const err = new Error('Authentication service unavailable');
      err.status = 503;
      throw err;
    }
    try {
      return await adminAuth.verifyIdToken(match[1], checkRevoked);
    } catch {
      if (required) {
        const err = new Error('Invalid or expired session token');
        err.status = 401;
        throw err;
      }
      return null;
    }
  }

// API: Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, cloudConfigured: Boolean(firebaseConfig) });
});

// API: Public Firebase Web SDK Config (allowlisted, validated, never returns secrets)
app.get('/api/firebase-config', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!firebaseConfig) {
    res.status(503).json({ error: 'Cloud configuration not configured' });
    return;
  }
  const { apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId, firestoreDatabaseId } = firebaseConfig;
  res.json({ apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId, firestoreDatabaseId });
});

// API: Minimal capability probe (never leaks owner email)
app.get('/api/me', meLimiter, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  let decoded = null;
  try {
    decoded = await verifyBearerToken(req, false, true);
  } catch {
    decoded = null;
  }
  const authenticated = Boolean(decoded && decoded.firebase?.sign_in_provider !== 'anonymous');
  res.json({
    authenticated,
    canDemo: authenticated && isDemoAuthorized(decoded, ownerEmail)
  });
});

// API: Server-authoritative license verification (collection + individual H01-H06) & owner-only fail-closed demo unlock
app.post('/api/verify-license', licenseLimiter, async (req, res) => {
  let decoded;
  try {
    decoded = await verifyBearerToken(req, true, true);
  } catch (err) {
    res.status(err.status || 401).json({ error: err.message });
    return;
  }
  if (!adminDb) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }
  if (decoded.firebase?.sign_in_provider === 'anonymous') {
    res.status(403).json({ error: 'Debes iniciar sesión con una cuenta de Google.' });
    return;
  }

  const uid = decoded.uid;
  const entRef = adminDb.collection('user_entitlements').doc(uid);
  const { mode, enabled, licenseKey, productCode = 'auto' } = req.body || {};

  try {
    if (mode === 'demo') {
      if (!isDemoAuthorized(decoded, ownerEmail)) {
        res.status(403).json({ error: 'El modo de demostración está reservado al evaluador autorizado.' });
        return;
      }
      const demoFlag = enabled === true;
      const unlocked = await adminDb.runTransaction(async (tx) => {
        const snap = await tx.get(entRef);
        const existing = snap.exists ? snap.data() : {};
        const nextUnlocked = Array.isArray(existing.unlockedProducts)
          ? Array.from(new Set(['H00', ...existing.unlockedProducts]))
          : ['H00'];
        tx.set(entRef, {
          uid,
          unlockedProducts: nextUnlocked,
          demoUnlock: demoFlag,
          source: existing.source || 'demo',
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
        return nextUnlocked;
      });
      res.json({ ok: true, uid, unlockedProducts: unlocked, demoUnlock: demoFlag });
      return;
    }

    if (productCode !== 'auto' && !Object.prototype.hasOwnProperty.call(PRODUCT_PERMALINKS, productCode)) {
      res.status(400).json({ error: 'Producto no válido.' });
      return;
    }
    if (typeof licenseKey !== 'string') {
      res.status(400).json({ error: 'Clave de licencia no válida.' });
      return;
    }
    const key = licenseKey.trim().toUpperCase();
    if (!key || key.length < 8 || key.length > 160) {
      res.status(400).json({ error: 'Clave de licencia no válida.' });
      return;
    }

    let matched = null;
    if (productCode !== 'auto') {
      const check = await verifyWithGumroad(productCode, key);
      if (check?.networkError) {
        res.status(502).json({ error: 'No se pudo contactar a Gumroad. Intenta en unos segundos.' });
        return;
      }
      matched = check;
    } else {
      const bundleCheck = await verifyWithGumroad('coleccion', key);
      if (bundleCheck?.networkError) {
        res.status(502).json({ error: 'No se pudo contactar a Gumroad. Intenta en unos segundos.' });
        return;
      }
      if (bundleCheck) {
        matched = bundleCheck;
      } else {
        const results = await Promise.all(INDIVIDUAL_CODES.map((code) => verifyWithGumroad(code, key)));
        matched = results.find((r) => r && !r.networkError) || null;
        if (!matched && results.some((r) => r?.networkError)) {
          res.status(502).json({ error: 'No se pudo contactar a Gumroad. Intenta en unos segundos.' });
          return;
        }
      }
    }

    if (!matched) {
      res.status(400).json({ error: 'No se pudo verificar una compra válida en Gumroad para ese producto.' });
      return;
    }

    const keyHash = crypto.createHash('sha256').update(`purchase:${matched.purchaseId}`).digest('hex');
    const redeemedRef = adminDb.collection('redeemed_keys').doc(keyHash);

    const txResult = await adminDb.runTransaction(async (tx) => {
      const [redeemedSnap, entSnap] = await Promise.all([tx.get(redeemedRef), tx.get(entRef)]);
      if (redeemedSnap.exists) {
        const rData = redeemedSnap.data() || {};
        if (rData.revoked === true) {
          return { revoked: true };
        }
        if (rData.uid !== uid) {
          return { conflict: true };
        }
      }
      const existingUnlocked = Array.isArray(entSnap.data()?.unlockedProducts)
        ? entSnap.data().unlockedProducts
        : [];
      const merged = Array.from(new Set(['H00', ...existingUnlocked, ...matched.unlocks]));

      if (!redeemedSnap.exists) {
        tx.set(redeemedRef, {
          uid,
          productCode: matched.code,
          purchaseId: matched.purchaseId,
          source: 'gumroad',
          revoked: false,
          redeemedAt: FieldValue.serverTimestamp()
        });
      }
      tx.set(entRef, {
        uid,
        unlockedProducts: merged,
        demoUnlock: false,
        licenseKeyHash: keyHash.slice(0, 32),
        source: 'gumroad',
        updatedAt: FieldValue.serverTimestamp()
      }, { merge: true });
      return { conflict: false, revoked: false, unlockedProducts: merged };
    });

    if (txResult.revoked) {
      res.status(400).json({ error: 'Esta compra fue reembolsada o revocada.' });
      return;
    }
    if (txResult.conflict) {
      res.status(409).json({ error: 'Esta clave de licencia ya fue activada en otra cuenta.' });
      return;
    }

    res.json({
      ok: true,
      uid,
      productCode: matched.code,
      unlockedProducts: txResult.unlockedProducts,
      demoUnlock: false,
      source: 'gumroad'
    });
  } catch (err) {
    console.error('verify-license error:', err.message);
    res.status(502).json({ error: 'Error al verificar la licencia en el servidor.' });
  }
});

// API: Fail-closed Gumroad ping/webhook for automatic refund/chargeback revocation
app.post('/api/webhooks/gumroad', webhookLimiter, async (req, res) => {
  const configuredToken = env.GUMROAD_WEBHOOK_TOKEN || '';
  if (!configuredToken) {
    res.status(503).json({ error: 'Webhook not configured' });
    return;
  }
  const provided = req.headers['x-gumroad-token'] || req.query?.token || '';
  if (!safeTokenEquals(provided, configuredToken)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  if (!adminDb) {
    res.status(503).json({ error: 'Database unavailable' });
    return;
  }

  const body = req.body || {};
  const rawSaleId = typeof body.sale_id === 'string'
    ? body.sale_id
    : (typeof body.purchase_id === 'string' ? body.purchase_id : '');
  const saleId = rawSaleId.trim();
  const shouldRevoke = isTruthyFlag(body.refunded) || isTruthyFlag(body.disputed) || isTruthyFlag(body.chargebacked);

  if (!shouldRevoke || !saleId) {
    res.json({ ok: true, action: 'ignored' });
    return;
  }

  const keyHash = crypto.createHash('sha256').update(`purchase:${saleId}`).digest('hex');
  const redeemedRef = adminDb.collection('redeemed_keys').doc(keyHash);

  try {
    const result = await adminDb.runTransaction(async (tx) => {
      const snap = await tx.get(redeemedRef);
      if (!snap.exists) return 'not_found';
      const data = snap.data() || {};
      if (data.revoked === true) return 'already_revoked';
      const uid = data.uid;
      if (!uid) return 'missing_uid';

      const entRef = adminDb.collection('user_entitlements').doc(uid);
      const userKeysQuery = adminDb.collection('redeemed_keys').where('uid', '==', uid);
      const [entSnap, userKeysSnap] = await Promise.all([tx.get(entRef), tx.get(userKeysQuery)]);

      const rebuilt = new Set(['H00']);
      for (const d of userKeysSnap.docs) {
        if (d.id === keyHash) continue;
        const kd = d.data() || {};
        if (kd.revoked === true) continue;
        const spec = PRODUCT_PERMALINKS[kd.productCode];
        if (spec) spec.unlocks.forEach((c) => rebuilt.add(c));
      }

      tx.update(redeemedRef, {
        revoked: true,
        revokedAt: FieldValue.serverTimestamp()
      });
      if (entSnap.exists) {
        tx.set(entRef, {
          uid,
          unlockedProducts: Array.from(rebuilt),
          demoUnlock: entSnap.data()?.demoUnlock === true,
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
      return 'revoked';
    });

    res.json({ ok: true, action: result });
  } catch (err) {
    console.error('gumroad webhook error:', err.message);
    res.status(500).json({ error: 'Webhook processing error' });
  }
});

// API: Enhanced server-side philological tutor analyzer (Latin M0-M3 + Greek M0-M1 + 7 scripts)
app.post('/api/tutor/analyze', tutorLimiter, async (req, res) => {
  const rawQuery = String(req.body?.query || '').trim().slice(0, 800);
  const lang = req.body?.lang === 'en' ? 'en' : 'es';
  const isEn = lang === 'en';

  if (!rawQuery) {
    res.status(400).json({ error: isEn ? 'Query is required.' : 'Escribe una consulta.' });
    return;
  }

  const q = rawQuery.toLowerCase();
  const reply = analyzePhilologyQuery(rawQuery, q, isEn);
  res.json({ ok: true, reply, mode: 'server-philology' });
});

  registerStaticMounts(app, baseDir);
  return app;
}

function stripDiacritics(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function analyzePhilologyQuery(raw, q, isEn) {
  // Hebrew/Aramaic word gematria detection
  const hebMatches = raw.match(/[\u0590-\u05FF]+/g);
  if (hebMatches && hebMatches.length) {
    const word = hebMatches[0];
    const breakdown = [];
    let sum = 0;
    for (const ch of word) {
      if (HEBREW_GEMATRIA[ch]) {
        sum += HEBREW_GEMATRIA[ch];
        breakdown.push(`${ch}=${HEBREW_GEMATRIA[ch]}`);
      }
    }
    if (sum > 0) {
      return isEn
        ? `**Aramaic–Hebrew square script analysis:** ${word}\n- **Reading direction:** Right-to-left (RTL).\n- **Conventional numeric value (gematria):** ${sum} (${breakdown.join(' + ')}).\n- **Method note:** Final *sofit* letters (ך ם ן ף ץ) share the base letter's conventional value here.\n**Source:** Rosenthal, *A Grammar of Biblical Aramaic*.`
        : `**Análisis de escritura cuadrada arameo–hebrea:** ${word}\n- **Dirección de lectura:** derecha a izquierda (RTL).\n- **Valor numérico convencional (gematría):** ${sum} (${breakdown.join(' + ')}).\n- **Nota de método:** Las formas finales *sofit* (ך ם ן ף ץ) conservan el valor numérico de su letra base.\n**Fuente:** Rosenthal, *A Grammar of Biblical Aramaic*.`;
    }
  }

  // Exact glyph lookup across all 7 scripts
  const glyphHit = ALL_SCRIPT_ITEMS.find((it) => raw.includes(it.glyph) || (q.length <= 20 && it.code.toLowerCase() === q));
  if (glyphHit) {
    const lbl = isEn ? glyphHit.label.en : glyphHit.label.es;
    const nt = isEn ? glyphHit.note.en : glyphHit.note.es;
    return isEn
      ? `**Script entry (${glyphHit.scriptId} · ${glyphHit.code}):** ${glyphHit.glyph}\n- **Transliteration:** ${glyphHit.translit}\n- **IPA / value:** ${glyphHit.ipa}\n- **Label:** ${lbl}\n- **Philological note:** ${glyphHit.disputed ? '[Debated/reconstructed] ' : ''}${nt}\n**Source:** ${glyphHit.sources.join(' · ')}`
      : `**Entrada (${glyphHit.scriptId} · ${glyphHit.code}):** ${glyphHit.glyph}\n- **Transliteración:** ${glyphHit.translit}\n- **Valor / AFI:** ${glyphHit.ipa}\n- **Etiqueta:** ${lbl}\n- **Nota filológica:** ${glyphHit.disputed ? '[Discutido/reconstruido] ' : ''}${nt}\n**Fuente:** ${glyphHit.sources.join(' · ')}`;
  }

  // Greek breathing / accent conceptual questions
  if (q.includes('espíritu') || q.includes('espiritu') || q.includes('breathing') || q.includes('iota suscrita') || q.includes('iota subscript')) {
    return isEn
      ? `**Ancient Greek diacritics (Attic):**\n- **Smooth breathing (ἀ):** no initial /h/ (e.g., *ἐν* = en).\n- **Rough breathing (ἁ):** initial /h/ (e.g., *ὁ* = ho, *ἡ* = hē).\n- **Pitch accents (ά ὰ ᾶ):** reconstructed musical pitch, distinct from Modern Greek stress.\n- **Iota subscript (ᾳ ῃ ῳ):** vestige of a long diphthong in dative singular.\n**Source:** Smyth §§9–14, 151; Allen, *Vox Graeca*.`
      : `**Diacríticos del griego antiguo (ático):**\n- **Espíritu suave (ἀ):** sin /h/ inicial (ej. *ἐν* = en).\n- **Espíritu áspero (ἁ):** /h/ inicial (ej. *ὁ* = ho, *ἡ* = hē).\n- **Acentos tonales (ά ὰ ᾶ):** altura musical reconstruida, distinta del acento de intensidad moderno.\n- **Iota suscrita (ᾳ ῃ ῳ):** resto de antiguo diptongo largo en dativo singular.\n**Fuente:** Smyth §§9–14, 151; Allen, *Vox Graeca*.`;
  }

  // Latin M1-M3 & Ancient Greek M0-1 reading token lookup (diacritic-insensitive)
  const normQ = stripDiacritics(raw);
  const allTokens = [
    ...M1_READING.flatMap((l) => l.tokens.map((tok) => ({ mod: 'Latín M1', modEn: 'Latin M1', src: 'Allen & Greenough', line: l.line, tok }))),
    ...M2_READING.flatMap((l) => l.tokens.map((tok) => ({ mod: 'Latín M2', modEn: 'Latin M2', src: 'Allen & Greenough', line: l.line, tok }))),
    ...M3_READING.flatMap((l) => l.tokens.map((tok) => ({ mod: 'Latín M3 (Fedro I.1)', modEn: 'Latin M3 (Phaedrus I.1)', src: 'Phaedrus I.1; Allen & Greenough', line: l.line, tok }))),
    ...GRC_READING.flatMap((l) => l.tokens.map((tok) => ({ mod: 'Griego M0–1', modEn: 'Greek M0–1', src: 'Smyth, Greek Grammar', line: l.line, tok })))
  ];
  const tokHit = allTokens.find(({ tok }) => {
    const s = stripDiacritics(tok.surface);
    const m = stripDiacritics(tok.macrons);
    return (s.length >= 3 && normQ.includes(s)) || (m.length >= 3 && normQ.includes(m));
  });
  if (tokHit) {
    const { mod, modEn, src, line, tok } = tokHit;
    const translitLine = tok.translit
      ? (isEn ? `\n- **Transliteration:** ${tok.translit}` : `\n- **Transliteración:** ${tok.translit}`)
      : '';
    return isEn
      ? `**Token in ${modEn} (line ${line}):** *${tok.macrons}*${translitLine}\n- **Lemma:** ${tok.lemma} (${tok.declension})\n- **Form:** ${tok.caseName}, ${tok.number}, ${tok.gender}\n- **Syntactic role:** ${tok.fn.en}\n- **Note:** ${tok.note.en}\n- **Contextual gloss:** "${tok.gloss.en}"\n**Source:** ${src}.`
      : `**Palabra de ${mod} (línea ${line}):** *${tok.macrons}*${translitLine}\n- **Lema:** ${tok.lemma} (${tok.declension})\n- **Análisis:** ${tok.caseName}, ${tok.number}, ${tok.gender}\n- **Función sintáctica:** ${tok.fn.es}\n- **Pista:** ${tok.note.es}\n- **Glosa contextual:** «${tok.gloss.es}»\n**Fuente:** ${src}.`;
  }

  // Greek script morphological clues
  if (/[\u0370-\u03FF\u1F00-\u1FFF]/.test(raw)) {
    const gWords = raw.replace(/[¿?¡!.,:;«»"·]/g, '').split(/\s+/).filter(Boolean);
    const gRules = [
      ['ουσιν', isEn ? '-ουσι(ν): 3rd pl. present indicative active (with movable nu).' : '-ουσι(ν): 3.ª pl. presente de indicativo activo (con ν móvil).'],
      ['ουσι', isEn ? '-ουσι(ν): 3rd pl. present indicative active.' : '-ουσι(ν): 3.ª pl. presente de indicativo activo.'],
      ['ει', isEn ? '-ει: 3rd sg. present indicative active (e.g., ἀκούει, φωτίζει).' : '-ει: 3.ª sg. presente de indicativo activo (ej. ἀκούει, φωτίζει).'],
      ['ος', isEn ? '-ος: 2nd decl. nominative singular (m./f.).' : '-ος: nominativo singular de 2.ª declinación (m./f.).'],
      ['ον', isEn ? '-ον: 2nd decl. accusative singular (or nom./acc. neuter).' : '-ον: acusativo singular de 2.ª declinación (o nom./ac. neutro).'],
      ['ης', isEn ? '-ης: 1st decl. masc. nom. sg. (like μαθητής) or fem. gen. sg.' : '-ης: 1.ª decl. nom. sg. masc. (ej. μαθητής) o gen. sg. fem.'],
      ['ην', isEn ? '-ην: 1st decl. accusative singular.' : '-ην: acusativo singular de 1.ª declinación.']
    ];
    for (const gw of gWords) {
      const ng = stripDiacritics(gw);
      if (ng.length < 3) continue;
      for (const [suf, exp] of gRules) {
        if (ng.endsWith(suf)) {
          return isEn
            ? `**Greek Attic morphological clue for *${gw}*:**\nEnding **${exp}**\n\n*Cross-check:* Inspect the preceding article (ὁ, ἡ, τῇ, τὸν, τὰς) before translating.\n**Source:** H. W. Smyth, *Greek Grammar* §§216, 231, 383.`
            : `**Pista morfológica griega (ático) para *${gw}*:**\nDesinencia **${exp}**\n\n*Verificación:* Revisa el artículo que la acompaña (ὁ, ἡ, τῇ, τὸν, τὰς) antes de traducir.\n**Fuente:** H. W. Smyth, *Greek Grammar* §§216, 231, 383.`;
        }
      }
    }
  }

  // Latin M1–M3 imperfect, perfect, participle & infinitive suffixes
  const words = normQ.replace(/[¿?¡!.,:;«»"]/g, '').split(/\s+/).filter(Boolean);
  const rules = [
    ['posse', isEn ? 'posse: irregular present infinitive of possum ("to be able"). Often governs another infinitive.' : 'posse: infinitivo presente irregular de possum («poder»). Suele regir otro infinitivo.'],
    ['erunt', isEn ? '-ērunt: 3rd pl. perfect indicative active ("they …ed").' : '-ērunt: 3.ª pl. perfecto de indicativo activo (acción completada en pasado).'],
    ['erant', isEn ? '-erant: 3rd pl. imperfect of sum or pluperfect active (-erant, e.g., vēnerant = "had come").' : '-erant: 3.ª pl. imperfecto de sum o pluscuamperfecto activo (ej. vēnerant = «habían venido»).'],
    ['avit', isEn ? '-āvit: 1st conj. 3rd sg. perfect active (e.g., clāmāvit, laudāvit).' : '-āvit: 3.ª sg. perfecto activo de 1.ª conj. (ej. clāmāvit, laudāvit).'],
    ['abat', isEn ? '-ābat: 1st conj. 3rd sg. imperfect active (continuous/habitual past).' : '-ābat: 3.ª sg. imperfecto activo de 1.ª conj. (pasado continuo o habitual).'],
    ['abam', isEn ? '-ābam: 1st conj. 1st sg. imperfect active.' : '-ābam: 1.ª sg. imperfecto activo de 1.ª conj.'],
    ['ebat', isEn ? '-ēbat: 2nd/3rd conj. 3rd sg. imperfect active.' : '-ēbat: 3.ª sg. imperfecto activo de 2.ª/3.ª conj.'],
    ['ntem', isEn ? '-ntem: present active participle, accusative singular.' : '-ntem: participio de presente activo en acusativo singular.'],
    ['ntis', isEn ? '-ntis: present active participle, genitive singular (3rd decl.).' : '-ntis: participio de presente activo en genitivo singular (3.ª decl.).'],
    ['arum', isEn ? '-ārum: 1st decl. genitive plural.' : '-ārum: genitivo plural de 1.ª declinación.'],
    ['orum', isEn ? '-ōrum: 2nd decl. genitive plural.' : '-ōrum: genitivo plural de 2.ª declinación.'],
    ['are', isEn ? '-āre: 1st conjugation present active infinitive (or AcI clause verb).' : '-āre: infinitivo presente activo de 1.ª conjugación (frecuente en AcI).'],
    ['ere', isEn ? '-ēre/-ere: 2nd/3rd conjugation present active infinitive.' : '-ēre/-ere: infinitivo presente activo de 2.ª o 3.ª conjugación.'],
    ['ire', isEn ? '-īre: 4th conjugation present active infinitive.' : '-īre: infinitivo presente activo de 4.ª conjugación.'],
    ['tus', isEn ? '-tus: perfect passive participle (nom. sg. m., e.g. compulsus).' : '-tus: participio perfecto pasivo (nom. sg. m.).'],
    ['tum', isEn ? '-tum: perfect passive participle (acc. sg. m. or nom./acc. n.).' : '-tum: participio perfecto pasivo (ac. sg. m. o nom./ac. n.).'],
    ['am', isEn ? '-am: 1st decl. accusative singular (direct object).' : '-am: acusativo singular de 1.ª declinación (objeto directo).'],
    ['um', isEn ? '-um: 2nd decl. accusative sg. (m.) or nom./acc. sg. (n.).' : '-um: acusativo sg. m. (o nom./ac. n.) de 2.ª declinación.'],
    ['us', isEn ? '-us: 2nd decl. nominative singular (subject).' : '-us: nominativo singular de 2.ª declinación.']
  ];
  for (const w of words) {
    if (w.length < 4) continue;
    for (const [suf, exp] of rules) {
      if (w.endsWith(suf)) {
        return isEn
          ? `**Morphological clue for *${w}*:**\nEnding **${exp}**\n\n*Cross-check:* Compare stem + suffix before assigning a final translation.\n**Source:** Allen & Greenough §§43–45, 169–171, 451–497.`
          : `**Pista morfológica para *${w}*:**\nDesinencia **${exp}**\n\n*Verificación:* Separa raíz y terminación antes de traducir.\n**Fuente:** Allen & Greenough §§43–45, 169–171, 451–497.`;
      }
    }
  }

  return null;
}

const PUBLIC_ROOT_FILES = new Set([
  'shop-config.js',
  'index.html',
  'shop.html',
  'shop.css',
  'shop.js',
  'privacidad.html',
  'terminos.html',
  'caligrafia.html',
  'calligraphy.html',
  'calligraphy.css',
  'lenguas-clasicas.html',
  'lenguas-clasicas-modulo-0.html',
  'lenguas-clasicas-modulo-1.html',
  'styles.css',
  'traduccion.html',
  'cursos.html',
  'herramientas.html',
  'herramientas.js',
  'script.js',
  'language-menu.js',
  'en.html',
  'credenciales.html'
]);

function registerStaticMounts(app, baseDir) {
  // Static allowlisted mounts (never expose server.js, package.json, .firebaserc*, firebase-applet-config*, .env*, firestore.rules, scripts/, tests/, docs/, or .git)
  app.get('/', (_req, res) => {
    res.redirect(302, '/app/');
  });

  app.use('/app', express.static(path.join(baseDir, 'app'), { index: 'index.html' }));
  app.use('/assets', express.static(path.join(baseDir, 'assets'), { maxAge: '7d' }));
  app.use('/downloads', express.static(path.join(baseDir, 'downloads')));

  app.get('/:filename', (req, res, next) => {
    const name = req.params.filename;
    if (!PUBLIC_ROOT_FILES.has(name)) {
      next();
      return;
    }
    const full = path.join(baseDir, name);
    if (fs.existsSync(full)) {
      res.sendFile(full);
      return;
    }
    next();
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const app = createServerApp();
  const port = Number(process.env.PORT) || 8080;
  const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
  app.listen(port, host, () => {
    console.log(`Scriptorium listening on ${host}:${port}`);
  });
}
