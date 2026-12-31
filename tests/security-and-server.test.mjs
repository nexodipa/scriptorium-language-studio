import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  createServerApp,
  isDemoAuthorized,
  isPlaceholderValue,
  loadFirebaseConfig,
  parseOwnerEmail,
  validateFirebaseConfig
} from '../server.js';
import { collectBundleLicenses } from '../scripts/build-firebase-client.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function withServer(options, fn) {
  const app = createServerApp({
    baseDir: ROOT_DIR,
    disableAdminInit: true,
    ...options
  });
  return new Promise((resolve, reject) => {
    const server = app.listen(0, '127.0.0.1', async () => {
      try {
        const addr = server.address();
        const baseUrl = `http://127.0.0.1:${addr.port}`;
        await fn(baseUrl);
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        server.close();
      }
    });
    server.on('error', reject);
  });
}

function createMockAdminDb() {
  const store = new Map();
  const makeRef = (col, id) => ({
    key: `${col}/${id}`,
    async get() {
      const data = store.get(`${col}/${id}`);
      return { exists: data !== undefined, data: () => data };
    }
  });
  return {
    store,
    collection(col) {
      return {
        doc(id) {
          return makeRef(col, id);
        }
      };
    },
    async runTransaction(callback) {
      const tx = {
        async get(ref) {
          return ref.get();
        },
        set(ref, data, opts) {
          const prev = opts?.merge ? (store.get(ref.key) || {}) : {};
          store.set(ref.key, { ...prev, ...data });
        },
        update(ref, data) {
          const prev = store.get(ref.key) || {};
          store.set(ref.key, { ...prev, ...data });
        }
      };
      return callback(tx);
    }
  };
}

test('parseOwnerEmail and isDemoAuthorized fail closed without explicit verified owner', () => {
  assert.equal(isPlaceholderValue(''), true);
  assert.equal(isPlaceholderValue('YOUR_FIREBASE_WEB_API_KEY'), true);
  assert.equal(isPlaceholderValue('owner@example.com'), true);
  assert.equal(isPlaceholderValue('PLACEHOLDER'), true);
  assert.equal(isPlaceholderValue('<owner>'), true);

  assert.equal(parseOwnerEmail(undefined), '');
  assert.equal(parseOwnerEmail(''), '');
  assert.equal(parseOwnerEmail('owner@example.com'), '');
  assert.equal(parseOwnerEmail('YOUR_OWNER_EMAIL'), '');
  assert.equal(parseOwnerEmail('not-an-email'), '');
  assert.equal(parseOwnerEmail('  Owner@Studio.Test '), 'owner@studio.test');

  const verifiedOwner = {
    uid: 'owner-1',
    email: 'owner@studio.test',
    email_verified: true,
    firebase: { sign_in_provider: 'google.com' }
  };
  const unverifiedOwner = {
    ...verifiedOwner,
    email_verified: false
  };
  const anonymousUser = {
    uid: 'anon-1',
    email: 'owner@studio.test',
    email_verified: true,
    firebase: { sign_in_provider: 'anonymous' }
  };
  const otherUser = {
    uid: 'user-2',
    email: 'other@studio.test',
    email_verified: true,
    firebase: { sign_in_provider: 'google.com' }
  };

  assert.equal(isDemoAuthorized(verifiedOwner, ''), false);
  assert.equal(isDemoAuthorized(verifiedOwner, 'owner@example.com'), false);
  assert.equal(isDemoAuthorized(unverifiedOwner, 'owner@studio.test'), false);
  assert.equal(isDemoAuthorized(anonymousUser, 'owner@studio.test'), false);
  assert.equal(isDemoAuthorized(otherUser, 'owner@studio.test'), false);
  assert.equal(isDemoAuthorized(verifiedOwner, 'owner@studio.test'), true);
});

