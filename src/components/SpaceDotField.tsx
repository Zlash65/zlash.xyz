import React, { useEffect, useRef, useState, useCallback } from "react";

// 5x7 bitmap font patterns for tech keywords
const FONT_PATTERNS: Record<string, number[][]> = {
  A: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  B: [[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0]],
  C: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,1],[0,1,1,1,0]],
  D: [[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0]],
  E: [[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]],
  F: [[1,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0]],
  G: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,0],[1,0,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  H: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  I: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1]],
  J: [[0,0,1,1,1],[0,0,0,1,0],[0,0,0,1,0],[0,0,0,1,0],[1,0,0,1,0],[1,0,0,1,0],[0,1,1,0,0]],
  K: [[1,0,0,0,1],[1,0,0,1,0],[1,0,1,0,0],[1,1,0,0,0],[1,0,1,0,0],[1,0,0,1,0],[1,0,0,0,1]],
  L: [[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0],[1,1,1,1,1]],
  M: [[1,0,0,0,1],[1,1,0,1,1],[1,0,1,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  N: [[1,0,0,0,1],[1,1,0,0,1],[1,0,1,0,1],[1,0,0,1,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]],
  O: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  P: [[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,0,0,0],[1,0,0,0,0],[1,0,0,0,0]],
  Q: [[0,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,1,0],[0,1,1,0,1]],
  R: [[1,1,1,1,0],[1,0,0,0,1],[1,0,0,0,1],[1,1,1,1,0],[1,0,1,0,0],[1,0,0,1,0],[1,0,0,0,1]],
  S: [[0,1,1,1,1],[1,0,0,0,0],[1,0,0,0,0],[0,1,1,1,0],[0,0,0,0,1],[0,0,0,0,1],[1,1,1,1,0]],
  T: [[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  U: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,1,1,0]],
  V: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[0,1,0,1,0],[0,1,0,1,0],[0,0,1,0,0]],
  W: [[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,1,0,1],[1,1,0,1,1],[1,0,0,0,1]],
  X: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]],
  Y: [[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],
  Z: [[1,1,1,1,1],[0,0,0,0,1],[0,0,0,1,0],[0,0,1,0,0],[0,1,0,0,0],[1,0,0,0,0],[1,1,1,1,1]],
  ' ': [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],
  '.': [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,1,0,0]],
  '+': [[0,0,0,0,0],[0,0,1,0,0],[0,0,1,0,0],[1,1,1,1,1],[0,0,1,0,0],[0,0,1,0,0],[0,0,0,0,0]],
};

