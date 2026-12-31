#!/usr/bin/env node
/* Reproducible Firebase Web SDK client bundler with fail-closed license verification. */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CORE_ENTRY_PACKAGES = [
  'firebase',
  '@firebase/app',
  '@firebase/auth',
  '@firebase/firestore',
  '@firebase/component',
  '@firebase/logger',
  '@firebase/util',
  '@firebase/webchannel-wrapper',
  'idb',
  'tslib'
];

const LICENSE_FILE_RE = /^(?:LICENSE|LICENCE|NOTICE|COPYING)(?:\.[A-Za-z0-9_-]+)?$/i;

function resolvePackageDir(pkgName, fromDir, rootNodeModules) {
  const parts = pkgName.startsWith('@') ? pkgName.split('/') : [pkgName];
  let cursor = fromDir;
  while (cursor) {
    const candidate = path.join(cursor, 'node_modules', ...parts);
    if (fs.existsSync(path.join(candidate, 'package.json'))) {
      return candidate;
    }
    const parent = path.dirname(cursor);
    if (parent === cursor) break;
    cursor = parent;
  }
  const topCandidate = path.join(rootNodeModules, ...parts);
  if (fs.existsSync(path.join(topCandidate, 'package.json'))) {
    return topCandidate;
  }
  return null;
}

function readPackageLicense(pkgDir, pkgJson) {
  let licenseId = '';
  if (typeof pkgJson.license === 'string' && pkgJson.license.trim()) {
    licenseId = pkgJson.license.trim();
  } else if (Array.isArray(pkgJson.licenses) && pkgJson.licenses.length > 0) {
    licenseId = pkgJson.licenses
      .map((entry) => (typeof entry === 'string' ? entry : entry?.type || ''))
      .filter(Boolean)
      .join(' OR ');
  }

  const entries = fs.readdirSync(pkgDir, { withFileTypes: true });
  const noticeFiles = entries
    .filter((entry) => entry.isFile() && LICENSE_FILE_RE.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  const texts = [];
  for (const fileName of noticeFiles) {
    const raw = fs.readFileSync(path.join(pkgDir, fileName), 'utf8').trim();
    if (raw) {
      texts.push({ fileName, text: raw });
    }
  }

  if (!licenseId) {
    throw new Error(`Missing SPDX/license declaration for ${pkgJson.name}@${pkgJson.version || 'unknown'}`);
  }
  if (texts.length === 0) {
    throw new Error(`Missing LICENSE/NOTICE file for ${pkgJson.name}@${pkgJson.version || 'unknown'} (${licenseId})`);
  }

  return { licenseId, texts };
}

export function collectBundleLicenses(nodeModulesDir, entryPackages = CORE_ENTRY_PACKAGES) {
  if (!fs.existsSync(nodeModulesDir)) {
    throw new Error(`node_modules directory not found at ${nodeModulesDir}. Install pinned dependencies before building.`);
  }
  const firebaseDir = path.join(nodeModulesDir, 'firebase');
  if (!fs.existsSync(path.join(firebaseDir, 'package.json'))) {
    throw new Error('Pinned firebase package is not installed in node_modules/firebase.');
  }

  const rootDir = path.dirname(nodeModulesDir);
  const visited = new Set();
  const queue = [];

  for (const pkgName of entryPackages) {
    const pkgDir = resolvePackageDir(pkgName, rootDir, nodeModulesDir);
    if (!pkgDir) {
      throw new Error(`Required bundle package not found in node_modules: ${pkgName}`);
    }
    queue.push(pkgDir);
  }

  const collected = [];
  while (queue.length > 0) {
    const pkgDir = queue.shift();
    const realDir = fs.realpathSync(pkgDir);
    if (visited.has(realDir)) continue;
    visited.add(realDir);

    const pkgJson = JSON.parse(fs.readFileSync(path.join(realDir, 'package.json'), 'utf8'));
    const { licenseId, texts } = readPackageLicense(realDir, pkgJson);
    collected.push({
      name: pkgJson.name,
      version: pkgJson.version || 'unknown',
      license: licenseId,
      texts
    });

    const deps = Object.keys(pkgJson.dependencies || {});
    for (const depName of deps) {
      if (depName.endsWith('-types')) continue;
      const depDir = resolvePackageDir(depName, realDir, nodeModulesDir);
      if (!depDir) {
        throw new Error(`Missing transitive dependency ${depName} required by ${pkgJson.name}`);
      }
      queue.push(depDir);
    }
  }

  collected.sort((a, b) => a.name.localeCompare(b.name));

  // Verify required core license notices exist explicitly
  const requiredChecks = [
    { name: 'firebase', expectLicense: 'Apache-2.0' },
    { name: 'idb', expectLicense: 'ISC' },
    { name: 'tslib', expectLicense: '0BSD' }
  ];
  for (const check of requiredChecks) {
    const found = collected.find((item) => item.name === check.name);
    if (!found) {
      throw new Error(`Required package ${check.name} missing from license closure.`);
    }
    if (!found.license.includes(check.expectLicense)) {
      throw new Error(`Unexpected license for ${check.name}: expected ${check.expectLicense}, got ${found.license}`);
    }
  }

  const header = [
    'Scriptorium Language Studio — Third-Party Licenses for firebase-sdk-bundle.js',
    'Generated reproducibly from pinned dependencies by scripts/build-firebase-client.mjs.',
    `Total packages covered: ${collected.length}`,
    '='.repeat(78),
    ''
  ].join('\n');

  const body = collected.map((pkg) => {
    const sections = pkg.texts.map((t) => `--- ${t.fileName} ---\n${t.text}`).join('\n\n');
    return [
      `Package: ${pkg.name}@${pkg.version}`,
      `License: ${pkg.license}`,
      sections,
      '='.repeat(78),
      ''
    ].join('\n');
  }).join('\n');

  return { packages: collected, licenseText: header + body };
}

function buildClientBundle() {
  const nodeModulesDir = path.join(ROOT_DIR, 'node_modules');
  const srcEntry = path.join(ROOT_DIR, 'app', 'js', 'firebase-client.src.js');
  const outBundle = path.join(ROOT_DIR, 'app', 'js', 'firebase-sdk-bundle.js');
  const outLicense = path.join(ROOT_DIR, 'app', 'js', 'firebase-sdk-bundle.LICENSE.txt');

  const { packages, licenseText } = collectBundleLicenses(nodeModulesDir);
  fs.writeFileSync(outLicense, licenseText, 'utf8');

  execFileSync(
    'bun',
    [
      'build',
      srcEntry,
      `--outfile=${outBundle}`,
      '--format=esm',
      '--target=browser',
      '--minify'
    ],
    { cwd: ROOT_DIR, stdio: 'inherit' }
  );

  const summaryBanner = [
    '/*!',
    ' * Scriptorium Firebase Web SDK Bundle (generated locally, not committed to git).',
    ` * Covers ${packages.length} packages including firebase/@firebase/* (Apache-2.0), idb (ISC), tslib (0BSD), and transitive deps.`,
    ' * Full copyright, LICENSE, and NOTICE texts: ./firebase-sdk-bundle.LICENSE.txt',
    ' */',
    ''
  ].join('\n');

  const rawBundle = fs.readFileSync(outBundle, 'utf8');
  fs.writeFileSync(outBundle, summaryBanner + rawBundle, 'utf8');
  console.log(`Built firebase-sdk-bundle.js with ${packages.length} verified license notices.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  try {
    buildClientBundle();
  } catch (err) {
    console.error(`Build failed closed: ${err.message}`);
    process.exit(1);
  }
}
