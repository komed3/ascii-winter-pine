import { ASCII_CHARS, LANDSCAPE_COLORS } from './asciiPalette';
import type { AsciiCell, GridMetrics, TreeBounds, Prng } from '../shared/types';


function createEmptyGrid ( rows: number, cols: number ) : ( AsciiCell | null )[][] {
  return Array.from( { length: rows }, () => Array< AsciiCell | null >( cols ).fill( null ) );
}

function setCell ( grid: ( AsciiCell | null )[][], row: number, col: number, cell: AsciiCell ) : void {
  if ( row >= 0 && row < grid.length && col >= 0 && col < grid[ 0 ].length) grid[ row ][ col ] = cell;
}


/**
 * Generates a subdued winter snow landscape (stars, moon, distant mountain peaks,
 * distant pine silhouettes, and rolling snowdrifts) so the centerpiece tree stands out.
 */
export function generateLandscape ( metrics: GridMetrics, treeBounds: TreeBounds, prng: Prng ) : ( AsciiCell | null )[][] {
  const { cols, rows } = metrics, grid = createEmptyGrid( rows, cols );

  const horizonRow = Math.min( rows - 4, treeBounds.trunkBottomRow );
  const mountainBaseRow = Math.max( 8, Math.floor( horizonRow * 0.72 ) );
  const noiseSeedA = prng.int( 1, 900 );
  const noiseSeedB = prng.int( 901, 1800 );
  const noiseSeedC = prng.int( 1801, 2700 );

  // Compute mountain ridge and rolling snow hill profiles
  const mountainRidgeRows: number[] = [];
  const backHillRows: number[] = [];
  const frontSnowRows: number[] = [];
}
