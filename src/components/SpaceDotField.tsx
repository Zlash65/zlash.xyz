import { useCallback, useEffect, useRef, useState } from "react";

const FONT_PATTERNS: Record<string, number[][]> = {
  A: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  B: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  C: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  D: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  E: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  F: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
  ],
  G: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  H: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  I: [
    [1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  J: [
    [0, 0, 1, 1, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 0, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [0, 1, 1, 0, 0],
  ],
  K: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 1, 0],
    [1, 0, 1, 0, 0],
    [1, 1, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  L: [
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  M: [
    [1, 0, 0, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  N: [
    [1, 0, 0, 0, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  O: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  P: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
  ],
  Q: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 0, 1, 0],
    [0, 1, 1, 0, 1],
  ],
  R: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  S: [
    [0, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  T: [
    [1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  U: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  V: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  W: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1],
  ],
  X: [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  Y: [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  "8": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  " ": [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ],
};

const TECH_WORDS = [
  "PYTHON",
  "FASTAPI",
  "DJANGO",
  "DOCKER",
  "AWS",
  "TERRAFORM",
  "REACT",
  "NODE",
  "POSTGRES",
  "REDIS",
  "K8S",
  "LANGCHAIN",
  "RAG",
  "MCP",
  "BEDROCK",
  "CLAUDE",
  "GPT",
  "OPENAI",
  "DEVOPS",
  "CI CD",
  "GIT",
  "NGINX",
  "LINUX",
  "BASH",
  "QDRANT",
  "DAGSTER",
  "GROQ",
  "STREAMLIT",
  "N8N",
  "API",
];

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface DotState {
  x: number;
  y: number;
  targetOpacity: number;
  currentOpacity: number;
  color: string;
  targetColor: string;
}

interface WordPlacement {
  word: string;
  col: number;
  row: number;
  colorIndex: number;
}

const NEON_COLORS = [
  "96, 165, 250",
  "56, 189, 248",
  "34, 211, 238",
  "45, 212, 191",
  "129, 140, 248",
];

const DOT_BASE_COLOR = "15, 23, 42";
const DOT_BASE_OPACITY = 0.64;
const DOT_HIGHLIGHT_OPACITY = 0.5;
const DOT_GLOW_THRESHOLD = 0.3;
const DOT_SPACING = 18;
const DOT_RADIUS = 1.15;
const CHAR_WIDTH = 5;
const CHAR_HEIGHT = 7;
const CHAR_SPACING = 1;
const PLACEMENT_PADDING = 2;
const MAX_PLACEMENT_ATTEMPTS = 50;
const FRAME_INTERVAL = 1000 / 30;

interface Dimensions {
  width: number;
  height: number;
}

const getGridSize = ({ width, height }: Dimensions) => ({
  cols: Math.ceil(width / DOT_SPACING),
  rows: Math.ceil(height / DOT_SPACING),
});

const createOccupancyMap = (rows: number, cols: number): boolean[][] =>
  Array.from({ length: rows }, () => Array(cols).fill(false));

const getTextDimensions = (word: string) => ({
  width: word.length * (CHAR_WIDTH + CHAR_SPACING),
  height: CHAR_HEIGHT,
});

const getPaddedBounds = (
  row: number,
  col: number,
  width: number,
  height: number,
  rows: number,
  cols: number,
) => ({
  startRow: Math.max(0, row - PLACEMENT_PADDING),
  endRow: Math.min(rows, row + height + PLACEMENT_PADDING),
  startCol: Math.max(0, col - PLACEMENT_PADDING),
  endCol: Math.min(cols, col + width + PLACEMENT_PADDING),
});

const forEachPaddedCell = (
  row: number,
  col: number,
  width: number,
  height: number,
  rows: number,
  cols: number,
  visit: (r: number, c: number) => void,
) => {
  const { startRow, endRow, startCol, endCol } = getPaddedBounds(
    row,
    col,
    width,
    height,
    rows,
    cols,
  );

  for (let r = startRow; r < endRow; r++) {
    for (let c = startCol; c < endCol; c++) {
      visit(r, c);
    }
  }
};

const canPlaceWord = (
  occupied: boolean[][],
  row: number,
  col: number,
  width: number,
  height: number,
  rows: number,
  cols: number,
) => {
  let canPlace = true;
  forEachPaddedCell(row, col, width, height, rows, cols, (r, c) => {
    if (occupied[r][c]) canPlace = false;
  });
  return canPlace;
};

const markWordArea = (
  occupied: boolean[][],
  row: number,
  col: number,
  width: number,
  height: number,
  rows: number,
  cols: number,
) => {
  forEachPaddedCell(row, col, width, height, rows, cols, (r, c) => {
    occupied[r][c] = true;
  });
};

const getRandomPlacementPoint = (
  cols: number,
  rows: number,
  textWidth: number,
  textHeight: number,
) => ({
  col:
    Math.floor(Math.random() * (cols - textWidth - PLACEMENT_PADDING * 2)) +
    PLACEMENT_PADDING,
  row:
    Math.floor(Math.random() * (rows - textHeight - PLACEMENT_PADDING * 2)) +
    PLACEMENT_PADDING,
});

const canFitWord = (
  width: number,
  height: number,
  rows: number,
  cols: number,
) =>
  width + PLACEMENT_PADDING * 2 < cols && height + PLACEMENT_PADDING * 2 < rows;

const findPlacementPoint = (
  word: string,
  occupied: boolean[][],
  rows: number,
  cols: number,
) => {
  const { width, height } = getTextDimensions(word);
  if (!canFitWord(width, height, rows, cols)) return null;

  for (let attempts = 0; attempts < MAX_PLACEMENT_ATTEMPTS; attempts++) {
    const point = getRandomPlacementPoint(cols, rows, width, height);
    if (
      canPlaceWord(occupied, point.row, point.col, width, height, rows, cols)
    ) {
      markWordArea(occupied, point.row, point.col, width, height, rows, cols);
      return point;
    }
  }

  return null;
};

const getPlacementWords = (width: number) => {
  const isMobile = width < 768;
  const wordPool = isMobile
    ? TECH_WORDS.filter((word) => word.length <= 6)
    : TECH_WORDS;
  const maxWords = isMobile ? 6 : 18;

  return [...wordPool].sort(() => Math.random() - 0.5).slice(0, maxWords);
};

const createWordPlacement = (
  word: string,
  occupied: boolean[][],
  rows: number,
  cols: number,
): WordPlacement | null => {
  const point = findPlacementPoint(word, occupied, rows, cols);
  return point
    ? {
        word,
        ...point,
        colorIndex: Math.floor(Math.random() * NEON_COLORS.length),
      }
    : null;
};

const getStarColor = () => {
  const colorChoice = Math.random();
  if (colorChoice > 0.85) return "30, 64, 175";
  if (colorChoice > 0.7) return "67, 56, 202";
  return "71, 85, 105";
};

const createStars = ({ width, height }: Dimensions): Star[] =>
  Array.from({ length: Math.floor((width * height) / 10000) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + 0.3,
    opacity: Math.random() * 0.14 + 0.08,
    twinkleSpeed: Math.random() * 0.015 + 0.005,
    twinkleOffset: Math.random() * Math.PI * 2,
    color: getStarColor(),
  }));

const createDots = (dimensions: Dimensions): DotState[] => {
  const { cols, rows } = getGridSize(dimensions);
  return Array.from({ length: rows * cols }, (_, index) => {
    const x = index % cols;
    const y = Math.floor(index / cols);

    return {
      x: x * DOT_SPACING + DOT_SPACING / 2,
      y: y * DOT_SPACING + DOT_SPACING / 2,
      targetOpacity: DOT_BASE_OPACITY,
      currentOpacity: DOT_BASE_OPACITY,
      color: DOT_BASE_COLOR,
      targetColor: DOT_BASE_COLOR,
    };
  });
};

const appendCharPattern = (pattern: boolean[][], char: string) => {
  const charPattern = FONT_PATTERNS[char] ?? FONT_PATTERNS[" "];
  for (let row = 0; row < CHAR_HEIGHT; row++) {
    pattern[row].push(...charPattern[row].map((value) => value === 1));
    pattern[row].push(...Array(CHAR_SPACING).fill(false));
  }
};

const resetDotTargets = (dots: DotState[]) => {
  for (const dot of dots) {
    dot.targetOpacity = DOT_BASE_OPACITY;
    dot.targetColor = DOT_BASE_COLOR;
  }
};

const setHighlightedDot = (dots: DotState[], index: number, color: string) => {
  const dot = dots[index];
  if (!dot) return;

  dot.targetOpacity = DOT_HIGHLIGHT_OPACITY;
  dot.targetColor = color;
};

const applyWordPattern = (
  dots: DotState[],
  cols: number,
  placement: WordPlacement,
  textPattern: boolean[][],
) => {
  const color = NEON_COLORS[placement.colorIndex];

  for (let textRow = 0; textRow < CHAR_HEIGHT; textRow++) {
    for (let textCol = 0; textCol < textPattern[0].length; textCol++) {
      if (!textPattern[textRow][textCol]) continue;

      const col = placement.col + textCol;
      const row = placement.row + textRow;
      setHighlightedDot(dots, row * cols + col, color);
    }
  }
};

const getNextFrameTime = (currentTime: number, lastFrameTime: number) => {
  const elapsed = currentTime - lastFrameTime;
  return elapsed < FRAME_INTERVAL
    ? null
    : currentTime - (elapsed % FRAME_INTERVAL);
};

const drawStar = (
  ctx: CanvasRenderingContext2D,
  star: Star,
  time: number,
  reducedMotion: boolean,
) => {
  const twinkle = reducedMotion
    ? 0.75
    : Math.sin(time * star.twinkleSpeed * 60 + star.twinkleOffset) * 0.3 + 0.7;
  const alpha = star.opacity * twinkle;

  ctx.beginPath();
  ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
  ctx.fill();

  if (star.radius <= 1.2) return;

  ctx.beginPath();
  ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${star.color}, ${alpha * 0.04})`;
  ctx.fill();
};

const updateDot = (dot: DotState) => {
  const diff = dot.targetOpacity - dot.currentOpacity;
  dot.currentOpacity += diff * 0.06;
  if (dot.currentOpacity > DOT_GLOW_THRESHOLD) dot.color = dot.targetColor;
};

const setDotShadow = (
  ctx: CanvasRenderingContext2D,
  dot: DotState,
  finalOpacity: number,
) => {
  if (dot.currentOpacity <= DOT_GLOW_THRESHOLD) {
    ctx.shadowBlur = 0;
    return;
  }

  ctx.shadowBlur = 1;
  ctx.shadowColor = `rgba(${dot.color}, ${finalOpacity * 0.08})`;
};

const drawDot = (
  ctx: CanvasRenderingContext2D,
  dot: DotState,
  transition: number,
) => {
  updateDot(dot);

  const finalOpacity = dot.currentOpacity * transition;
  setDotShadow(ctx, dot, finalOpacity);

  ctx.beginPath();
  ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${dot.color}, ${finalOpacity})`;
  ctx.fill();
};

const drawFrame = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  stars: Star[],
  dots: DotState[],
  time: number,
  transition: number,
  reducedMotion: boolean,
) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const star of stars) {
    drawStar(ctx, star, time, reducedMotion);
  }

  for (const dot of dots) {
    drawDot(ctx, dot, transition);
  }

  ctx.shadowBlur = 0;
};

const advanceTransition = (current: number, isInitialized: boolean) =>
  isInitialized ? Math.min(1, current + 0.015) : current;

const SpaceDotField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const dotsRef = useRef<DotState[]>([]);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [wordPlacements, setWordPlacements] = useState<WordPlacement[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const transitionRef = useRef(0);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const updateDimensions = () => {
      setDimensions((prev) => {
        const next = {
          width: window.innerWidth,
          height: window.innerHeight,
        };
        if (prev.width === next.width && prev.height === next.height) {
          return prev;
        }
        return next;
      });
    };

    const onResize = () => {
      if (timeoutId !== null) clearTimeout(timeoutId);
      timeoutId = setTimeout(updateDimensions, 120);
    };

    updateDimensions();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialized(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const getTextPattern = useCallback((text: string): boolean[][] => {
    const pattern: boolean[][] = Array(CHAR_HEIGHT)
      .fill(null)
      .map(() => []);
    for (const char of text.toUpperCase()) {
      appendCharPattern(pattern, char);
    }
    return pattern;
  }, []);

  const generatePlacements = useCallback(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return [];

    const { cols, rows } = getGridSize(dimensions);
    const occupied = createOccupancyMap(rows, cols);

    return getPlacementWords(dimensions.width).reduce<WordPlacement[]>(
      (placements, word) => {
        const placement = createWordPlacement(word, occupied, rows, cols);
        return placement ? [...placements, placement] : placements;
      },
      [],
    );
  }, [dimensions]);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    starsRef.current = createStars(dimensions);
    dotsRef.current = createDots(dimensions);
  }, [dimensions]);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const { cols } = getGridSize(dimensions);
    const dots = dotsRef.current;

    resetDotTargets(dots);

    for (const placement of wordPlacements) {
      const textPattern = getTextPattern(placement.word);
      applyWordPattern(dots, cols, placement, textPattern);
    }
  }, [dimensions, wordPlacements, getTextPattern]);

  useEffect(() => {
    if (dimensions.width === 0 || !isInitialized || reducedMotion) return;

    setWordPlacements(generatePlacements());

    const interval = setInterval(() => {
      setWordPlacements(generatePlacements());
    }, 6000);

    return () => clearInterval(interval);
  }, [dimensions, generatePlacements, isInitialized, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let lastFrameTime = 0;
    const animate = (currentTime: number) => {
      animationRef.current = requestAnimationFrame(animate);

      if (document.hidden) return;

      const nextFrameTime = getNextFrameTime(currentTime, lastFrameTime);
      if (nextFrameTime === null) return;
      lastFrameTime = nextFrameTime;

      time += 0.016;
      transitionRef.current = advanceTransition(
        transitionRef.current,
        isInitialized,
      );
      drawFrame(
        ctx,
        canvas,
        starsRef.current,
        dotsRef.current,
        time,
        transitionRef.current,
        reducedMotion,
      );
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInitialized, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      width={dimensions.width}
      height={dimensions.height}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "transparent" }}
    />
  );
};

export default SpaceDotField;
