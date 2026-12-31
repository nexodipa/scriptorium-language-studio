# Scriptorium Public Export Setup

This guide explains how to run the sanitized public export of Scriptorium locally, configure optional cloud features safely, rebuild the optional Firebase client bundle with complete third-party license notices, and execute offline verification.

No real credentials, active Firebase project IDs, personal owner emails, paid PDFs, or minified third-party bundles without license notices are committed in this branch.

## 1. Local Offline Mode (Default, Zero Cost)

Without any `.env` file, `.firebaserc`, or `firebase-applet-config.json`, Scriptorium runs completely offline with zero external API calls and zero billing:

- All 7 script previews, Middle Egyptian (`H00`) full dataset, Latin M0–M3, Ancient Greek M0–1, calligraphy stroke studio, SM-2 trainer, configurable quiz, transliterator, and deterministic philological tutor work locally.
- `GET /api/health` returns `{ "ok": true, "cloudConfigured": false }`.
- `GET /api/firebase-config` returns `503` (fail-closed) when configuration is missing or still contains placeholders.
- The Google Sign-In button and demo controls remain hidden on the client (`isCloudReady()` is `false`).
- Client entitlements (`unlockedProducts`, `demoUnlock`, `canDemo`, `licenseKey`) are never persisted in `localStorage`.

Run locally:

```bash
npm start
```

## 2. Optional Firebase Configuration (Templates Only)

Copy the placeholder templates only if you choose to connect your own Firebase project:

- `.firebaserc.example` -> `.firebaserc` (gitignored)
- `firebase-applet-config.example.json` -> `firebase-applet-config.json` (gitignored)
- `.env.example` -> `.env` (gitignored)

`server.js` loads configuration in this order:
1. `FIREBASE_WEB_CONFIG_JSON` (inline JSON environment variable).
2. `FIREBASE_CONFIG_PATH` (explicit file path, relative to project root or absolute).
3. Default `./firebase-applet-config.json`.

Every required field (`apiKey`, `appId`, `authDomain`, `messagingSenderId`, `projectId`, `storageBucket`, `firestoreDatabaseId`) is validated. Empty or placeholder values (`YOUR_*`, `REPLACE_*`, `example.com`, etc.) are rejected and keep cloud features disabled.

## 3. Fail-Closed Authentication, Demo Role & Webhook

- **`DEMO_OWNER_EMAIL`**: Has **no** hardcoded fallback. If unset, empty, or a placeholder, `isDemoAuthorized()` always returns `false` and `POST /api/verify-license` with `mode: "demo"` returns `403`.
- **No global demo bypass**: There is no environment flag that grants demo unlock to arbitrary signed-in users. Demo unlock is exclusively available to the explicitly configured owner account with `email_verified === true` and a non-anonymous Firebase provider.
- **No client-side demo toggle**: The UI never exposes a local `setDemoUnlock` fallback. Demo controls render only when `isCloudReady() && state.canDemo === true`.
- **`GUMROAD_WEBHOOK_TOKEN`**: If unset, `POST /api/webhooks/gumroad` fails closed with `503`. Requests with a missing or mismatched token return `401`.
- **Static allowlist**: Only explicitly allowlisted public HTML/CSS/JS files and `/app`, `/assets`, `/downloads` are served. Files such as `server.js`, `package.json`, `.env*`, `.firebaserc*`, `firebase-applet-config*`, `firestore.rules`, `firebase-blueprint.json`, `scripts/`, `tests/`, and `docs/` return `404`.

## 4. Firestore Security Rules Guarantees (`firestore.rules`)

- Default deny on all unmatched paths (`match /{document=**} { allow read, write: if false; }`).
- Anonymous sessions are rejected across all collections.
- User-owned collections (`study_cards`, `study_notes`, `exercise_progress`, `a4_presets`, `user_stats`) enforce strict owner isolation (`ownerId == request.auth.uid` or `request.auth.uid == userId`), immutable ownership fields, strict schema/type/size validation, and server timestamps.
- `user_entitlements/{userId}` allows `get` only by the owning user; `list`, `create`, `update`, and `delete` are denied to all clients (server-only via Admin SDK).
- `redeemed_keys/{keyHash}` denies all client reads and writes (server-only via Admin SDK).

## 5. Reproducible Firebase Client Bundle with Full License Notices

The pre-minified `app/js/firebase-sdk-bundle.js` is intentionally **excluded** from git so no third-party code is redistributed without verbatim license texts. Dependencies are pinned to exact versions (`express` `5.3.0`, `firebase-admin` `13.10.0`, `firebase` `11.10.0`).

When you install pinned dependencies locally and need Google Sign-In / Firestore sync in the browser, run:

```bash
npm run build:client
```

`scripts/build-firebase-client.mjs` will:
1. Walk the full runtime dependency closure starting from `firebase`, `@firebase/app`, `@firebase/auth`, `@firebase/firestore`, `@firebase/component`, `@firebase/logger`, `@firebase/util`, `@firebase/webchannel-wrapper`, `idb`, and `tslib`.
2. Fail closed (non-zero exit) if any package lacks a verifiable license declaration or verbatim `LICENSE`/`NOTICE` file, or if `firebase` (`Apache-2.0`), `idb` (`ISC`), or `tslib` (`0BSD`) notices are missing.
3. Write all verbatim license/notice texts to `app/js/firebase-sdk-bundle.LICENSE.txt` (gitignored).
4. Compile `app/js/firebase-client.src.js` into `app/js/firebase-sdk-bundle.js` (gitignored) with a preserved legal header banner referencing `./firebase-sdk-bundle.LICENSE.txt`.

`app/js/firebase-sync.js` imports `./firebase-sdk-bundle.js` lazily only after `/api/firebase-config` returns a valid non-placeholder configuration, and `app/sw.js` (`scriptorium-pwa-v5`) treats the bundle as optional so offline installation always succeeds.

## 6. Offline Verification Commands

```bash
npm test
npm run check:licenses
```
