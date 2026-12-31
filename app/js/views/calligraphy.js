/* Scriptorium — Pillar 1C: Interactive Calligraphy Studio with Stroke-Order SVG Guide & Session Gallery */
import { CALLIGRAPHY_SPECIMENS } from '../data/calligraphy.js';
import { getState } from '../state.js';
import { t, pick, escapeHtml } from '../i18n.js';

let selectedSpecimenId = CALLIGRAPHY_SPECIMENS[0].id;
let customGlyph = '';
let guideOpacity = 0.22;
let brushSize = 10;
let inkColor = '#0b0a0a';
let guideMode = 'quad';
let showStrokeGuide = true;
let activeStrokeStep = 0; // 0 = show all lightly; 1..N = highlight stroke
let animTimer = null;
let strokes = [];
let sessionGallery = [];

export function setCalligraphyGlyph(glyph) {
  if (!glyph) return;
  const match = CALLIGRAPHY_SPECIMENS.find((s) => s.glyph === glyph);
  if (match) {
    selectedSpecimenId = match.id;
    customGlyph = '';
  } else {
    customGlyph = glyph;
  }
  activeStrokeStep = 0;
}

function stopAnim() {
  if (animTimer) {
    clearInterval(animTimer);
    animTimer = null;
  }
}

export function renderCalligraphyStudio(mount, ctx) {
  if (!mount) return;
  stopAnim();
  const state = getState();
  const lang = state.lang;
  const copy = t(lang);

  const spec = CALLIGRAPHY_SPECIMENS.find((s) => s.id === selectedSpecimenId) || CALLIGRAPHY_SPECIMENS[0];
  const activeGlyph = customGlyph || spec.glyph;
  const fontScale = customGlyph ? 0.56 : spec.fontScale;
  const guideList = !customGlyph && Array.isArray(spec.strokesGuide) ? spec.strokesGuide : [];
  const activeLabel = activeStrokeStep > 0 && guideList[activeStrokeStep - 1]
    ? pick(guideList[activeStrokeStep - 1].label, lang)
    : '';

  mount.innerHTML = `
    <div class="split-grid">
      <div class="stack">
        <div class="canvas-stage" id="cal-stage">
          <div class="canvas-guides ${guideMode === 'quad' ? 'show-quad' : guideMode === 'lines' ? 'show-lines' : ''}" id="cal-guides"></div>
          <div class="canvas-underlay" aria-hidden="true">
            <span id="cal-underlay-text"
              class="canvas-underlay__text ${escapeHtml(spec.fontClass)} ${!customGlyph && spec.vertical ? 'is-vertical' : ''} ${!customGlyph && spec.dir === 'rtl' ? 'is-rtl' : ''}"
              style="opacity:${guideOpacity};font-size:${Math.round(fontScale * 440)}px;">${escapeHtml(activeGlyph)}</span>
          </div>
          ${guideList.length && showStrokeGuide ? `
            <svg class="stroke-overlay" id="cal-stroke-svg" viewBox="0 0 100 100" aria-hidden="true">
              ${guideList.map((st, idx) => {
                const num = idx + 1;
                const isActive = activeStrokeStep === num;
                const isPast = activeStrokeStep > 0 && num < activeStrokeStep;
                const cls = isActive ? 'is-active' : (isPast ? 'is-past' : '');
                return `
                  <g class="stroke-step ${cls}" data-step="${num}">
                    <path d="${escapeHtml(st.d)}" pathLength="100"></path>
                    <circle cx="${st.start[0]}" cy="${st.start[1]}" r="3.4"></circle>
                    <text x="${st.start[0]}" y="${st.start[1] + 1.25}" text-anchor="middle">${num}</text>
                  </g>
                `;
              }).join('')}
            </svg>
          ` : ''}
          <canvas id="calligraphy-canvas" width="900" height="900" aria-label="${lang === 'en' ? 'Calligraphy tracing canvas' : 'Lienzo de práctica de caligrafía'}"></canvas>
        </div>

        <div class="controls-bar" style="justify-content:center;margin-bottom:0;">
          <button type="button" class="btn btn--subtle btn--sm" id="cal-undo">${escapeHtml(copy.practicar.calUndo)}</button>
          <button type="button" class="btn btn--subtle btn--sm" id="cal-clear">${escapeHtml(copy.practicar.calClear)}</button>
          <button type="button" class="btn btn--ghost btn--sm" id="cal-save-gal">${escapeHtml(copy.practicar.calSaveGallery)}</button>
          <button type="button" class="btn btn--ink btn--sm" id="cal-export">${escapeHtml(copy.practicar.calExport)}</button>
        </div>

        ${sessionGallery.length ? `
          <div class="panel panel--bone stack-sm">
            <span class="kicker">${escapeHtml(copy.practicar.calGalleryTitle)} (${sessionGallery.length})</span>
            <div class="cal-gallery">
              ${sessionGallery.map((g, i) => `
                <figure class="cal-thumb">
                  <img src="${g.url}" alt="${escapeHtml(g.label)}">
                  <figcaption>
                    <span class="small">${escapeHtml(g.label)}</span>
                    <span style="display:flex;gap:0.35rem;">
                      <a href="${g.url}" download="${escapeHtml(g.file)}" aria-label="${escapeHtml(copy.practicar.calExport)}">↓</a>
                      <button type="button" data-del-gal="${i}" aria-label="${lang === 'en' ? 'Remove snapshot' : 'Eliminar muestra'}">×</button>
                    </span>
                  </figcaption>
                </figure>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <aside class="panel stack">
        <div>
          <p class="kicker">${escapeHtml(spec.scriptLabel)}</p>
          <h3 style="font-size:1.75rem;margin-top:0.2rem;">${escapeHtml(customGlyph ? activeGlyph : spec.reading)}</h3>
          <p class="muted small" style="margin-top:0.25rem;">${escapeHtml(customGlyph ? (lang === 'en' ? 'Custom specimen from Atlas' : 'Muestra elegida desde el Atlas') : pick(spec.meaning, lang))}</p>
        </div>

        <p class="small">${escapeHtml(pick(spec.note, lang))}</p>

        ${guideList.length ? `
          <div class="panel panel--bone stack-sm" style="padding:0.8rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <label class="check-label" style="min-height:auto;">
                <input type="checkbox" id="cal-stroke-toggle" ${showStrokeGuide ? 'checked' : ''}>
                <span>${escapeHtml(copy.practicar.calStrokeToggle)} (${guideList.length})</span>
              </label>
              <button type="button" class="btn btn--solid btn--sm" id="cal-stroke-animate">▶ ${escapeHtml(copy.practicar.calStrokeAnimate)}</button>
            </div>
            <div class="controls-bar" style="margin-bottom:0;">
              <button type="button" class="pill" id="cal-stroke-prev">← ${escapeHtml(copy.practicar.calStrokePrev)}</button>
              <button type="button" class="pill" id="cal-stroke-next">${escapeHtml(copy.practicar.calStrokeNext)} →</button>
              <span class="small muted" id="cal-stroke-label">${activeLabel ? `${activeStrokeStep}/${guideList.length} · ${escapeHtml(activeLabel)}` : escapeHtml(pick(spec.strokeOrderNote, lang))}</span>
            </div>
          </div>
        ` : ''}

        <div class="stack-sm">
          <label class="small" style="font-weight:700;display:flex;justify-content:space-between;">
            <span>${escapeHtml(copy.practicar.calOpacity)}</span>
            <span id="cal-op-val">${Math.round(guideOpacity * 100)}%</span>
          </label>
          <input type="range" id="cal-opacity" min="0" max="0.6" step="0.02" value="${guideOpacity}">

          <label class="small" style="font-weight:700;display:flex;justify-content:space-between;">
            <span>${escapeHtml(copy.practicar.calSize)}</span>
            <span id="cal-sz-val">${brushSize}px</span>
          </label>
          <input type="range" id="cal-size" min="3" max="28" step="1" value="${brushSize}">
        </div>

        <div class="controls-bar" style="margin-bottom:0;">
          <button type="button" class="pill" data-ink="#0b0a0a" aria-pressed="${inkColor === '#0b0a0a'}">● ${escapeHtml(copy.practicar.calInkBlack)}</button>
          <button type="button" class="pill" data-ink="#a3151f" aria-pressed="${inkColor === '#a3151f'}"><span style="color:var(--crimson);">●</span> ${escapeHtml(copy.practicar.calInkRed)}</button>
        </div>

        <div class="controls-bar" style="margin-bottom:0;">
          <span class="small" style="font-weight:700;">${escapeHtml(copy.practicar.calGuides)}:</span>
          <button type="button" class="pill" data-guide="none" aria-pressed="${guideMode === 'none'}">${escapeHtml(copy.practicar.calGuideNone)}</button>
          <button type="button" class="pill" data-guide="quad" aria-pressed="${guideMode === 'quad'}">${escapeHtml(copy.practicar.calGuideQuad)}</button>
          <button type="button" class="pill" data-guide="lines" aria-pressed="${guideMode === 'lines'}">${escapeHtml(copy.practicar.calGuideLines)}</button>
        </div>

        <p class="small muted">${escapeHtml(copy.practicar.calDisclaimer)} <a href="${escapeHtml(spec.ref.url)}" target="_blank" rel="noopener">${escapeHtml(spec.ref.label)}</a></p>
      </aside>
    </div>

    <div style="margin-top:1.25rem;">
      <p class="kicker" style="margin-bottom:0.55rem;">${lang === 'en' ? 'Choose a specimen' : 'Elige una muestra'}</p>
      <div class="specimen-strip">
        ${CALLIGRAPHY_SPECIMENS.map((s) => `
          <button type="button" class="specimen-btn" data-spec-id="${escapeHtml(s.id)}" aria-pressed="${!customGlyph && s.id === spec.id}">
            <span class="specimen-btn__glyph ${escapeHtml(s.fontClass)}" ${s.dir === 'rtl' ? 'dir="rtl"' : ''}>${escapeHtml(s.glyph)}</span>
            <span class="specimen-btn__label">${escapeHtml(s.scriptLabel)}${s.strokesGuide ? ' · ✎' : ''}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const canvas = mount.querySelector('#calligraphy-canvas');
  const ctx2d = canvas.getContext('2d');
  let drawing = false;
  let currentStroke = null;

  function redraw() {
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of strokes) {
      if (s.points.length < 2) {
        const pt = s.points[0];
        if (!pt) continue;
        ctx2d.fillStyle = s.color;
        ctx2d.beginPath();
        ctx2d.arc(pt.x, pt.y, (s.size * pt.p) / 2, 0, Math.PI * 2);
        ctx2d.fill();
        continue;
      }
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.strokeStyle = s.color;
      for (let i = 1; i < s.points.length; i++) {
        const a = s.points[i - 1];
        const b = s.points[i];
        ctx2d.lineWidth = Math.max(2, s.size * ((a.p + b.p) / 2));
        ctx2d.beginPath();
        ctx2d.moveTo(a.x, a.y);
        ctx2d.lineTo(b.x, b.y);
        ctx2d.stroke();
      }
    }
  }

  function composeExportDataUrl() {
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const octx = out.getContext('2d');
    octx.fillStyle = '#fffdf8';
    octx.fillRect(0, 0, out.width, out.height);
    octx.save();
    octx.globalAlpha = guideOpacity;
    octx.fillStyle = '#0b0a0a';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    const px = Math.round(fontScale * 640);
    octx.font = `${px}px serif`;
    octx.fillText(activeGlyph, out.width / 2, out.height / 2);
    octx.restore();
    octx.drawImage(canvas, 0, 0);
    return out.toDataURL('image/png');
  }

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? Math.max(0.4, e.pressure * 1.4) : 1;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      p: pressure
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    const pt = toCanvasCoords(e);
    currentStroke = { color: inkColor, size: brushSize * 1.6, points: [pt] };
    strokes.push(currentStroke);
    redraw();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(toCanvasCoords(e));
    redraw();
  });

  const endDraw = () => {
    drawing = false;
    currentStroke = null;
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  redraw();

  function updateSvgHighlight() {
    const svg = mount.querySelector('#cal-stroke-svg');
    if (svg) {
      svg.querySelectorAll('.stroke-step').forEach((g) => {
        const num = Number(g.dataset.step);
        g.classList.toggle('is-active', activeStrokeStep === num);
        g.classList.toggle('is-past', activeStrokeStep > 0 && num < activeStrokeStep);
      });
    }
    const lbl = mount.querySelector('#cal-stroke-label');
    if (lbl && guideList.length) {
      lbl.textContent = activeStrokeStep > 0 && guideList[activeStrokeStep - 1]
        ? `${activeStrokeStep}/${guideList.length} · ${pick(guideList[activeStrokeStep - 1].label, lang)}`
        : pick(spec.strokeOrderNote, lang);
    }
  }

  mount.querySelector('#cal-stroke-toggle')?.addEventListener('change', (e) => {
    showStrokeGuide = Boolean(e.target.checked);
    renderCalligraphyStudio(mount, ctx);
  });

  mount.querySelector('#cal-stroke-prev')?.addEventListener('click', () => {
    stopAnim();
    if (!guideList.length) return;
    activeStrokeStep = activeStrokeStep <= 1 ? guideList.length : activeStrokeStep - 1;
    updateSvgHighlight();
  });

  mount.querySelector('#cal-stroke-next')?.addEventListener('click', () => {
    stopAnim();
    if (!guideList.length) return;
    activeStrokeStep = activeStrokeStep >= guideList.length ? 0 : activeStrokeStep + 1;
    updateSvgHighlight();
  });

  mount.querySelector('#cal-stroke-animate')?.addEventListener('click', () => {
    stopAnim();
    if (!guideList.length) return;
    if (!showStrokeGuide) {
      showStrokeGuide = true;
      activeStrokeStep = 1;
      renderCalligraphyStudio(mount, ctx);
      return;
    }
    activeStrokeStep = 1;
    updateSvgHighlight();
    animTimer = setInterval(() => {
      if (activeStrokeStep >= guideList.length) {
        stopAnim();
        return;
      }
      activeStrokeStep += 1;
      updateSvgHighlight();
    }, 1150);
  });

  mount.querySelector('#cal-opacity')?.addEventListener('input', (e) => {
    guideOpacity = Number(e.target.value);
    const el = mount.querySelector('#cal-underlay-text');
    const lbl = mount.querySelector('#cal-op-val');
    if (el) el.style.opacity = String(guideOpacity);
    if (lbl) lbl.textContent = `${Math.round(guideOpacity * 100)}%`;
  });

  mount.querySelector('#cal-size')?.addEventListener('input', (e) => {
    brushSize = Number(e.target.value);
    const lbl = mount.querySelector('#cal-sz-val');
    if (lbl) lbl.textContent = `${brushSize}px`;
  });

  mount.querySelectorAll('[data-ink]').forEach((btn) => {
    btn.addEventListener('click', () => {
      inkColor = btn.dataset.ink;
      mount.querySelectorAll('[data-ink]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  mount.querySelectorAll('[data-guide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      guideMode = btn.dataset.guide;
      const g = mount.querySelector('#cal-guides');
      if (g) g.className = `canvas-guides ${guideMode === 'quad' ? 'show-quad' : guideMode === 'lines' ? 'show-lines' : ''}`;
      mount.querySelectorAll('[data-guide]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  mount.querySelector('#cal-undo')?.addEventListener('click', () => {
    strokes.pop();
    redraw();
  });

  mount.querySelector('#cal-clear')?.addEventListener('click', () => {
    strokes = [];
    redraw();
  });

  mount.querySelector('#cal-save-gal')?.addEventListener('click', () => {
    const url = composeExportDataUrl();
    sessionGallery.unshift({
      url,
      label: customGlyph ? activeGlyph : spec.reading,
      file: `scriptorium-caligrafia-${customGlyph ? 'atlas' : spec.id}-${sessionGallery.length + 1}.png`
    });
    if (sessionGallery.length > 8) sessionGallery.pop();
    renderCalligraphyStudio(mount, ctx);
  });

  mount.querySelectorAll('[data-del-gal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sessionGallery.splice(Number(btn.dataset.delGal), 1);
      renderCalligraphyStudio(mount, ctx);
    });
  });

  mount.querySelector('#cal-export')?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = composeExportDataUrl();
    link.download = `scriptorium-caligrafia-${spec.id}.png`;
    link.click();
  });

  mount.querySelectorAll('[data-spec-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSpecimenId = btn.dataset.specId;
      customGlyph = '';
      activeStrokeStep = 0;
      strokes = [];
      renderCalligraphyStudio(mount, ctx);
    });
  });
}
