import { FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS } from '@/src/scene/asciiPalette';
import type { AsciiCell, GridMetrics, SceneData, Snowflake } from '@/src/shared/types';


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

function drawAtmosphereBackground ( ctx: CanvasRenderingContext2D, scene: SceneData ) : void {
  const { width, height, offsetX, offsetY, cellWidth, cellHeight } = scene.metrics;
  const { centerCol, topRow, baseRow, trunkBottomRow, maxRadiusCols } = scene.treeBounds;

  // Deep alpine night sky gradient
  const skyGrad = ctx.createLinearGradient( 0, 0, 0, height );
  skyGrad.addColorStop( 0, LANDSCAPE_COLORS.skyBgTop );
  skyGrad.addColorStop( 0.58, LANDSCAPE_COLORS.skyBgMid );
  skyGrad.addColorStop( 1, LANDSCAPE_COLORS.skyBgHorizon );
  ctx.fillStyle = skyGrad;
  ctx.fillRect( 0, 0, width, height );

  // Subtle emerald & warm golden aura centered behind the tree
  const treeCenterX = offsetX + ( centerCol + 0.5 ) * cellWidth;
  const treeCenterY = offsetY + ( ( topRow + baseRow ) * 0.52 ) * cellHeight;
  const auraRadius = Math.max( width, height ) * 0.38;

  const treeAura = ctx.createRadialGradient(
    treeCenterX, treeCenterY, auraRadius * 0.05, treeCenterX, treeCenterY, auraRadius
  );

  treeAura.addColorStop( 0, 'rgba(16, 185, 129, 0.12)' );
  treeAura.addColorStop( 0.45, 'rgba(6, 78, 59, 0.06)' );
  treeAura.addColorStop( 1, 'rgba(5, 10, 20, 0)' );
  ctx.fillStyle = treeAura;
  ctx.fillRect( 0, 0, width, height );

  // Warm ground snow reflection directly beneath the tree
  const baseGlowY = offsetY + ( trunkBottomRow + 0.5 ) * cellHeight;
  const baseGlowRadius = Math.max( 80, maxRadiusCols * cellWidth * 1.35 );

  const groundGlow = ctx.createRadialGradient(
    treeCenterX, baseGlowY, 4, treeCenterX, baseGlowY, baseGlowRadius
  );

  groundGlow.addColorStop( 0, 'rgba(250, 204, 21, 0.09)' );
  groundGlow.addColorStop( 0.5, 'rgba(16, 185, 129, 0.05)' );
  groundGlow.addColorStop( 1, 'rgba(16, 29, 51, 0)' );
  ctx.fillStyle = groundGlow;
  ctx.fillRect(0, 0, width, height);
}


/** Creates a 2D grid of nulls to represent an empty ASCII scene. */
export function createEmptyGrid ( rows: number, cols: number ) : ( AsciiCell | null )[][] {
  return Array.from( { length: rows }, () => Array< AsciiCell | null >( cols ).fill( null ) );
}


/** Safely sets a cell in the grid if the row/col is within bounds. */
export function setCell ( grid: ( AsciiCell | null )[][], row: number, col: number, cell: AsciiCell ) : void {
  if ( row >= 0 && row < grid.length && col >= 0 && col < grid[ 0 ].length ) grid[ row ][ col ] = cell;
}


/**
 * Caches static sky/landscape/pine layers into an offscreen high-DPI canvas
 * so animation frames stay smooth at 60fps.
 */
export class SceneCanvasRenderer {
  private staticLayer: HTMLCanvasElement;
  private animatedCells: Array< { row: number; col: number; cell: AsciiCell } > = [];
  private cachedDpr = 1;
  private cachedWidth = 0;
  private cachedHeight = 0;

  public constructor () {
    this.staticLayer = document.createElement( 'canvas' );
  }

