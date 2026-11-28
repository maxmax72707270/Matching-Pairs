import { useId } from 'react';
import type { CardItem } from '../types/game';
import { ShapeSvg } from './ShapeSvg';

interface MemoryCardProps {
  card: CardItem;
  index: number;
  disabled: boolean;
  onFlip: (cardId: string) => void;
}

export function MemoryCard({ card, index, disabled, onFlip }: MemoryCardProps) {
  const patternId = useId();
  const isRevealed = card.isFlipped || card.isMatched;
  const isInteractive = !disabled && !isRevealed;

  const handleClick = () => {
    if (isInteractive) {
      onFlip(card.id);
    }
  };

  const roleDesc = card.roleLabel ? `${card.roleLabel} ` : '';
  const ariaLabel = card.isMatched
    ? `${index + 1}번 카드, ${roleDesc}${card.displayText}, 짝 맞추기 완료`
    : card.isFlipped
      ? `${index + 1}번 카드, ${roleDesc}${card.displayText}, 앞면`
      : `${index + 1}번 카드, 뒷면`;

  const unMatchedBorderColor =
    card.side === 'prompt'
      ? 'rgba(34, 211, 238, 0.5)'
      : card.side === 'answer'
        ? 'rgba(244, 114, 182, 0.5)'
        : 'rgba(148, 163, 184, 0.28)';

  const textLength = card.displayText.length;
  const textSizeClass =
    card.mode === 'math'
      ? textLength > 10
        ? 'text-[11px] sm:text-sm'
        : textLength > 6
          ? 'text-xs sm:text-base'
          : 'text-base sm:text-xl'
      : textLength > 10
        ? 'text-[11px] sm:text-sm'
        : textLength > 6
          ? 'text-xs sm:text-base'
          : 'text-sm sm:text-lg';

  return (
    <button
      type="button"
      onClick={handleClick}
      tabIndex={isRevealed ? -1 : 0}
      aria-label={ariaLabel}
      aria-pressed={isRevealed}
      className={`card-perspective group relative aspect-square w-full select-none rounded-lg sm:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
        isInteractive ? 'cursor-pointer' : 'cursor-default'
      } ${card.isMatched ? 'animate-match-pop' : ''}`}
    >
      <div className={`card-inner ${isRevealed ? 'is-flipped' : ''}`}>
        {/* Card Back (Face-down) — Neo-arcade tactical prism tile */}
        <div
          className={`card-face flex items-center justify-center overflow-hidden rounded-lg sm:rounded-xl border bg-gradient-to-br from-[#0B122E] via-[#080D24] to-[#0E1638] transition-all duration-200 ${
            isInteractive
              ? 'border-cyan-400/25 shadow-[0_8px_20px_rgba(2,5,18,0.75)] group-hover:-translate-y-0.5 group-hover:border-cyan-300/65 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.24)]'
              : 'border-cyan-400/20 shadow-[0_8px_20px_rgba(2,5,18,0.75)]'
          }`}
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-full w-full opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          >
            <defs>
              <pattern
                id={patternId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 10 L 10 0 L 20 10 L 10 20 Z"
                  stroke="rgba(34, 211, 238, 0.1)"
                  strokeWidth="0.7"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#${patternId})`} />
            {/* Corner alignment ticks */}
            <path d="M12 20 V12 H20" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1.4" />
            <path d="M80 12 H88 V20" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1.4" />
            <path d="M12 80 V88 H20" stroke="rgba(244, 114, 182, 0.4)" strokeWidth="1.4" />
            <path d="M80 88 H88 V80" stroke="rgba(244, 114, 182, 0.4)" strokeWidth="1.4" />
            {/* Center hex aperture emblem */}
            <polygon
              points="50,26 70.8,38 70.8,62 50,74 29.2,62 29.2,38"
              stroke="rgba(34, 211, 238, 0.5)"
              strokeWidth="1.5"
              fill="rgba(34, 211, 238, 0.04)"
            />
            <polygon
              points="50,36 62.1,43 62.1,57 50,64 37.9,57 37.9,43"
              stroke="rgba(244, 114, 182, 0.45)"
              strokeWidth="1.3"
            />
            <circle cx="50" cy="50" r="3" fill="#22D3EE" fillOpacity="0.9" />
          </svg>
        </div>

        {/* Card Front (Face-up) */}
        <div
          className="card-face card-face-front flex flex-col items-center justify-center overflow-hidden rounded-lg sm:rounded-xl border bg-[#0A102A] p-1.5 sm:p-2.5 transition-all duration-200"
          style={{
            borderColor: card.isMatched ? card.matchColor : unMatchedBorderColor,
            boxShadow: card.isMatched
              ? `0 0 20px ${card.matchGlowColor}, inset 0 0 14px ${card.matchSurfaceTint}`
              : '0 10px 24px rgba(2, 5, 18, 0.8)',
          }}
        >
          {/* Subtle top-left & bottom-right frame accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l opacity-50"
            style={{ borderColor: card.isMatched ? card.matchColor : '#38BDF8' }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b opacity-50"
            style={{ borderColor: card.isMatched ? card.matchColor : '#F472B6' }}
          />

          {card.mode === 'shapes' && card.shapeId ? (
            <ShapeSvg
              shapeId={card.shapeId}
              className="h-[60%] w-[60%] transition-transform duration-200"
            />
          ) : (
            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-1 px-0.5 text-center">
              {card.roleLabel && (
                <span
                  className="text-[10px] sm:text-xs font-medium tracking-wider"
                  style={{
                    color: card.isMatched
                      ? card.matchColor
                      : card.side === 'prompt'
                        ? '#67E8F9'
                        : '#F9A8D4',
                  }}
                >
                  {card.roleLabel}
                </span>
              )}
              <span
                className={`break-keep font-bold leading-snug text-slate-50 ${
                  card.mode === 'math' ? 'font-mono' : 'font-display'
                } ${textSizeClass}`}
              >
                {card.displayText}
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
