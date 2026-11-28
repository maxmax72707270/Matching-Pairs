import { MotionConfig, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CompletionModal } from './components/CompletionModal';
import { MemoryCard } from './components/MemoryCard';
import { createShuffledDeck, DIFFICULTY_CONFIG, MODE_CONFIG } from './data/shapes';
import type { BestScores, CardItem, Difficulty, GameMode } from './types/game';
import { getScoreKey, loadBestScores, saveBestScore } from './utils/storage';
import { formatDuration } from './utils/time';

const MISMATCH_DELAY_MS = 850;
const COMPLETION_DELAY_MS = 380;

export default function App() {
  const [mode, setMode] = useState<GameMode>('shapes');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [roundSeed, setRoundSeed] = useState<number>(1);
  const [cards, setCards] = useState<CardItem[]>(() =>
    createShuffledDeck('shapes', 'easy', 1),
  );
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [flipCount, setFlipCount] = useState<number>(0);
  const [bestScores, setBestScores] = useState<BestScores>(() => loadBestScores());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  const startedAtRef = useRef<number>(Date.now());
  const mismatchTimerRef = useRef<number | null>(null);
  const completionTimerRef = useRef<number | null>(null);

  const clearPendingTimers = useCallback(() => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    if (completionTimerRef.current !== null) {
      window.clearTimeout(completionTimerRef.current);
      completionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  useEffect(() => {
    if (!isTimerRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 250);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isTimerRunning]);

  const startNewGame = useCallback(
    (targetMode: GameMode, targetDifficulty: Difficulty) => {
      clearPendingTimers();
      const nextSeed = roundSeed + 1;
      startedAtRef.current = Date.now();
      setRoundSeed(nextSeed);
      setMode(targetMode);
      setDifficulty(targetDifficulty);
      setCards(createShuffledDeck(targetMode, targetDifficulty, nextSeed));
      setFlippedIds([]);
      setIsChecking(false);
      setFlipCount(0);
      setElapsedSeconds(0);
      setIsTimerRunning(true);
      setIsCompleted(false);
      setIsNewBest(false);
    },
    [clearPendingTimers, roundSeed],
  );

  const handleModeChange = (nextMode: GameMode) => {
    if (nextMode === mode) {
      return;
    }
    startNewGame(nextMode, difficulty);
  };

  const handleDifficultyChange = (nextDifficulty: Difficulty) => {
    if (nextDifficulty === difficulty) {
      return;
    }
    startNewGame(mode, nextDifficulty);
  };

  const handleCardFlip = (cardId: string) => {
    if (isChecking || isCompleted) {
      return;
    }
    if (flippedIds.length >= 2) {
      return;
    }

    const clickedCard = cards.find((card) => card.id === cardId);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) {
      return;
    }

    const nextFlipCount = flipCount + 1;
    setFlipCount(nextFlipCount);

    const cardsAfterFlip = cards.map((card) =>
      card.id === cardId ? { ...card, isFlipped: true } : card,
    );
    const nextFlippedIds = [...flippedIds, cardId];

    setCards(cardsAfterFlip);
    setFlippedIds(nextFlippedIds);

    if (nextFlippedIds.length < 2) {
      return;
    }

    const [firstId, secondId] = nextFlippedIds;
    const firstCard = cardsAfterFlip.find((card) => card.id === firstId);
    const secondCard = cardsAfterFlip.find((card) => card.id === secondId);

    if (!firstCard || !secondCard) {
      return;
    }

    if (firstCard.pairKey === secondCard.pairKey) {
      const cardsAfterMatch = cardsAfterFlip.map((card) =>
        card.id === firstId || card.id === secondId
          ? { ...card, isMatched: true }
          : card,
      );
      setCards(cardsAfterMatch);
      setFlippedIds([]);

      const allMatched = cardsAfterMatch.every((card) => card.isMatched);
      if (allMatched) {
        const finalElapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsedSeconds(finalElapsed);
        setIsTimerRunning(false);

        const scoreKey = getScoreKey(mode, difficulty);
        const currentBest = bestScores[scoreKey];
        const beaten = currentBest === null || nextFlipCount < currentBest;

        if (beaten) {
          saveBestScore(mode, difficulty, nextFlipCount);
          setBestScores((prev) => ({
            ...prev,
            [scoreKey]: nextFlipCount,
          }));
        }

        setIsNewBest(beaten);
        completionTimerRef.current = window.setTimeout(() => {
          completionTimerRef.current = null;
          setIsCompleted(true);
        }, COMPLETION_DELAY_MS);
      }
      return;
    }

    setIsChecking(true);
    mismatchTimerRef.current = window.setTimeout(() => {
      mismatchTimerRef.current = null;
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === firstId || card.id === secondId
            ? { ...card, isFlipped: false }
            : card,
        ),
      );
      setFlippedIds([]);
      setIsChecking(false);
    }, MISMATCH_DELAY_MS);
  };

  const currentBest = bestScores[getScoreKey(mode, difficulty)];

  return (
    <MotionConfig reducedMotion="user">
      <div className="arcade-backdrop relative min-h-dvh w-full overflow-x-hidden">
        <div
          aria-hidden="true"
          className="arcade-grid-overlay pointer-events-none absolute inset-0"
        />

      <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-5xl flex-col justify-between gap-4 px-3 py-4 sm:px-6 sm:py-6 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:content-center lg:items-start lg:gap-x-8 lg:gap-y-5 lg:py-8">
        {/* Top / Left Console Header: Title, Mode & Difficulty */}
        <header className="flex w-full flex-col items-center gap-3 text-center lg:col-start-1 lg:row-start-1 lg:items-stretch lg:rounded-2xl lg:border lg:border-white/10 lg:bg-[#080E26]/85 lg:p-5 lg:text-left lg:backdrop-blur-md lg:shadow-[0_14px_34px_rgba(2,5,18,0.65)]">
          <div className="flex flex-col items-center lg:items-start">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance drop-shadow-[0_0_16px_rgba(34,211,238,0.28)]">
              네온 카드 짝 맞추기
            </h1>
            <div
              aria-hidden="true"
              className="mt-2 h-0.5 w-16 bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 lg:w-full lg:opacity-75"
            />
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-2 lg:flex-col lg:items-stretch lg:gap-3">
            {/* Subject / Mode Selector */}
            <div
              role="group"
              aria-label="주제 선택"
              className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#050919]/85 p-1 backdrop-blur-md"
            >
              {(['shapes', 'math', 'english'] as GameMode[]).map((item) => {
                const isSelected = mode === item;
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleModeChange(item)}
                    aria-pressed={isSelected}
                    className={`relative min-h-[40px] rounded-lg px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="mode-active-indicator"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg border border-pink-300/75 bg-pink-500/25 shadow-[0_0_18px_rgba(244,114,182,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{MODE_CONFIG[item].label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Difficulty Selector */}
            <div
              role="group"
              aria-label="난이도 선택"
              className="grid grid-cols-2 gap-1 rounded-xl border border-white/12 bg-[#050919]/90 p-1 backdrop-blur-md"
            >
              {(['easy', 'normal'] as Difficulty[]).map((level) => {
                const isSelected = difficulty === level;
                return (
                  <motion.button
                    key={level}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleDifficultyChange(level)}
                    aria-pressed={isSelected}
                    className={`relative min-h-[44px] rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="difficulty-active-indicator"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-0 overflow-hidden rounded-lg border border-cyan-300/80 bg-cyan-400/25 shadow-[0_0_22px_rgba(34,211,238,0.35)]"
                      >
                        <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                      </motion.span>
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                      {isSelected && (
                        <svg
                          viewBox="0 0 10 10"
                          fill="none"
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0"
                        >
                          <polygon
                            points="5,1 9,5 5,9 1,5"
                            fill="#67E8F9"
                          />
                        </svg>
                      )}
                      <span>{DIFFICULTY_CONFIG[level].label}</span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Center / Right Hero Stage: Framed Neo-Arcade Card Arena */}
        <section
          aria-label="카드 보드"
          className="flex w-full flex-1 items-center justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center"
        >
          <motion.div
            layout
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="arena-scanlines relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[540px] rounded-2xl border border-white/10 bg-[#070C22]/80 p-3 sm:p-5 backdrop-blur-sm shadow-[0_18px_46px_rgba(2,5,18,0.75)]"
          >
            {/* Precision arcade corner brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 h-3.5 w-3.5 border-t border-l border-cyan-400/55" />
            <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 h-3.5 w-3.5 border-t border-r border-cyan-400/55" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b border-l border-pink-400/55" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b border-r border-pink-400/55" />

            <motion.div
              key={`${mode}-${difficulty}-${roundSeed}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid w-full grid-cols-4 gap-2 sm:gap-3.5"
            >
              {cards.map((card, index) => (
                <MemoryCard
                  key={card.id}
                  card={card}
                  index={index}
                  disabled={isChecking || isCompleted}
                  onFlip={handleCardFlip}
                />
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Bottom / Left Console Telemetry & Action Bar */}
        <footer className="w-full max-w-[440px] self-center sm:max-w-[500px] lg:col-start-1 lg:row-start-2 lg:max-w-none lg:self-start">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#080E26]/85 px-4 py-3 backdrop-blur-md shadow-[0_12px_32px_rgba(2,5,18,0.65)] lg:flex-col lg:items-stretch lg:gap-4 lg:p-5">
            <div className="flex items-center gap-3.5 sm:gap-5 lg:grid lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-white/10">
              <div className="lg:flex lg:items-center lg:justify-between lg:pb-3">
                <p className="text-xs sm:text-sm font-medium text-slate-400 whitespace-nowrap">
                  뒤집은 횟수
                </p>
                <p className="mt-0.5 font-mono text-base sm:text-xl font-bold tabular-nums text-cyan-300 whitespace-nowrap lg:mt-0">
                  {flipCount}회
                </p>
              </div>

              <div aria-hidden="true" className="h-8 w-px bg-white/10 lg:hidden" />

              <div className="lg:flex lg:items-center lg:justify-between lg:py-3">
                <p className="text-xs sm:text-sm font-medium text-slate-400 whitespace-nowrap">
                  경과 시간
                </p>
                <p className="mt-0.5 font-mono text-base sm:text-xl font-bold tabular-nums text-yellow-300 whitespace-nowrap lg:mt-0">
                  {formatDuration(elapsedSeconds)}
                </p>
              </div>

              <div aria-hidden="true" className="h-8 w-px bg-white/10 lg:hidden" />

              <div className="lg:flex lg:items-center lg:justify-between lg:pt-3">
                <p className="text-xs sm:text-sm font-medium text-slate-400 whitespace-nowrap">
                  최고 기록
                </p>
                <p className="mt-0.5 font-mono text-base sm:text-xl font-bold tabular-nums text-pink-300 whitespace-nowrap lg:mt-0">
                  {currentBest !== null ? `${currentBest}회` : '기록 없음'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startNewGame(mode, difficulty)}
              className="min-h-[44px] rounded-xl border border-purple-300/50 bg-purple-500/20 px-4 sm:px-5 py-2.5 text-sm sm:text-base font-semibold text-purple-100 whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-300/80 hover:bg-purple-500/30 hover:text-white hover:shadow-[0_0_26px_rgba(168,85,247,0.38)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 lg:w-full cursor-pointer"
            >
              새 게임
            </button>
          </div>
        </footer>
      </main>

      <CompletionModal
        isOpen={isCompleted}
        mode={mode}
        difficulty={difficulty}
        flipCount={flipCount}
        elapsedSeconds={elapsedSeconds}
        bestScore={currentBest}
        isNewBest={isNewBest}
        onNewGame={() => startNewGame(mode, difficulty)}
      />
      </div>
    </MotionConfig>
  );
}
