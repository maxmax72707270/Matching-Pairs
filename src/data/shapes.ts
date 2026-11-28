import type { CardItem, Difficulty, GameMode, ShapeId, ShapeMeta } from '../types/game';

export const SHAPE_CATALOG: Record<ShapeId, ShapeMeta> = {
  circle: {
    id: 'circle',
    label: '원',
    color: '#22D3EE',
    glowColor: 'rgba(34, 211, 238, 0.5)',
    surfaceTint: 'rgba(34, 211, 238, 0.08)',
  },
  triangle: {
    id: 'triangle',
    label: '삼각형',
    color: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.5)',
    surfaceTint: 'rgba(244, 114, 182, 0.08)',
  },
  square: {
    id: 'square',
    label: '사각형',
    color: '#FACC15',
    glowColor: 'rgba(250, 204, 21, 0.48)',
    surfaceTint: 'rgba(250, 204, 21, 0.08)',
  },
  star: {
    id: 'star',
    label: '별',
    color: '#C084FC',
    glowColor: 'rgba(192, 132, 252, 0.5)',
    surfaceTint: 'rgba(192, 132, 252, 0.08)',
  },
  diamond: {
    id: 'diamond',
    label: '마름모',
    color: '#2DD4BF',
    glowColor: 'rgba(45, 212, 191, 0.48)',
    surfaceTint: 'rgba(45, 212, 191, 0.08)',
  },
  hexagon: {
    id: 'hexagon',
    label: '육각형',
    color: '#FB7185',
    glowColor: 'rgba(251, 113, 133, 0.48)',
    surfaceTint: 'rgba(251, 113, 133, 0.08)',
  },
  pentagon: {
    id: 'pentagon',
    label: '오각형',
    color: '#FDE047',
    glowColor: 'rgba(253, 224, 71, 0.46)',
    surfaceTint: 'rgba(253, 224, 71, 0.08)',
  },
  octagram: {
    id: 'octagram',
    label: '팔각별',
    color: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.5)',
    surfaceTint: 'rgba(167, 139, 250, 0.08)',
  },
};

const PAIR_PALETTE = [
  {
    color: '#22D3EE',
    glowColor: 'rgba(34, 211, 238, 0.5)',
    surfaceTint: 'rgba(34, 211, 238, 0.08)',
  },
  {
    color: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.5)',
    surfaceTint: 'rgba(244, 114, 182, 0.08)',
  },
  {
    color: '#FACC15',
    glowColor: 'rgba(250, 204, 21, 0.48)',
    surfaceTint: 'rgba(250, 204, 21, 0.08)',
  },
  {
    color: '#C084FC',
    glowColor: 'rgba(192, 132, 252, 0.5)',
    surfaceTint: 'rgba(192, 132, 252, 0.08)',
  },
  {
    color: '#2DD4BF',
    glowColor: 'rgba(45, 212, 191, 0.48)',
    surfaceTint: 'rgba(45, 212, 191, 0.08)',
  },
  {
    color: '#FB7185',
    glowColor: 'rgba(251, 113, 133, 0.48)',
    surfaceTint: 'rgba(251, 113, 133, 0.08)',
  },
  {
    color: '#FDE047',
    glowColor: 'rgba(253, 224, 71, 0.46)',
    surfaceTint: 'rgba(253, 224, 71, 0.08)',
  },
  {
    color: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.5)',
    surfaceTint: 'rgba(167, 139, 250, 0.08)',
  },
];

interface StudyPair {
  id: string;
  prompt: string;
  answer: string;
}

// 중1 수학 핵심 문제 (모든 정답이 서로 고유하여 짝 혼동이 없도록 구성)
const MATH_POOL: StudyPair[] = [
  { id: 'm1', prompt: '(-3) + (+8)', answer: '5' },
  { id: 'm2', prompt: '(-4) × (-3)', answer: '12' },
  { id: 'm3', prompt: '(-18) ÷ (+2)', answer: '-9' },
  { id: 'm4', prompt: '2³ × 3', answer: '24' },
  { id: 'm5', prompt: '|-7| + |2|', answer: '9' },
  { id: 'm6', prompt: '(-2)⁴', answer: '16' },
  { id: 'm7', prompt: '3x - 5 = 10', answer: 'x = 5' },
  { id: 'm8', prompt: '4(x - 1) = 12', answer: 'x = 4' },
  { id: 'm9', prompt: '2x + 3x', answer: '5x' },
  { id: 'm10', prompt: '7a - 2a', answer: '5a' },
  { id: 'm11', prompt: '2x = -14', answer: 'x = -7' },
  { id: 'm12', prompt: '3(x + 2) = 9', answer: 'x = 1' },
  { id: 'm13', prompt: '(-5)² - 10', answer: '15' },
  { id: 'm14', prompt: '12, 18의 최대공약수', answer: '6' },
  { id: 'm15', prompt: '6, 10의 최소공배수', answer: '30' },
  { id: 'm16', prompt: '3(2x - 1) + 3', answer: '6x' },
];

