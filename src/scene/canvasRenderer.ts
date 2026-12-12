import { FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS } from './asciiPalette';
import type { AsciiCell, GridMetrics, SceneData, Snowflake } from '../shared/types';


const MONOSPACE_STACK = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function isAnimatedCell ( cell: AsciiCell ) : boolean {
  return cell.kind === 'light' || cell.kind === 'star' || cell.kind === 'sky';
}

function drawCell (
  ctx: CanvasRenderingContext2D, cell: AsciiCell, row: number, col: number,
  metrics: GridMetrics, alphaOverride?: number, colorOverride?: string
) : void {
  const x = metrics.offsetX + ( col + 0.5 ) * metrics.cellWidth;
  const y = metrics.offsetY + ( row + 0.5 ) * metrics.cellHeight;
  const weight = cell.bold ? '700' : '400';

  ctx.save();
  ctx.font = `${ weight } ${ metrics.fontSize }px ${ MONOSPACE_STACK }`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = Math.max( 0, Math.min( 1, alphaOverride ?? cell.alpha ) );
  ctx.fillStyle = colorOverride ?? cell.color;

  if ( cell.glowColor && cell.glowRadius ) {
    ctx.shadowColor = cell.glowColor;
    ctx.shadowBlur = cell.glowRadius;
  }

  ctx.fillText( cell.char, x, y );
  ctx.restore();
}