test('validateFirebaseConfig and loadFirebaseConfig reject templates and allowlist valid fields', () => {
  const exampleRaw = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIR, 'firebase-applet-config.example.json'), 'utf8')
  );
  assert.equal(validateFirebaseConfig(exampleRaw), null);
  assert.equal(
    loadFirebaseConfig({
      baseDir: ROOT_DIR,
      env: { FIREBASE_CONFIG_PATH: './firebase-applet-config.example.json' }
    }),
    null
  );
  assert.equal(
    loadFirebaseConfig({
      baseDir: ROOT_DIR,
      env: { FIREBASE_WEB_CONFIG_JSON: '{invalid json' }
    }),
    null
  );

  const synthetic = {
    apiKey: 'synthetic-client-key-000000000',
    appId: '1:100000000000:web:synthetic0000',
    authDomain: 'synthetic-proj.firebaseapp.com',
    messagingSenderId: '100000000000',
    projectId: 'synthetic-proj',
    storageBucket: 'synthetic-proj.firebasestorage.app',
    firestoreDatabaseId: '(default)',
    extraSecretField: 'must-not-leak'
  };
  const validated = validateFirebaseConfig(synthetic);
  assert.ok(validated);
  assert.equal('extraSecretField' in validated, false);
  assert.deepEqual(Object.keys(validated).sort(), [
    'apiKey',
    'appId',
    'authDomain',
    'firestoreDatabaseId',
    'messagingSenderId',
    'projectId',
    'storageBucket'
  ]);

  assert.equal(validateFirebaseConfig({ ...synthetic, projectId: 'BAD_ID' }), null);
  assert.equal(validateFirebaseConfig({ ...synthetic, firestoreDatabaseId: '../bad' }), null);
  assert.deepEqual(
    loadFirebaseConfig({
      baseDir: ROOT_DIR,
      env: { FIREBASE_WEB_CONFIG_JSON: JSON.stringify(synthetic) }
    }),
    validated
  );
});

test('HTTP endpoints fail closed when unconfigured and disallow ALLOW_DEMO_UNLOCK bypass', async () => {
  await withServer(
    {
      env: {
        FIREBASE_CONFIG_PATH: './firebase-applet-config.example.json',
        ALLOW_DEMO_UNLOCK: 'true'
      }
    },
    async (baseUrl) => {
      const health = await fetch(`${baseUrl}/api/health`);
      assert.equal(health.status, 200);
      assert.deepEqual(await health.json(), { ok: true, cloudConfigured: false });

      const cfg = await fetch(`${baseUrl}/api/firebase-config`);
      assert.equal(cfg.status, 503);
      assert.equal(cfg.headers.get('cache-control'), 'no-store');

      const me = await fetch(`${baseUrl}/api/me`);
      assert.equal(me.status, 200);
      assert.deepEqual(await me.json(), { authenticated: false, canDemo: false });

      const verifyNoAuth = await fetch(`${baseUrl}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'demo', enabled: true })
      });
      assert.equal(verifyNoAuth.status, 401);

      const hookUnset = await fetch(`${baseUrl}/api/webhooks/gumroad`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sale_id: 's1', refunded: true })
      });
      assert.equal(hookUnset.status, 503);
    }
  );
});

test('demo unlock requires explicit DEMO_OWNER_EMAIL and rejects ALLOW_DEMO_UNLOCK and non-owners', async () => {
  const tokens = new Map([
    ['owner-tok', { uid: 'uid-owner', email: 'owner@studio.test', email_verified: true, firebase: { sign_in_provider: 'google.com' } }],
    ['other-tok', { uid: 'uid-other', email: 'other@studio.test', email_verified: true, firebase: { sign_in_provider: 'google.com' } }],
    ['anon-tok', { uid: 'uid-anon', email: 'owner@studio.test', email_verified: true, firebase: { sign_in_provider: 'anonymous' } }]
  ]);
  const mockAuth = {
    async verifyIdToken(tok) {
      const found = tokens.get(tok);
      if (!found) throw new Error('invalid');
      return found;
    }
  };

  // Without DEMO_OWNER_EMAIL (even with ALLOW_DEMO_UNLOCK=true), owner MUST be denied (fail closed)
  await withServer(
    {
      env: { ALLOW_DEMO_UNLOCK: 'true', GUMROAD_WEBHOOK_TOKEN: 'unit-test-secret' },
      adminAuth: mockAuth,
      adminDb: createMockAdminDb()
    },
    async (baseUrl) => {
      const me = await fetch(`${baseUrl}/api/me`, { headers: { Authorization: 'Bearer owner-tok' } });
      assert.deepEqual(await me.json(), { authenticated: true, canDemo: false });

      const demoDeny = await fetch(`${baseUrl}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner-tok' },
        body: JSON.stringify({ mode: 'demo', enabled: true })
      });
      assert.equal(demoDeny.status, 403);

      const hookBad = await fetch(`${baseUrl}/api/webhooks/gumroad`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-gumroad-token': 'wrong' },
        body: JSON.stringify({ sale_id: 's1', refunded: true })
      });
      assert.equal(hookBad.status, 401);
    }
  );

  // With explicit DEMO_OWNER_EMAIL, only verified owner succeeds; non-owner and anonymous fail closed
  const mockDb = createMockAdminDb();
  await withServer(
    {
      env: { DEMO_OWNER_EMAIL: 'owner@studio.test' },
      adminAuth: mockAuth,
      adminDb: mockDb
    },
    async (baseUrl) => {
      const ownerMe = await fetch(`${baseUrl}/api/me`, { headers: { Authorization: 'Bearer owner-tok' } });
      assert.deepEqual(await ownerMe.json(), { authenticated: true, canDemo: true });

      const otherMe = await fetch(`${baseUrl}/api/me`, { headers: { Authorization: 'Bearer other-tok' } });
      assert.deepEqual(await otherMe.json(), { authenticated: true, canDemo: false });

      const otherDemo = await fetch(`${baseUrl}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer other-tok' },
        body: JSON.stringify({ mode: 'demo', enabled: true })
      });
      assert.equal(otherDemo.status, 403);

      const anonDemo = await fetch(`${baseUrl}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer anon-tok' },
        body: JSON.stringify({ mode: 'demo', enabled: true })
      });
      assert.equal(anonDemo.status, 403);

      const ownerDemo = await fetch(`${baseUrl}/api/verify-license`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner-tok' },
        body: JSON.stringify({ mode: 'demo', enabled: true })
      });
      assert.equal(ownerDemo.status, 200);
      const body = await ownerDemo.json();
      assert.equal(body.ok, true);
      assert.equal(body.demoUnlock, true);
      assert.equal(mockDb.store.get('user_entitlements/uid-owner')?.demoUnlock, true);
    }
  );
});

