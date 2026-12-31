/* Scriptorium PWA — Pillar 2B: Bounded Philological Tutor (Offline Engine + Optional Gemini BYOK) */
import { ALL_SCRIPT_ITEMS } from '../data/scripts.js';
import { M1_READING, M2_READING, M3_READING } from '../data/latin-course.js';
import { GRC_READING } from '../data/greek-course.js';
import { getState } from '../state.js';
import { callServerTutor } from '../firebase-sync.js';
import { t, pick, escapeHtml } from '../i18n.js';

const messages = [];
let pendingPrompt = '';

const QUICK_PROMPTS = {
  es: [
    '¿Por qué Marcum y no Marcus en la línea 7?',
    'Analiza: compulsī (Latín M3)',
    '¿Qué significa φιλόσοφος y su espíritu?',
    '¿Cómo se pronuncia Cicero en latín clásico?',
    'Diferencia entre 𓉔 y 𓎛 en egipcio',
    '¿Son históricos los nombres de las runas?'
  ],
  en: [
    'Why Marcum and not Marcus in line 7?',
    'Analyze: compulsī (Latin M3)',
    'What does φιλόσοφος mean and how does breathing work?',
    'How is Cicero pronounced in Classical Latin?',
    'Difference between 𓉔 and 𓎛 in Egyptian',
    'Are Elder Futhark rune names historical?'
  ]
};

