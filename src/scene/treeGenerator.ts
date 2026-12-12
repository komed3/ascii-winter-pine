import type { Prng } from '../shared/types';
import { ASCII_CHARS, FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS, ORNAMENT_REDS, PINE_GREENS } from './asciiPalette';
import type { AsciiCell, GridMetrics, TreeBounds } from '../shared/types';


interface TreeGenerationResult {
  grid: ( AsciiCell | null )[][];
  bounds: TreeBounds;
}


function createEmptyGrid ( rows: number, cols: number ) : ( AsciiCell | null )[][] {
  return Array.from( { length: rows }, () => Array< AsciiCell | null >( cols ).fill( null ) );
}

function setCell ( grid: ( AsciiCell | null )[][], row: number, col: number, cell: AsciiCell ) : void {
  if ( row >= 0 && row < grid.length && col >= 0 && col < grid[ 0 ].length ) grid[ row ][ col ] = cell;
}