  public prepare ( scene: SceneData, dpr: number ) : void {
    const { width, height, rows, cols } = scene.metrics;
    this.cachedDpr = dpr;
    this.cachedWidth = width;
    this.cachedHeight = height;

    this.staticLayer.width = Math.max( 1, Math.round( width * dpr ) );
    this.staticLayer.height = Math.max( 1, Math.round( height * dpr ) );

    const ctx = this.staticLayer.getContext( '2d' );
    if ( ! ctx ) return;

    ctx.setTransform( dpr, 0, 0, dpr, 0, 0 );
    drawAtmosphereBackground( ctx, scene );

    this.animatedCells = [];

    for ( let r = 0; r < rows; r++ ) for ( let c = 0; c < cols; c++ ) {
      const treeCell = scene.treeGrid[ r ]?.[ c ] ?? null;
      const landscapeCell = scene.landscapeGrid[ r ]?.[ c ] ?? null;

      if ( treeCell ) {
        if ( isAnimatedCell( treeCell ) ) this.animatedCells.push( { row: r, col: c, cell: treeCell } );
        else drawCell( ctx, treeCell, r, c, scene.metrics );
      } else if ( landscapeCell ) {
        if ( isAnimatedCell( landscapeCell ) ) this.animatedCells.push( { row: r, col: c, cell: landscapeCell } );
        else drawCell( ctx, landscapeCell, r, c, scene.metrics );
      }
    }
  }

  public renderFrame ( targetCanvas: HTMLCanvasElement, scene: SceneData, elapsedSec: number, snowflakes: Snowflake[] ) : void {
    const ctx = targetCanvas.getContext( '2d' );
    if ( ! ctx ) return;

    const { width, height, fontSize } = scene.metrics;
    const dpr = this.cachedDpr;

    const expectedW = Math.max( 1, Math.round( width * dpr ) );
    const expectedH = Math.max( 1, Math.round( height * dpr ) );

    if ( targetCanvas.width !== expectedW || targetCanvas.height !== expectedH )
      targetCanvas.width = expectedW, targetCanvas.height = expectedH;

    ctx.setTransform( 1, 0, 0, 1, 0, 0 );
    ctx.clearRect( 0, 0, expectedW, expectedH );

    // Draw cached static background, hills, mountains, pine branches, ornaments, trunk, gifts
    if ( this.cachedWidth === width && this.cachedHeight === height ) ctx.drawImage( this.staticLayer, 0, 0 );
    ctx.setTransform( dpr, 0, 0, dpr, 0, 0 );

    // Draw animated twinkling sky stars, colorful fairy lights, and glowing star topper
    for ( const item of this.animatedCells ) {
      const { row, col, cell } = item, phase = cell.phase ?? 0, speed = cell.twinkleSpeed ?? 1.8;
      const pulse = 0.5 + 0.5 * Math.sin( elapsedSec * speed + phase );

      if ( cell.kind === 'sky' ) {
        const alpha = cell.alpha * ( 0.45 + 0.55 * pulse );
        drawCell( ctx, cell, row, col, scene.metrics, alpha );
      } else if ( cell.kind === 'star' ) {
        const alpha = cell.alpha * ( 0.76 + 0.24 * pulse );
        drawCell( ctx, cell, row, col, scene.metrics, alpha );
      } else if ( cell.kind === 'light' ) {
        const alpha = 0.48 + 0.52 * pulse, baseIdx = cell.lightIndex ?? 0;
        const colorIdx = Math.floor( elapsedSec * 0.45 + phase ) % FAIRY_LIGHT_COLORS.length;
        const activeColor = pulse > 0.25 ? cell.color : FAIRY_LIGHT_COLORS[ ( baseIdx + colorIdx ) % FAIRY_LIGHT_COLORS.length ];
        const glowRadius = pulse > 0.5 ? 11 : 5;

        drawCell( ctx, { ...cell, glowColor: activeColor, glowRadius }, row, col, scene.metrics, alpha, activeColor );
      }
    }

    // Draw falling ASCII snowflakes across the scene
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = LANDSCAPE_COLORS.snowFlake;

    for ( const flake of snowflakes ) {
      const size = Math.max( 8, Math.round( fontSize * flake.fontScale ) );
      ctx.font = `400 ${ size }px ${ MONOSPACE_STACK }`;
      ctx.globalAlpha = flake.alpha;
      ctx.fillText( flake.char, flake.x, flake.y );
    }

    ctx.restore();
  }
}
