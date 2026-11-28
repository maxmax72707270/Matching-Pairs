export type GameMode = 'shapes' | 'math' | 'english';

export type Difficulty = 'easy' | 'normal';

export type ShapeId =
  | 'circle'
  | 'triangle'
  | 'square'
  | 'star'
  | 'diamond'
  | 'hexagon'
  | 'pentagon'
  | 'octagram';

export interface ShapeMeta {
  id: ShapeId;
  label: string;
  color: string;
  glowColor: string;
  surfaceTint: string;
}

export type CardSide = 'shape' | 'prompt' | 'answer';

export interface CardItem {
  id: string;
  mode: GameMode;
  pairKey: string;
  side: CardSide;
  shapeId?: ShapeId;
  displayText: string;
  roleLabel?: string;
  matchColor: string;
  matchGlowColor: string;
  matchSurfaceTint: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export type ScoreKey = `${GameMode}_${Difficulty}`;

export type BestScores = Record<ScoreKey, number | null>;