function stripDiacritics(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function queueTutorPrompt(text) {
  pendingPrompt = text;
}

function buildOfflineReply(query, lang) {
  const q = query.toLowerCase().trim();
  const isEn = lang === 'en';

  // 1. Specific Module 1 reading / Marcum question
  if (q.includes('marcum')) {
    return isEn
      ? `**Observation (Original):** *Puella Marcum videt et rosam amat.* (Module 1, line 7)\n\n**Morphological clue before translation:** Look at the ending change from *Marcus* (**-us**, nominative singular = subject) to *Marcum* (**-um**, accusative singular = direct object).\n\n**Question to check:** Who performs *videt* ("sees")? *Puella* (nom. sg.) is the subject; therefore *Marcum* receives the action.\n\n**Source:** Allen & Greenough §387; Scriptorium Latin Module 1.`
      : `**Original:** *Puella Marcum videt et rosam amat.* (Módulo 1, línea 7)\n\n**Pista morfológica (antes de traducir):** Observa el cambio de terminación desde *Marcus* (**-us**, nominativo sg. = sujeto) hacia *Marcum* (**-um**, acusativo sg. = objeto directo).\n\n**Comprobación:** ¿Quién realiza *videt* («ve»)? *Puella* está en nominativo singular, así que *Marcum* es quien recibe la acción.\n\n**Fuente:** Allen & Greenough §387; Scriptorium Latín Módulo 1.`;
  }

  // 2. Classic sentence Dominus servum bonum vocat
  if (q.includes('dominus') && q.includes('servum')) {
    return isEn
      ? `**Original:** *Dominus servum bonum vocat.*\n**Step-by-step morphology:**\n- *Dominus* — Nom. sg. m. (2nd decl., *-us*) → subject.\n- *servum* — Acc. sg. m. (2nd decl., *-um*) → direct object.\n- *bonum* — Acc. sg. m. agreeing with *servum* (not with *dominus*).\n- *vocat* — 3rd sg. pres. ind. act. (*vocō, vocāre*, *-t*).\n\n**Translation (kept separate):** "The master calls the good servant."\n**Source:** Allen & Greenough §45; Module 1.`
      : `**Original:** *Dominus servum bonum vocat.*\n**Análisis paso a paso:**\n- *Dominus* — Nom. sg. m. (2.ª decl., *-us*) → sujeto.\n- *servum* — Ac. sg. m. (2.ª decl., *-um*) → objeto directo.\n- *bonum* — Ac. sg. m., concuerda con *servum* (no con *dominus*).\n- *vocat* — 3.ª sg. pres. ind. act. (*vocō, vocāre*, *-t*).\n\n**Traducción (separada):** «El señor llama al buen siervo.»\n**Fuente:** Allen & Greenough §45; Módulo 1.`;
  }

  // 3. Classical pronunciation
  if (q.includes('cicero') || q.includes('pronunc') || q.includes('gens') || q.includes('vīta') || q.includes('vita')) {
    return isEn
      ? `**Original / Restored Classical (1st c. BCE):**\n- **C** is always /k/: *Cicero* → /ˈki.ke.roː/ ("Kikero").\n- **G** is always hard /ɡ/: *gens* → /ɡeːns/.\n- **V** is glide /w/: *vīta* → /ˈwiː.ta/.\n\n**Note on limits:** Restored classical pronunciation is a scholarly reconstruction with small debated margins, distinct from medieval/ecclesiastical usage.\n**Source:** W. S. Allen, *Vox Latina* (2nd ed., 1978).`
      : `**Pronunciación clásica restituida (s. I a. C.):**\n- **C** siempre /k/: *Cicero* → /ˈki.ke.roː/ («Kikero»).\n- **G** siempre fuerte /ɡ/: *gens* → «guens».\n- **V** semivocal /w/: *vīta* → «wīta».\n\n**Nota de método:** Es una reconstrucción filológica con márgenes debatidos, distinta de la pronunciación eclesiástica posterior.\n**Fuente:** W. S. Allen, *Vox Latina* (2.ª ed., 1978).`;
  }

  // 4. Egyptian h vs h-dot
  if (q.includes('𓉔') || q.includes('𓎛') || q.includes('egipci') || q.includes('egypt')) {
    return isEn
      ? `**Sign contrast (Middle Egyptian):**\n- **𓉔** (Gardiner **O4**, *h*) — Reed shelter. Soft glottal fricative /h/.\n- **𓎛** (Gardiner **V28**, *ḥ*) — Twisted flax wick. Voiceless pharyngeal fricative /ħ/ (like Arabic ح).\n\n**Debated/conventional note:** Classroom Egyptology often levels both to "h", but they were distinct consonants in Egyptian (e.g., *hȝj* vs *ḥȝ*).\n**Source:** Gardiner (1957), §27; Allen (2014).`
      : `**Contraste de signos (egipcio medio):**\n- **𓉔** (Gardiner **O4**, *h*) — Refugio de cañas. Aspiración glotal suave /h/.\n- **𓎛** (Gardiner **V28**, *ḥ*) — Mecha de lino retorcida. Fricativa faringea sorda /ħ/ (como ح árabe).\n\n**Nota de convención:** En lectura escolar suelen nivelarse a «h», pero eran fonemas distintos.\n**Fuente:** Gardiner (1957), §27; Allen (2014).`;
  }

  // 5. Runes reconstructed names
  if (q.includes('runa') || q.includes('rune') || q.includes('futhark')) {
    return isEn
      ? `**Methodological warning (Elder Futhark):**\nNo surviving Elder Futhark inscription (2nd–8th c. CE) explicitly lists rune names. Forms like *\*fehu*, *\*ansuz*, or *\*ōþalą* are **reconstructed** (asterisk \`*\`) from much later medieval rune poems (Old English, Norwegian, Icelandic).\n\nSome meanings remain uncertain or disputed — e.g., **ᚲ** (*\*kaunan*, "torch" vs "sore") and **ᛈ** (*\*perþō*, meaning unknown).\n**Source:** K. Düwel, *Runenkunde* (2008); M. P. Barnes, *Runes* (2012).`
      : `**Aviso filológico (Futhark antiguo):**\nNinguna inscripción en futhark antiguo (ss. II–VIII d. C.) conserva una lista de los nombres de las runas. Formas como *\*fehu*, *\*ansuz* u *\*ōþalą* son **reconstrucciones** (con asterisco \`*\`) basadas en poemas rúnicos medievales muy posteriores.\n\nAlgunos significados son inciertos o disputados: **ᚲ** («antorcha» vs «úlcera») y **ᛈ** (*\*perþō*, significado desconocido).\n**Fuente:** K. Düwel, *Runenkunde* (2008); M. P. Barnes, *Runes* (2012).`;
  }

  // 6. Check if query contains any glyph from the 7-script dataset
  const glyphMatch = ALL_SCRIPT_ITEMS.find((it) =>
    query.includes(it.glyph) ||
    (q.length <= 24 && it.code.toLowerCase() === q)
  );
  if (glyphMatch) {
    return isEn
      ? `**Entry found (${glyphMatch.scriptId} · ${glyphMatch.code}):** ${glyphMatch.glyph}\n- **Transliteration:** ${glyphMatch.translit}\n- **IPA / value:** ${glyphMatch.ipa}\n- **Label:** ${pick(glyphMatch.label, 'en')}\n- **Philological note:** ${glyphMatch.disputed ? '[Debated/reconstructed] ' : ''}${pick(glyphMatch.note, 'en')}\n**Source:** ${glyphMatch.sources.join(' · ')}`
      : `**Entrada encontrada (${glyphMatch.scriptId} · ${glyphMatch.code}):** ${glyphMatch.glyph}\n- **Transliteración:** ${glyphMatch.translit}\n- **Valor / AFI:** ${glyphMatch.ipa}\n- **Etiqueta:** ${pick(glyphMatch.label, 'es')}\n- **Nota filológica:** ${glyphMatch.disputed ? '[Discutido/reconstruido] ' : ''}${pick(glyphMatch.note, 'es')}\n**Fuente:** ${glyphMatch.sources.join(' · ')}`;
  }

  // 7. Check any Latin (M1-M3) or Greek (M0-1) reading token (diacritic-insensitive)
  const normQ = stripDiacritics(query);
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
    const tr = tok.translit ? `\n- **${isEn ? 'Transliteration' : 'Transliteración'}:** ${tok.translit}` : '';
    return isEn
      ? `**Token in ${modEn} (line ${line}):** *${tok.macrons}*${tr}\n- **Lemma:** ${tok.lemma} (${tok.declension})\n- **Analysis:** ${tok.caseName}, ${tok.number}, ${tok.gender}\n- **Syntactic role:** ${pick(tok.fn, 'en')}\n- **Hint:** ${pick(tok.note, 'en')}\n- **Contextual gloss:** "${pick(tok.gloss, 'en')}"\n**Source:** ${src}.`
      : `**Palabra de ${mod} (línea ${line}):** *${tok.macrons}*${tr}\n- **Lema:** ${tok.lemma} (${tok.declension})\n- **Análisis:** ${tok.caseName}, ${tok.number}, ${tok.gender}\n- **Función sintáctica:** ${pick(tok.fn, 'es')}\n- **Pista:** ${pick(tok.note, 'es')}\n- **Glosa contextual:** «${pick(tok.gloss, 'es')}»\n**Fuente:** ${src}.`;
  }

  // 8. Generic morphological suffix hint for Latin M1-M3 endings
  const suffixRules = [
    ['posse', isEn ? 'posse: irregular present infinitive of possum ("to be able").' : 'posse: infinitivo presente irregular de possum («poder»).'],
    ['erant', isEn ? '-erant: 3rd pl. imperfect of sum or pluperfect active.' : '-erant: 3.ª pl. imperfecto de sum o pluscuamperfecto activo.'],
    ['abat', isEn ? '-ābat: 1st conj. 3rd sg. imperfect active.' : '-ābat: 3.ª sg. imperfecto activo de 1.ª conj.'],
    ['avit', isEn ? '-āvit: 1st conj. 3rd sg. perfect active.' : '-āvit: 3.ª sg. perfecto activo de 1.ª conj.'],
    ['ntem', isEn ? '-ntem: present active participle, acc. sg.' : '-ntem: participio de presente activo (ac. sg.).'],
    ['arum', isEn ? '-ārum: 1st decl. genitive plural ("of the…").' : '-ārum: genitivo plural de 1.ª declinación («de las…»).'],
    ['orum', isEn ? '-ōrum: 2nd decl. genitive plural ("of the…").' : '-ōrum: genitivo plural de 2.ª declinación («de los…»).'],
    ['am', isEn ? '-am: 1st decl. accusative singular (direct object).' : '-am: acusativo singular de 1.ª declinación (objeto directo).'],
    ['um', isEn ? '-um: 2nd decl. accusative sg. (m.) or nom./acc. sg. (n.).' : '-um: acusativo sg. m. (o nom./ac. sg. n.) de 2.ª declinación.'],
    ['us', isEn ? '-us: typically 2nd decl. nominative singular (subject).' : '-us: habitualmente nominativo singular de 2.ª declinación (sujeto).'],
    ['ae', isEn ? '-ae: ambiguous in 1st decl.! Gen. sg., Dat. sg., or Nom./Voc. pl.' : '-ae: ¡ambigua en 1.ª decl.! Gen. sg., Dat. sg. o Nom./Voc. pl.'],
    ['nt', isEn ? '-nt: verb 3rd person plural active.' : '-nt: desinencia verbal de 3.ª persona plural activa.']
  ];
  const wordTokens = normQ.replace(/[¿?¡!.,:;«»"]/g, '').split(/\s+/).filter(Boolean);
  for (const w of wordTokens) {
    if (w.length < 4) continue;
    for (const [suf, exp] of suffixRules) {
      if (w.endsWith(suf)) {
        return isEn
          ? `**Offline morphological hint** for *${w}*:\nThe ending **${exp}**\n\n*Scope note:* I am running in integrated mode (no Gemini key set). For open-ended translation or rare texts, add a personal Gemini key in Settings.\n**Source:** Allen & Greenough §§43–45, 169–171, 451–497.`
          : `**Pista morfológica integrada** para *${w}*:\nLa terminación indica **${exp}**\n\n*Límite del modo integrado:* Para consultas abiertas sobre textos largos puedes añadir tu clave Gemini opcional en Ajustes.\n**Fuente:** Allen & Greenough §§43–45, 169–171, 451–497.`;
      }
    }
  }

  return isEn
    ? `I am running in **Integrated Philological Mode**, which covers Latin Modules 0–3, Ancient Greek M0–1, Hebrew gematria, and every sign in the 7-script Atlas.\n\nTry asking:\n- "Analyze: compulsī (Latin M3)"\n- "What does φιλόσοφος mean?"\n- Or paste any glyph (e.g. 𓉔, 𓎛, ᚦ, א).\n\nTo enable open dialogue, add an optional Gemini key in Settings.`
    : `Estoy en **Modo Filológico Integrado**, que cubre Latín Módulos 0–3, Griego antiguo M0–1, gematría hebrea y todos los signos del Atlas de 7 escrituras.\n\nPrueba a preguntar:\n- «Analiza: compulsī (Latín M3)»\n- «¿Qué significa φιλόσοφος?»\n- O pega cualquier glifo (ej. 𓉔, 𓎛, ᚦ, א).\n\nPara diálogo abierto, añade una clave Gemini opcional en Ajustes.`;
}

async function callGemini(prompt, state) {
  const apiKey = state.aiSettings?.apiKey;
  const model = state.aiSettings?.model || 'gemini-2.5-flash';
  const langName = state.lang === 'en' ? 'English' : 'Spanish';

  const systemInstruction = `You are the Scriptorium Language Studio philological tutor.
Follow these strict methodological boundaries:
1. Reply concisely in ${langName}.
2. Always separate Original text, Transliteration (if non-Latin), and Translation.
3. Give morphological hints / step-by-step parsing BEFORE handing over a full translation.
4. Always flag reconstructed or debated readings (e.g., Proto-Germanic rune names with *, Egyptian conventional vowels, restored Latin/Greek pronunciation).
5. Cite standard reference grammars (Allen & Greenough, Vox Latina, Smyth, Vox Graeca, Gardiner, Allen Middle Egyptian, Whitney, Düwel, Barnes, Rosenthal).
6. Never claim official certification, sworn translation, or certainty where scholars disagree.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      })
    }
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response');
  return text;
}

export function renderTutorPane(mount, ctx) {
  if (!mount) return;
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);
  const hasKey = Boolean(state.aiSettings?.apiKey);

  if (!messages.length) {
    messages.push({
      role: 'assistant',
      mode: 'offline',
      text: lang === 'en'
        ? 'Welcome to the Scriptorium Philological Tutor. Ask about Latin Modules 0–3, Ancient Greek M0–1, Hebrew gematria, or any sign across the 7 scripts. I separate original, transliteration, and translation—and always cite limits.'
        : 'Bienvenido al Tutor Filológico de Scriptorium. Pregunta por Latín Módulos 0–3, Griego antiguo M0–1, gematría hebrea o cualquier signo de las 7 escrituras. Separo original, transliteración y traducción, y declaro límites.'
    });
  }

  mount.innerHTML = `
    <div class="stack">
      <div class="panel--note">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;margin-bottom:0.35rem;">
          <strong>${escapeHtml(copy.tutor.boundsTitle)}</strong>
          <span class="badge ${hasKey ? 'badge--free' : 'badge--crimson'}">${escapeHtml(hasKey ? copy.tutor.modeLive : copy.tutor.modeOffline)}</span>
        </div>
        <p class="small">${escapeHtml(copy.tutor.boundsBody)}</p>
      </div>

      <div class="stack-sm">
        <span class="kicker">${escapeHtml(copy.tutor.quickLabel)}</span>
        <div class="pill-row" style="margin-bottom:0;">
          ${QUICK_PROMPTS[lang === 'en' ? 'en' : 'es'].map((p) => `
            <button type="button" class="pill" data-quick-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>
          `).join('')}
        </div>
      </div>

      <div class="tutor-log" id="tutor-log" aria-live="polite">
        ${messages.map((m) => `
          <div class="tutor-msg tutor-msg--${m.role}">
            <span class="tutor-msg__role">${m.role === 'user' ? (lang === 'en' ? 'You' : 'Tú') : (m.mode === 'live' ? 'Gemini Tutor · Scriptorium' : 'Tutor Offline · Scriptorium')}</span>
            <div class="tutor-msg__body">${formatSimpleText(m.text)}</div>
          </div>
        `).join('')}
      </div>

      <form id="tutor-form" class="controls-bar" style="margin-bottom:0;align-items:stretch;">
        <label for="tutor-input" class="sr-only">${escapeHtml(copy.tutor.placeholder)}</label>
        <input id="tutor-input" class="input" style="flex:1;" type="text" placeholder="${escapeHtml(copy.tutor.placeholder)}" value="${escapeHtml(pendingPrompt)}" autocomplete="off" required>
        <button type="submit" class="btn btn--solid" id="tutor-send">${escapeHtml(copy.tutor.send)}</button>
        <button type="button" class="btn btn--subtle btn--sm" id="tutor-key-btn">${escapeHtml(copy.tutor.configKey)}</button>
      </form>
      <p class="small muted">${escapeHtml(copy.tutor.disclaimerReply)}</p>
    </div>
  `;

  const logEl = mount.querySelector('#tutor-log');
  if (logEl) logEl.scrollTop = logEl.scrollHeight;

  const submitPrompt = async (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    pendingPrompt = '';
    messages.push({ role: 'user', text });
    const sendBtn = mount.querySelector('#tutor-send');
    if (sendBtn) sendBtn.disabled = true;
    renderTutorPane(mount, ctx);

    const curState = getState();
    let reply = '';
    let mode = 'offline';
    if (curState.aiSettings?.apiKey && navigator.onLine) {
      try {
        reply = await callGemini(text, curState);
        mode = 'live';
      } catch (err) {
        const prefix = curState.lang === 'en'
          ? `[Live Gemini unavailable (${err.message}); falling back to philological engine.]\n\n`
          : `[Gemini en vivo no disponible (${err.message}); usando motor filológico.]\n\n`;
        const serverReply = await callServerTutor(text, curState.lang).catch(() => null);
        reply = prefix + (serverReply || buildOfflineReply(text, curState.lang));
      }
    } else if (navigator.onLine) {
      const serverReply = await callServerTutor(text, curState.lang).catch(() => null);
      if (serverReply) {
        reply = serverReply;
        mode = 'offline';
      } else {
        reply = buildOfflineReply(text, curState.lang);
      }
    } else {
      reply = buildOfflineReply(text, curState.lang);
    }

    messages.push({ role: 'assistant', mode, text: reply });
    renderTutorPane(mount, ctx);
  };

  if (pendingPrompt) {
    const queued = pendingPrompt;
    pendingPrompt = '';
    submitPrompt(queued);
    return;
  }

  mount.querySelector('#tutor-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = mount.querySelector('#tutor-input');
    submitPrompt(inp?.value || '');
  });

  mount.querySelectorAll('[data-quick-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => submitPrompt(btn.dataset.quickPrompt));
  });

  mount.querySelector('#tutor-key-btn')?.addEventListener('click', () => {
    ctx.openSettingsDialog();
  });
}

function formatSimpleText(raw) {
  return escapeHtml(raw)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}
