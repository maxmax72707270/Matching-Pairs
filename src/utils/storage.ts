import type { BestScores, Difficulty, GameMode, ScoreKey } from '../types/game';

const LEGACY_SHAPE_KEYS: Record<Difficulty, string> = {
  easy: 'neon_memory_best_easy',
  normal: 'neon_memory_best_normal',
};

export function getScoreKey(mode: GameMode, difficulty: Difficulty): ScoreKey {
  return `${mode}_${difficulty}`;
}

function getStorageKey(mode: GameMode, difficulty: Difficulty): string {
  return `neon_memory_best_${mode}_${difficulty}`;
}

function parseStoredScore(rawValue: string | null): number | null {
  if (rawValue === null) {
    return null;
  }
  const parsed = Number.parseInt(rawValue, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function emptyScores(): BestScores {
  return {
    shapes_easy: null,
    shapes_normal: null,
    math_easy: null,
    math_normal: null,
    english_easy: null,
    english_normal: null,
  };
}

export function loadBestScores(): BestScores {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return emptyScores();
    }

    const storage = window.localStorage;
    const shapesEasy =
      parseStoredScore(storage.getItem(getStorageKey('shapes', 'easy'))) ??
      parseStoredScore(storage.getItem(LEGACY_SHAPE_KEYS.easy));
    const shapesNormal =
      parseStoredScore(storage.getItem(getStorageKey('shapes', 'normal'))) ??
      parseStoredScore(storage.getItem(LEGACY_SHAPE_KEYS.normal));

    return {
      shapes_easy: shapesEasy,
      shapes_normal: shapesNormal,
      math_easy: parseStoredScore(storage.getItem(getStorageKey('math', 'easy'))),
      math_normal: parseStoredScore(storage.getItem(getStorageKey('math', 'normal'))),
      english_easy: parseStoredScore(storage.getItem(getStorageKey('english', 'easy'))),
      english_normal: parseStoredScore(storage.getItem(getStorageKey('english', 'normal'))),
    };
  } catch {
    return emptyScores();
  }
}

export function saveBestScore(mode: GameMode, difficulty: Difficulty, score: number): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(getStorageKey(mode, difficulty), String(score));
  } catch {
    // Ignore storage errors (e.g., private mode or disabled storage) so gameplay continues smoothly.
  }
}
