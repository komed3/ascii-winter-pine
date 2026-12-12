import type { Prng } from '../shared/types';
import { ASCII_CHARS, FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS, ORNAMENT_REDS, PINE_GREENS } from './asciiPalette';
import type { AsciiCell, GridMetrics, TreeBounds } from '../shared/types';
import { createEmptyGrid } from './canvasRenderer';


interface TreeGenerationResult {
  grid: ( AsciiCell | null )[][];
  bounds: TreeBounds;
}


/**
 * Generates a procedural programmatic ASCII Christmas tree with tiered pine boughs,
 * multi-toned greens, red baubles, twinkling colorful lights, a star topper, and gifts.
 */
export function generateTree ( metrics: GridMetrics, prng: Prng ) : TreeGenerationResult {
  const { cols, rows } = metrics, grid = createEmptyGrid( rows, cols );

  // Center tree horizontally with slight seeded micro-offset
  const centerCol = Math.floor( cols * 0.5 ) + prng.int( -1, 1 );

  // Scale tree height cleanly for both portrait and landscape viewports
  const starMarginTop = Math.max( 3, Math.floor( rows * 0.08 ) );
  const groundMarginBottom = Math.max( 5, Math.floor( rows * 0.14 ) );
  const availableTreeHeight = Math.max( 20, rows - starMarginTop - groundMarginBottom );

  const trunkHeight = Math.max( 2, Math.min( 5, Math.round( availableTreeHeight * 0.1 ) ) );
  const foliageHeight = Math.max( 16, availableTreeHeight - trunkHeight - 2 );

  const starCenterRow = starMarginTop + 1, foliageTopRow = starCenterRow + 2;
  const foliageBottomRow = foliageTopRow + foliageHeight - 1;
  const trunkBottomRow = Math.min( rows - 3, foliageBottomRow + trunkHeight );

  // Constrain max width by both height aspect ratio and available viewport width
  const aspectIdealRadius = Math.round( foliageHeight * 0.62 );
  const maxAllowedRadius = Math.floor( cols * 0.36 );
  const maxRadiusCols = Math.max( 10, Math.min( aspectIdealRadius, maxAllowedRadius ) );

  // Seeded structural parameters for unique silhouettes per seed
  const tierCount = prng.int( 5, 7 );
  const flareFactor = prng.range( 0.18, 0.34 );
  const garlandSlope = prng.range( 0.28, 0.48 ) * ( prng.chance( 0.5 ) ? 1 : -1 );
  const garlandPhase = prng.range( 0, Math.PI * 2 );
  const garlandSpacing = prng.range( 3.6, 5.2 );
  const asymmetryBias = prng.range( -0.08, 0.08 );
  const branchNoiseOffset = prng.int( 10, 500 );

  // Track foliage coordinates for ornament and fairy-light placement
  const interiorCoords: Array< { row: number; col: number; normY: number; relX: number } > = [];
  const tipCoords: Array< { row: number; col: number } > = [];
}
