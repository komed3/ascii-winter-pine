/** Utils */

export interface Prng {
  next: () => number;
  range: ( min: number, max: number ) => number;
  int: ( min: number, maxInclusive: number ) => number;
  chance: ( probability: number ) => boolean;
  pick: < T > ( items: readonly T[] ) => T;
  fbm1D: ( x: number, seedOffset: number, octaves?: number ) => number;
}


/** Scene */

export type CellKind =
  | 'sky' | 'moon' | 'mountain' | 'distantTree' | 'hill' | 'groundSnow'
  | 'trunk' | 'needle' | 'ornament' | 'light' | 'star' | 'gift';

export interface AsciiCell {
  char: string;
  color: string;
  alpha: number;
  bold?: boolean;
  glowColor?: string;
  glowRadius?: number;
  kind: CellKind;
  phase?: number;
  twinkleSpeed?: number;
  lightIndex?: number;
}

export interface GridMetrics {
  cols: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  fontSize: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

export interface TreeBounds {
  centerCol: number;
  topRow: number;
  baseRow: number;
  trunkBottomRow: number;
  maxRadiusCols: number;
}

export interface Snowflake {
  x: number;
  y: number;
  char: string;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  fontScale: number;
}

export interface SceneData {
  seed: string;
  metrics: GridMetrics;
  landscapeGrid: ( AsciiCell | null )[][];
  treeGrid: ( AsciiCell | null )[][];
  treeBounds: TreeBounds;
  snowflakes: Snowflake[];
}
