import { useEffect, useRef } from 'react';
import { DIFFICULTY_CONFIG, MODE_CONFIG } from '../data/shapes';
import type { Difficulty, GameMode } from '../types/game';
import { formatDuration } from '../utils/time';

interface CompletionModalProps {
  isOpen: boolean;
  mode: GameMode;
  difficulty: Difficulty;
  flipCount: number;
  elapsedSeconds: number;
  bestScore: number | null;
  isNewBest: boolean;
  onNewGame: () => void;
}

export function CompletionModal({
  isOpen,
  mode,
  difficulty,
  flipCount,
  elapsedSeconds,
  bestScore,
  isNewBest,
  onNewGame,
}: CompletionModalProps) {
  const newGameButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      newGameButtonRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const modeLabel = MODE_CONFIG[mode].label;
  const difficultyLabel = DIFFICULTY_CONFIG[difficulty].label;
  const displayBest = bestScore !== null ? `${bestScore}회` : `${flipCount}회`;

  let statusMessage = '';
  if (isNewBest) {
    statusMessage = '최고 기록을 새로 갱신했어요!';
  } else if (bestScore !== null && flipCount === bestScore) {
    statusMessage = '최고 기록과 동일한 횟수로 완료했어요!';
  } else if (bestScore !== null) {
    statusMessage = `최고 기록보다 ${flipCount - bestScore}회 더 뒤집었어요`;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040E]/82 px-4 backdrop-blur-md"
    >
      <div className="animate-modal-in relative w-full max-w-md overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#080E26]/95 p-6 sm:p-8 text-center shadow-[0_0_60px_rgba(34,211,238,0.2)]">
        {/* Sharp corner brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-cyan-400/65" />
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-cyan-400/65" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-pink-400/65" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-pink-400/65" />

        {/* Decorative celebratory SVG emblem (non-emoji) */}
        <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-burst-ring absolute inset-0 rounded-full border border-cyan-400/50"
          />
          <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="animate-orbit-slow h-20 w-20"
          >
            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="rgba(34, 211, 238, 0.35)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="40" cy="6" r="3" fill="#F472B6" />
            <circle cx="74" cy="40" r="3" fill="#FACC15" />
            <circle cx="40" cy="74" r="3" fill="#22D3EE" />
            <circle cx="6" cy="40" r="3" fill="#C084FC" />
          </svg>
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="absolute h-10 w-10"
            style={{ filter: 'drop-shadow(0 0 10px rgba(250, 204, 21, 0.55))' }}
          >
            <polygon
              points="24,4 29.2,16.4 42.6,17.6 32.4,26.5 35.5,39.6 24,32.6 12.5,39.6 15.6,26.5 5.4,17.6 18.8,16.4"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeLinejoin="round"
              fill="rgba(250, 204, 21, 0.14)"
            />
          </svg>
        </div>

        <p className="mb-1.5 text-xs font-medium tracking-wide text-cyan-300/90">
          {modeLabel} · {difficultyLabel}
        </p>
        <h2
          id="completion-title"
          className="font-display text-xl sm:text-2xl font-bold text-white text-balance"
        >
          축하해요! 모든 짝을 맞췄어요
        </h2>

        {/* Record summary */}
        <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-[#050919]/80 py-4">
          <div className="px-2">
            <p className="text-xs font-medium text-slate-400">내 기록</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold tabular-nums text-cyan-300 whitespace-nowrap">
              {flipCount}회
            </p>
          </div>
          <div className="px-2">
            <p className="text-xs font-medium text-slate-400">소요 시간</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold tabular-nums text-yellow-300 whitespace-nowrap">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
          <div className="px-2">
            <p className="text-xs font-medium text-slate-400">최고 기록</p>
            <p className="mt-1 font-mono text-lg sm:text-2xl font-bold tabular-nums text-pink-300 whitespace-nowrap">
              {displayBest}
            </p>
          </div>
        </div>

        {/* New record / comparison message */}
        <p
          className={`mt-4 text-sm font-medium ${
            isNewBest ? 'text-yellow-300' : 'text-slate-300'
          }`}
        >
          {statusMessage}
        </p>

        <button
          ref={newGameButtonRef}
          type="button"
          onClick={onNewGame}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-cyan-300/60 bg-cyan-400/20 px-6 py-3 text-base font-semibold text-cyan-50 shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-400/30 hover:text-white hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap cursor-pointer"
        >
          새 게임
        </button>
      </div>
    </div>
  );
}
