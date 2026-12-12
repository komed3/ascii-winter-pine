import { ASCII_CHARS, LANDSCAPE_COLORS } from './asciiPalette';
import type { AsciiCell, GridMetrics, TreeBounds, Prng } from '../shared/types';


function createEmptyGrid ( rows: number, cols: number ) : ( AsciiCell | null )[][] {
  return Array.from( { length: rows }, () => Array< AsciiCell | null >( cols ).fill( null ) );
}

function setCell ( grid: ( AsciiCell | null )[][], row: number, col: number, cell: AsciiCell ) : void {
  if ( row >= 0 && row < grid.length && col >= 0 && col < grid[ 0 ].length) grid[ row ][ col ] = cell;
}