// Tech words relevant to your stack
const TECH_WORDS = [
  'PYTHON', 'FASTAPI', 'DJANGO', 'DOCKER', 'AWS', 'TERRAFORM',
  'REACT', 'NODE', 'POSTGRES', 'REDIS', 'K8S', 'LANGCHAIN',
  'RAG', 'MCP', 'BEDROCK', 'CLAUDE', 'GPT', 'OPENAI',
  'DEVOPS', 'CI CD', 'GIT', 'NGINX', 'LINUX', 'BASH',
  'QDRANT', 'DAGSTER', 'GROQ', 'STREAMLIT', 'N8N', 'API',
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

// Neon space theme colors
const NEON_COLORS = [
  '59, 130, 246',   // neon-blue
  '139, 92, 246',   // neon-purple
  '236, 72, 153',   // neon-pink
  '6, 182, 212',    // neon-cyan
  '16, 185, 129',   // neon-green
];

const SpaceDotField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const dotsRef = useRef<DotState[]>([]);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [wordPlacements, setWordPlacements] = useState<WordPlacement[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const transitionRef = useRef(0);

  const DOT_SPACING = 18;
  const DOT_RADIUS = 1.2;
  const CHAR_WIDTH = 5;
  const CHAR_HEIGHT = 7;
  const CHAR_SPACING = 1;

  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Initialize after delay
  useEffect(() => {
    const timer = setTimeout(() => setIsInitialized(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Convert text to dot pattern
  const getTextPattern = useCallback((text: string): boolean[][] => {
    const pattern: boolean[][] = Array(CHAR_HEIGHT).fill(null).map(() => []);
    for (const char of text.toUpperCase()) {
      const charPattern = FONT_PATTERNS[char] || FONT_PATTERNS[' '];
      for (let row = 0; row < CHAR_HEIGHT; row++) {
        pattern[row].push(...charPattern[row].map(v => v === 1));
        for (let s = 0; s < CHAR_SPACING; s++) {
          pattern[row].push(false);
        }
      }
    }
    return pattern;
  }, []);

  // Generate word placements
  const generatePlacements = useCallback(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return [];

    const cols = Math.ceil(dimensions.width / DOT_SPACING);
    const rows = Math.ceil(dimensions.height / DOT_SPACING);
    const placements: WordPlacement[] = [];
    const occupied: boolean[][] = Array(rows).fill(null).map(() => Array(cols).fill(false));

    const isMobile = dimensions.width < 768;
    const maxWords = isMobile ? 6 : 18;

    let wordPool = [...TECH_WORDS];
    if (isMobile) {
      wordPool = wordPool.filter(w => w.length <= 6);
    }
    const shuffled = wordPool.sort(() => Math.random() - 0.5).slice(0, maxWords);

    for (const word of shuffled) {
      const textWidth = word.length * (CHAR_WIDTH + CHAR_SPACING);
      const textHeight = CHAR_HEIGHT;

      let placed = false;
      for (let attempts = 0; attempts < 50 && !placed; attempts++) {
        const col = Math.floor(Math.random() * (cols - textWidth - 4)) + 2;
        const row = Math.floor(Math.random() * (rows - textHeight - 4)) + 2;

        let canPlace = true;
        for (let r = row - 2; r < row + textHeight + 2 && canPlace; r++) {
          for (let c = col - 2; c < col + textWidth + 2 && canPlace; c++) {
            if (r >= 0 && r < rows && c >= 0 && c < cols && occupied[r][c]) {
              canPlace = false;
            }
          }
        }

        if (canPlace) {
          const colorIndex = Math.floor(Math.random() * NEON_COLORS.length);
          placements.push({ word, col, row, colorIndex });
          for (let r = row - 2; r < row + textHeight + 2; r++) {
            for (let c = col - 2; c < col + textWidth + 2; c++) {
              if (r >= 0 && r < rows && c >= 0 && c < cols) {
                occupied[r][c] = true;
              }
            }
          }
          placed = true;
        }
      }
    }

    return placements;
  }, [dimensions]);

  // Initialize stars and dots
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    // Create stars
    const numStars = Math.floor((dimensions.width * dimensions.height) / 10000);
    starsRef.current = [];
    for (let i = 0; i < numStars; i++) {
      const colorChoice = Math.random();
      let color = '255, 255, 255';
      if (colorChoice > 0.85) color = '59, 130, 246'; // blue
      else if (colorChoice > 0.7) color = '139, 92, 246'; // purple

      starsRef.current.push({
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        radius: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        color,
      });
    }

    // Create dots
    const cols = Math.ceil(dimensions.width / DOT_SPACING);
    const rows = Math.ceil(dimensions.height / DOT_SPACING);
    dotsRef.current = [];

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        dotsRef.current.push({
          x: x * DOT_SPACING + DOT_SPACING / 2,
          y: y * DOT_SPACING + DOT_SPACING / 2,
          targetOpacity: 0.08,
          currentOpacity: 0.08,
          color: '255, 255, 255',
          targetColor: '255, 255, 255',
        });
      }
    }
  }, [dimensions]);

  // Update dots with word patterns
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const cols = Math.ceil(dimensions.width / DOT_SPACING);

    // Reset all dots
    for (const dot of dotsRef.current) {
      dot.targetOpacity = 0.06;
      dot.targetColor = '255, 255, 255';
    }

    // Apply word patterns
    for (const placement of wordPlacements) {
      const textPattern = getTextPattern(placement.word);
      const color = NEON_COLORS[placement.colorIndex];

      for (let textRow = 0; textRow < CHAR_HEIGHT; textRow++) {
        for (let textCol = 0; textCol < textPattern[0].length; textCol++) {
          if (textPattern[textRow][textCol]) {
            const col = placement.col + textCol;
            const row = placement.row + textRow;
            const idx = row * cols + col;

            if (idx >= 0 && idx < dotsRef.current.length) {
              dotsRef.current[idx].targetOpacity = 0.85;
              dotsRef.current[idx].targetColor = color;
            }
          }
        }
      }
    }
  }, [dimensions, wordPlacements, getTextPattern]);

  // Regenerate placements periodically
  useEffect(() => {
    if (dimensions.width === 0 || !isInitialized) return;

    setWordPlacements(generatePlacements());

    const interval = setInterval(() => {
      setWordPlacements(generatePlacements());
    }, 6000);

    return () => clearInterval(interval);
  }, [dimensions, generatePlacements, isInitialized]);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;
    let lastFrameTime = 0;
    const frameInterval = 1000 / 30;

    const animate = (currentTime: number) => {
      animationRef.current = requestAnimationFrame(animate);

      const elapsed = currentTime - lastFrameTime;
      if (elapsed < frameInterval) return;
      lastFrameTime = currentTime - (elapsed % frameInterval);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      // Update transition
      if (isInitialized) {
        transitionRef.current = Math.min(1, transitionRef.current + 0.015);
      }
      const transition = transitionRef.current;

      // Draw stars with twinkling
      for (const star of starsRef.current) {
        const twinkle = Math.sin(time * star.twinkleSpeed * 60 + star.twinkleOffset) * 0.3 + 0.7;
        const alpha = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
        ctx.fill();

        // Glow for brighter stars
        if (star.radius > 1.2) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.color}, ${alpha * 0.15})`;
          ctx.fill();
        }
      }

      // Draw dot grid with tech words
      for (const dot of dotsRef.current) {
        // Smooth opacity transition
        const diff = dot.targetOpacity - dot.currentOpacity;
        dot.currentOpacity += diff * 0.06;

        // Smooth color transition
        if (dot.currentOpacity > 0.2) {
          dot.color = dot.targetColor;
        }

        const finalOpacity = dot.currentOpacity * transition;

        // Add subtle glow for highlighted dots
        if (dot.currentOpacity > 0.5) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(${dot.color}, ${finalOpacity * 0.6})`;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dot.color}, ${finalOpacity})`;
        ctx.fill();
      }

      ctx.shadowBlur = 0;
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInitialized]);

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
