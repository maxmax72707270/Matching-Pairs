import { SHAPE_CATALOG } from '../data/shapes';
import type { ShapeId } from '../types/game';

interface ShapeSvgProps {
  shapeId: ShapeId;
  className?: string;
}

export function ShapeSvg({ shapeId, className = 'w-12 h-12 sm:w-14 sm:h-14' }: ShapeSvgProps) {
  const meta = SHAPE_CATALOG[shapeId];

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{
        filter: `drop-shadow(0 0 8px ${meta.glowColor})`,
      }}
    >
      {shapeId === 'circle' && (
        <>
          <circle
            cx="40"
            cy="40"
            r="24"
            stroke={meta.color}
            strokeWidth="4"
            fill={meta.surfaceTint}
          />
          <circle
            cx="40"
            cy="40"
            r="11"
            stroke={meta.color}
            strokeWidth="2.5"
            strokeOpacity="0.8"
          />
          <circle cx="40" cy="40" r="3.5" fill={meta.color} />
        </>
      )}

      {shapeId === 'triangle' && (
        <>
          <polygon
            points="40,14 66,61 14,61"
            stroke={meta.color}
            strokeWidth="4"
            strokeLinejoin="round"
            fill={meta.surfaceTint}
          />
          <polygon
            points="40,29 53,53 27,53"
            stroke={meta.color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeOpacity="0.75"
          />
        </>
      )}

      {shapeId === 'square' && (
        <>
          <rect
            x="17"
            y="17"
            width="46"
            height="46"
            rx="6"
            stroke={meta.color}
            strokeWidth="4"
            fill={meta.surfaceTint}
          />
          <rect
            x="28"
            y="28"
            width="24"
            height="24"
            rx="3"
            stroke={meta.color}
            strokeWidth="2.2"
            strokeOpacity="0.8"
          />
        </>
      )}

      {shapeId === 'star' && (
        <>
          <polygon
            points="40,12 47.6,28.8 66,31 52.4,43.6 56,62 40,52.8 24,62 27.6,43.6 14,31 32.4,28.8"
            stroke={meta.color}
            strokeWidth="3.8"
            strokeLinejoin="round"
            fill={meta.surfaceTint}
          />
          <circle cx="40" cy="40" r="4" fill={meta.color} fillOpacity="0.9" />
        </>
      )}

      {shapeId === 'diamond' && (
        <>
          <polygon
            points="40,12 65,40 40,68 15,40"
            stroke={meta.color}
            strokeWidth="4"
            strokeLinejoin="round"
            fill={meta.surfaceTint}
          />
          <polygon
            points="40,25 53,40 40,55 27,40"
            stroke={meta.color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeOpacity="0.8"
          />
        </>
      )}

      {shapeId === 'hexagon' && (
        <>
          <polygon
            points="40,13 63.4,26.5 63.4,53.5 40,67 16.6,53.5 16.6,26.5"
            stroke={meta.color}
            strokeWidth="4"
            strokeLinejoin="round"
            fill={meta.surfaceTint}
          />
          <polygon
            points="40,25 53,32.5 53,47.5 40,55 27,47.5 27,32.5"
            stroke={meta.color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeOpacity="0.75"
          />
        </>
      )}

      {shapeId === 'pentagon' && (
        <>
          <polygon
            points="40,13 65.6,31.6 55.8,61.7 24.2,61.7 14.4,31.6"
            stroke={meta.color}
            strokeWidth="4"
            strokeLinejoin="round"
            fill={meta.surfaceTint}
          />
          <circle
            cx="40"
            cy="41"
            r="8"
            stroke={meta.color}
            strokeWidth="2.2"
            strokeOpacity="0.8"
          />
        </>
      )}

      {shapeId === 'octagram' && (
        <>
          <rect
            x="22"
            y="22"
            width="36"
            height="36"
            rx="3"
            stroke={meta.color}
            strokeWidth="3.5"
            fill={meta.surfaceTint}
          />
          <rect
            x="22"
            y="22"
            width="36"
            height="36"
            rx="3"
            transform="rotate(45 40 40)"
            stroke={meta.color}
            strokeWidth="3.5"
            fill={meta.surfaceTint}
          />
          <circle cx="40" cy="40" r="4.5" fill={meta.color} />
        </>
      )}
    </svg>
  );
}
