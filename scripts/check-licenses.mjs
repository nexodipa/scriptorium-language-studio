#!/usr/bin/env node
/* Offline dependency license, pinned-version, and untracked generated-artifact verifier. */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const ALLOWED_LICENSES = new Set([
  'MIT',
  'Apache-2.0',
  'ISC',
  'BSD-2-Clause',
  'BSD-3-Clause',
  '0BSD',
  'CC0-1.0',
  'BlueOak-1.0.0',
  'Python-2.0'
]);

const DISALLOWED_RE = /\b(?:GPL|AGPL|LGPL|SSPL|BUSL|PROPRIETARY|UNLICENSED)\b/i;
const EXACT_VERSION_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const FORBIDDEN_TRACKED = [
  '.env',
  '.firebaserc',
  'firebase-applet-config.json',
  'app/js/firebase-sdk-bundle.js',
  'app/js/firebase-sdk-bundle.LICENSE.txt'
];

function assertPinnedDeps(pkgJson) {
  for (const field of ['dependencies', 'devDependencies']) {
    const deps = pkgJson[field] || {};
    for (const [name, version] of Object.entries(deps)) {
      if (!EXACT_VERSION_RE.test(version)) {
        throw new Error(`Dependency ${name} in ${field} is not exactly pinned: "${version}"`);
      }
    }
  }
}

function assertLockfileLicenses(lockJson) {
  const packages = lockJson.packages || {};
  const counts = {};
  let checked = 0;

  for (const [pkgPath, meta] of Object.entries(packages)) {
    if (pkgPath === '') continue;
    checked += 1;

    if (meta.license) {
      const lic = String(meta.license).trim();
      if (DISALLOWED_RE.test(lic) || !ALLOWED_LICENSES.has(lic)) {
        throw new Error(`Disallowed or unapproved license "${lic}" in ${pkgPath}`);
      }
      counts[lic] = (counts[lic] || 0) + 1;
      continue;
    }

    // Explicit verified legacy npm field exception: limiter@1.1.5 declares MIT via legacy licenses array
    if (pkgPath === 'node_modules/limiter' && meta.version === '1.1.5') {
      const localPkgPath = path.join(ROOT_DIR, 'node_modules', 'limiter', 'package.json');
      if (fs.existsSync(localPkgPath)) {
        const localMeta = JSON.parse(fs.readFileSync(localPkgPath, 'utf8'));
        const legacyMit = Array.isArray(localMeta.licenses) && localMeta.licenses.some((l) => l?.type === 'MIT');
        if (!legacyMit) {
          throw new Error('Legacy exception verification failed for node_modules/limiter@1.1.5');
        }
      }
      counts['MIT (legacy field: limiter@1.1.5)'] = (counts['MIT (legacy field: limiter@1.1.5)'] || 0) + 1;
      continue;
    }

    throw new Error(`Missing license field in package-lock.json for ${pkgPath}`);
  }

  return { checked, counts };
}

function assertBundleNotices() {
  const bundlePath = path.join(ROOT_DIR, 'app', 'js', 'firebase-sdk-bundle.js');
  const licensePath = path.join(ROOT_DIR, 'app', 'js', 'firebase-sdk-bundle.LICENSE.txt');
  if (!fs.existsSync(bundlePath)) return 'bundle-not-present (OK)';

  if (!fs.existsSync(licensePath)) {
    throw new Error('app/js/firebase-sdk-bundle.js exists without companion app/js/firebase-sdk-bundle.LICENSE.txt');
  }
  const text = fs.readFileSync(licensePath, 'utf8');
  for (const token of ['Apache-2.0', 'Apache License', 'ISC', '0BSD']) {
    if (!text.includes(token)) {
      throw new Error(`firebase-sdk-bundle.LICENSE.txt missing required notice token: ${token}`);
    }
  }
  return 'bundle-notices-verified';
}

function assertNoForbiddenTrackedFiles() {
  if (!fs.existsSync(path.join(ROOT_DIR, '.git'))) return;
  const tracked = execFileSync('git', ['ls-files'], { cwd: ROOT_DIR, encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean);
  for (const forbidden of FORBIDDEN_TRACKED) {
    if (tracked.includes(forbidden)) {
      throw new Error(`Forbidden file is tracked in git: ${forbidden}`);
    }
  }
}

try {
  const pkgJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
  const lockJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package-lock.json'), 'utf8'));

  assertPinnedDeps(pkgJson);
  const { checked, counts } = assertLockfileLicenses(lockJson);
  const bundleStatus = assertBundleNotices();
  assertNoForbiddenTrackedFiles();

  console.log(`License check OK: ${checked} lockfile packages verified, pinned deps OK, ${bundleStatus}`);
  console.log('License distribution:', JSON.stringify(counts));
} catch (err) {
  console.error(`License check failed: ${err.message}`);
  process.exit(1);
}
