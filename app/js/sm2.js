/* Scriptorium PWA — Standard SM-2 Spaced Repetition Algorithm */

const DAY_MS = 24 * 60 * 60 * 1000;

export function createInitialCardState() {
  return {
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextDueAt: 0,
    lapses: 0,
    lastReviewedAt: 0
  };
}

/**
 * Computes updated SM-2 state.
 * quality: 0 (Again), 3 (Hard), 4 (Good), 5 (Easy)
 */
export function reviewCard(prevState, quality, now = Date.now()) {
  const prev = prevState ? { ...createInitialCardState(), ...prevState } : createInitialCardState();
  let { repetitions, intervalDays, easeFactor, lapses } = prev;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
    lapses += 1;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else {
    if (repetitions === 0) {
      intervalDays = quality === 5 ? 4 : quality === 3 ? 1 : 1;
    } else if (repetitions === 1) {
      intervalDays = quality === 5 ? 10 : quality === 3 ? 4 : 6;
    } else {
      const bonus = quality === 5 ? 1.3 : quality === 3 ? 0.85 : 1;
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor * bonus));
    }
    repetitions += 1;
    const delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
    easeFactor = Math.max(1.3, Number((easeFactor + delta).toFixed(2)));
  }

  return {
    repetitions,
    intervalDays,
    easeFactor,
    lapses,
    lastReviewedAt: now,
    nextDueAt: now + intervalDays * DAY_MS
  };
}

export function previewIntervals(prevState) {
  return {
    0: reviewCard(prevState, 0).intervalDays,
    3: reviewCard(prevState, 3).intervalDays,
    4: reviewCard(prevState, 4).intervalDays,
    5: reviewCard(prevState, 5).intervalDays
  };
}

export function isDue(cardState, now = Date.now()) {
  if (!cardState || !cardState.nextDueAt) return true;
  return cardState.nextDueAt <= now;
}

export function isMastered(cardState) {
  return Boolean(cardState && cardState.repetitions >= 2 && cardState.intervalDays >= 6);
}
