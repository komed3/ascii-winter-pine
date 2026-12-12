import type { Prng } from '../shared/types';
import { ASCII_CHARS, FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS, ORNAMENT_REDS, PINE_GREENS } from './asciiPalette';
import type { AsciiCell, GridMetrics, TreeBounds } from '../shared/types';


interface TreeGenerationResult {
  grid: ( AsciiCell | null )[][];
  bounds: TreeBounds;
}
