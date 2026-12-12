import { FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS } from './asciiPalette';
import type { AsciiCell, GridMetrics, SceneData, Snowflake } from '../shared/types';


const MONOSPACE_STACK = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function isAnimatedCell ( cell: AsciiCell ) : boolean {
  return cell.kind === 'light' || cell.kind === 'star' || cell.kind === 'sky';
}