// 중1 영어 핵심 어휘 (모든 뜻이 서로 고유하도록 구성)
const ENGLISH_POOL: StudyPair[] = [
  { id: 'e1', prompt: 'improve', answer: '향상시키다' },
  { id: 'e2', prompt: 'environment', answer: '환경' },
  { id: 'e3', prompt: 'participate', answer: '참여하다' },
  { id: 'e4', prompt: 'volunteer', answer: '자원봉사자' },
  { id: 'e5', prompt: 'recommend', answer: '추천하다' },
  { id: 'e6', prompt: 'schedule', answer: '일정' },
  { id: 'e7', prompt: 'traditional', answer: '전통적인' },
  { id: 'e8', prompt: 'experience', answer: '경험' },
  { id: 'e9', prompt: 'celebrate', answer: '축하하다' },
  { id: 'e10', prompt: 'creative', answer: '창의적인' },
  { id: 'e11', prompt: 'protect', answer: '보호하다' },
  { id: 'e12', prompt: 'hobby', answer: '취미' },
  { id: 'e13', prompt: 'neighborhood', answer: '이웃' },
  { id: 'e14', prompt: 'explain', answer: '설명하다' },
  { id: 'e15', prompt: 'curious', answer: '호기심이 많은' },
  { id: 'e16', prompt: 'prepare', answer: '준비하다' },
];

const EASY_SHAPES: ShapeId[] = [
  'circle',
  'triangle',
  'square',
  'star',
  'diamond',
  'hexagon',
];

const NORMAL_SHAPES: ShapeId[] = [
  ...EASY_SHAPES,
  'pentagon',
  'octagram',
];

export const MODE_CONFIG: Record<GameMode, { label: string }> = {
  shapes: { label: '도형' },
  math: { label: '수학' },
  english: { label: '영어' },
};

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { label: string; cardCount: number; pairCount: number; shapes: ShapeId[] }
> = {
  easy: {
    label: '쉬움 (12장)',
    cardCount: 12,
    pairCount: 6,
    shapes: EASY_SHAPES,
  },
  normal: {
    label: '보통 (16장)',
    cardCount: 16,
    pairCount: 8,
    shapes: NORMAL_SHAPES,
  },
};

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createShuffledDeck(
  mode: GameMode,
  difficulty: Difficulty,
  roundSeed: number,
): CardItem[] {
  const { pairCount, shapes } = DIFFICULTY_CONFIG[difficulty];

  if (mode === 'shapes') {
    const pairedShapes = [...shapes, ...shapes];
    const shuffled = shuffleArray(pairedShapes);

    return shuffled.map((shapeId, index) => {
      const meta = SHAPE_CATALOG[shapeId];
      return {
        id: `${mode}-${difficulty}-${roundSeed}-${index}-${shapeId}`,
        mode,
        pairKey: shapeId,
        side: 'shape',
        shapeId,
        displayText: meta.label,
        matchColor: meta.color,
        matchGlowColor: meta.glowColor,
        matchSurfaceTint: meta.surfaceTint,
        isFlipped: false,
        isMatched: false,
      };
    });
  }

  const pool = mode === 'math' ? MATH_POOL : ENGLISH_POOL;
  const selectedPairs = shuffleArray(pool).slice(0, pairCount);
  const rolePrompt = mode === 'math' ? '문제' : '영어';
  const roleAnswer = mode === 'math' ? '정답' : '뜻';

  const unshuffledCards: Omit<CardItem, 'id'>[] = [];
  selectedPairs.forEach((pair, pairIndex) => {
    const palette = PAIR_PALETTE[pairIndex % PAIR_PALETTE.length];

    unshuffledCards.push({
      mode,
      pairKey: pair.id,
      side: 'prompt',
      displayText: pair.prompt,
      roleLabel: rolePrompt,
      matchColor: palette.color,
      matchGlowColor: palette.glowColor,
      matchSurfaceTint: palette.surfaceTint,
      isFlipped: false,
      isMatched: false,
    });

    unshuffledCards.push({
      mode,
      pairKey: pair.id,
      side: 'answer',
      displayText: pair.answer,
      roleLabel: roleAnswer,
      matchColor: palette.color,
      matchGlowColor: palette.glowColor,
      matchSurfaceTint: palette.surfaceTint,
      isFlipped: false,
      isMatched: false,
    });
  });

  return shuffleArray(unshuffledCards).map((card, index) => ({
    ...card,
    id: `${mode}-${difficulty}-${roundSeed}-${index}-${card.pairKey}-${card.side}`,
  }));
}