test('offline philological tutor and strict static allowlist work without external services', async () => {
  await withServer({ env: {} }, async (baseUrl) => {
    const appRes = await fetch(`${baseUrl}/app/`);
    assert.equal(appRes.status, 200);

    const blockedPaths = [
      '/server.js',
      '/package.json',
      '/package-lock.json',
      '/.firebaserc',
      '/.firebaserc.example',
      '/firebase-applet-config.json',
      '/firebase-applet-config.example.json',
      '/.env',
      '/.env.example',
      '/firestore.rules',
      '/firebase-blueprint.json',
      '/.git/HEAD',
      '/scripts/check-licenses.mjs',
      '/tests/security-and-server.test.mjs',
      '/docs/PUBLIC_EXPORT_SETUP.md'
    ];
    for (const blocked of blockedPaths) {
      const res = await fetch(`${baseUrl}${blocked}`);
      assert.equal(res.status, 404, `Expected 404 for ${blocked}, got ${res.status}`);
    }

    const tutorCases = [
      { query: 'compulsī', lang: 'es', expect: 'compuls' },
      { query: 'espíritu áspero', lang: 'es', expect: '/h/' },
      { query: 'שלום', lang: 'es', expect: '376' },
      { query: '𓉔', lang: 'en', expect: 'H00' }
    ];
    for (const tc of tutorCases) {
      const res = await fetch(`${baseUrl}/api/tutor/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: tc.query, lang: tc.lang })
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.ok, true);
      assert.equal(data.mode, 'server-philology');
      assert.match(data.reply, new RegExp(tc.expect, 'i'));
    }
  });
});

test('firestore.rules enforces default deny, owner isolation, and server-only entitlements', () => {
  const rules = fs.readFileSync(path.join(ROOT_DIR, 'firestore.rules'), 'utf8');
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
  assert.match(rules, /request\.auth\.token\.firebase\.sign_in_provider != 'anonymous'/);
  assert.match(rules, /match \/user_entitlements\/\{userId\}\s*\{\s*allow get: if isOwner\(userId\);\s*allow list, create, update, delete: if false;\s*\}/);
  assert.match(rules, /match \/redeemed_keys\/\{keyHash\}\s*\{\s*allow read, write: if false;\s*\}/);
  for (const col of ['study_cards', 'study_notes', 'exercise_progress', 'a4_presets']) {
    assert.match(rules, new RegExp(`match \\/${col}\\/\\{[^}]+\\}[\\s\\S]*?isDocOwnerList\\(\\)`));
    assert.match(rules, new RegExp(`match \\/${col}\\/\\{[^}]+\\}[\\s\\S]*?ownerId == request\\.auth\\.uid`));
  }
  assert.match(rules, /match \/user_stats\/\{userId\}[\s\S]*?allow list: if false;/);
});

test('client modules remove static bundle import and client-side demo bypass', () => {
  const syncSrc = fs.readFileSync(path.join(ROOT_DIR, 'app/js/firebase-sync.js'), 'utf8');
  assert.equal(/^\s*import\s+[\s\S]*?firebase-sdk-bundle\.js/m.test(syncSrc), false);
  assert.match(syncSrc, /await import\('\.\/firebase-sdk-bundle\.js'\)/);

  const freemiumSrc = fs.readFileSync(path.join(ROOT_DIR, 'app/js/views/freemium.js'), 'utf8');
  assert.equal(freemiumSrc.includes('setDemoUnlock'), false);
  assert.equal(freemiumSrc.includes('!isCloudReady() || state.canDemo'), false);
  assert.match(freemiumSrc, /isCloudReady\(\) && state\.canDemo === true/);

  const stateSrc = fs.readFileSync(path.join(ROOT_DIR, 'app/js/state.js'), 'utf8');
  assert.equal(stateSrc.includes('setDemoUnlock'), false);

  const swSrc = fs.readFileSync(path.join(ROOT_DIR, 'app/sw.js'), 'utf8');
  assert.match(swSrc, /scriptorium-pwa-v5/);
});

test('collectBundleLicenses aggregates verbatim notices and fails closed when missing', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'scriptorium-lic-test-'));
  try {
    const nm = path.join(tmpRoot, 'node_modules');
    const writePkg = (name, version, license, licenseText, deps = {}) => {
      const dir = path.join(nm, ...(name.startsWith('@') ? name.split('/') : [name]));
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name, version, license, dependencies: deps }));
      if (licenseText !== null) {
        fs.writeFileSync(path.join(dir, 'LICENSE'), licenseText);
      }
    };

    const core = [
      ['firebase', '11.10.0', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/app', '0.13.2', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/auth', '1.10.8', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/firestore', '4.8.0', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/component', '0.6.18', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/logger', '0.4.4', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/util', '1.12.1', 'Apache-2.0', 'Apache License Version 2.0'],
      ['@firebase/webchannel-wrapper', '1.0.3', 'Apache-2.0', 'Apache License Version 2.0'],
      ['idb', '7.1.1', 'ISC', 'ISC License'],
      ['tslib', '2.9.1', '0BSD', 'Permission to use, copy, modify, and/or distribute this software']
    ];
    for (const [n, v, l, t] of core) writePkg(n, v, l, t);

    const ok = collectBundleLicenses(nm);
    assert.equal(ok.packages.length, core.length);
    assert.match(ok.licenseText, /Apache-2\.0/);
    assert.match(ok.licenseText, /ISC/);
    assert.match(ok.licenseText, /0BSD/);

    // Remove one LICENSE file and prove fail-closed
    fs.unlinkSync(path.join(nm, 'idb', 'LICENSE'));
    assert.throws(() => collectBundleLicenses(nm), /Missing LICENSE\/NOTICE file for idb@7\.1\.1/);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
