import { ASCII_CHARS, FAIRY_LIGHT_COLORS, LANDSCAPE_COLORS, ORNAMENT_REDS, PINE_GREENS } from '@/src/scene/asciiPalette';
import { createEmptyGrid, setCell } from '@/src/scene/canvasRenderer';
import type { AsciiCell, GridMetrics, Prng, TreeBounds } from '@/src/shared/types';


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

  // 1. Build tiered pine boughs
  for ( let r = foliageTopRow; r <= foliageBottomRow; r++ ) {
    const progress = ( r - foliageTopRow ) / Math.max( 1, foliageHeight - 1 ); // 0 at apex, 1 at bottom
    const tierScaled = progress * tierCount;
    const tierIndex = Math.min( tierCount - 1, Math.floor( tierScaled ) );
    const withinTier = tierScaled - tierIndex; // 0 at top of tier, 1 at bottom of tier

    // Base conical silhouette + layered tier flares
    const baseEnvelope = Math.pow( progress, 0.88 ) * maxRadiusCols;
    const tierFlare = Math.pow( withinTier, 1.15 ) * ( maxRadiusCols * flareFactor * ( 0.45 + 0.55 * progress ) );
    const tierIndent = withinTier < 0.14 && tierIndex > 0 ? ( 0.14 - withinTier ) * 4.5 : 0;
    const rawRadius = Math.max( 0.8, baseEnvelope * 0.78 + tierFlare - tierIndent );

    // Subtle organic left/right edge variation
    const leftJitter = ( prng.fbm1D( r * 0.45, branchNoiseOffset, 2 ) - 0.5 ) * 2.2;
    const rightJitter = ( prng.fbm1D( r * 0.45 + 71, branchNoiseOffset + 19, 2 ) - 0.5 ) * 2.2;

    const leftCol = Math.round( centerCol - rawRadius * ( 1 - asymmetryBias ) + leftJitter );
    const rightCol = Math.round( centerCol + rawRadius * ( 1 + asymmetryBias ) + rightJitter );
    const rowWidth = Math.max( 1, rightCol - leftCol );

    for ( let c = leftCol; c <= rightCol; c++ ) {
      const distFromCenter = c - centerCol;
      const edgeDist = Math.min( c - leftCol, rightCol - c );
      const normX = Math.abs( distFromCenter ) / Math.max( 1, rowWidth * 0.5 );

      // Leave occasional tiny air gaps near outer bough tips for natural branch separation
      if ( edgeDist === 0 && withinTier > 0.72 && prng.chance( 0.22 ) ) continue;

      // Select programmatic ASCII character based on position within the bough
      let char: string;

      if ( r === foliageTopRow && Math.abs( distFromCenter ) <= 1 ) {
        char = distFromCenter === 0 ? '^' : distFromCenter < 0 ? '/' : '\\';
      } else if ( c === leftCol ) {
        char = withinTier > 0.78 ? prng.pick( ASCII_CHARS.pineTip ) : prng.pick( ASCII_CHARS.pineEdgeLeft );
        tipCoords.push( { row: r, col: c } );
      } else if ( c === rightCol ) {
        char = withinTier > 0.78 ? prng.pick( ASCII_CHARS.pineTip ) : prng.pick( ASCII_CHARS.pineEdgeRight );
        tipCoords.push( { row: r, col: c } );
      } else if ( withinTier > 0.88 && prng.chance( 0.55 ) ) {
        char = prng.pick( ASCII_CHARS.pineTip );
      } else if ( normX < 0.58 ) {
        char = prng.pick( ASCII_CHARS.pineCore );
      } else {
        char = prng.pick( ASCII_CHARS.pineMid );
      }

      // Multi-tone green shading: darker inside/underneath each tier, brighter at outer frosted tips
      const shadeNoise = ( prng.next() - 0.5 ) * 1.4;
      const tierBrightness = withinTier * 2.4, radialBrightness = normX * 2.6;
      const depthScore = tierBrightness + radialBrightness + shadeNoise;
      const greenIdx = Math.max( 0, Math.min( PINE_GREENS.length - 1, Math.round( depthScore ) ) );

      setCell( grid, r, c, {
        char, color: PINE_GREENS[ greenIdx ], alpha: 0.94 + prng.range( -0.06, 0.06 ),
        bold: greenIdx >= 4 && prng.chance( 0.35 ), kind: 'needle'
      } );

      if ( edgeDist >= 1 && r > foliageTopRow + 1 ) interiorCoords.push( {
        row: r, col: c, normY: progress, relX: distFromCenter
      } );
    }
  }

  // 2. Place colorful twinkling fairy lights along programmatic garland curves + sparkles
  const occupiedDecor = new Set< string >();
  const isNearOccupied = ( r: number, c: number, minDist = 2 ) : boolean => {
    for ( let dr = -minDist; dr <= minDist; dr++ ) for ( let dc = -minDist; dc <= minDist; dc++ )
      if ( Math.abs( dr ) + Math.abs( dc ) <= minDist && occupiedDecor.has( `${ r + dr },${ c + dc }` ) )
        return true;
 
    return false;
  };

  for ( const pos of interiorCoords ) {
    const waveValue = Math.sin( ( pos.row - pos.relX * garlandSlope ) * ( ( Math.PI * 2 ) / garlandSpacing ) + garlandPhase );
    const onGarland = Math.abs( waveValue ) > 0.92, randomSparkle = prng.chance( 0.045 );

    if ( ( onGarland || randomSparkle ) && ! isNearOccupied( pos.row, pos.col, 1 ) ) {
      const lightIndex = prng.int( 0, FAIRY_LIGHT_COLORS.length - 1 );
      const color = FAIRY_LIGHT_COLORS[ lightIndex ];

      setCell( grid, pos.row, pos.col, {
        char: prng.pick( ASCII_CHARS.lights ), color, alpha: 1, bold: true, glowColor: color, glowRadius: 9,
        kind: 'light', phase: prng.range( 0, Math.PI * 2 ), twinkleSpeed: prng.range( 1.6, 3.8 ), lightIndex
      } );

      occupiedDecor.add( `${ pos.row },${ pos.col }` );
    }
  }

  // Also sprinkle a few tip lights for silhouette sparkle
  for ( const tip of tipCoords ) if ( prng.chance( 0.09 ) && ! isNearOccupied( tip.row, tip.col, 2 ) ) {
    const lightIndex = prng.int( 0, FAIRY_LIGHT_COLORS.length - 1 );
    const color = FAIRY_LIGHT_COLORS[ lightIndex ];

    setCell( grid, tip.row, tip.col, {
      char: prng.pick( [ '*', '+', '$', '%' ] ), color, alpha: 1, bold: true, glowColor: color, glowRadius: 10,
      kind: 'light', phase: prng.range( 0, Math.PI * 2 ), twinkleSpeed: prng.range( 1.8, 4.0 ), lightIndex
    } );

    occupiedDecor.add( `${ tip.row },${ tip.col }` );
  }

  // 3. Place red Christmas baubles with generous spacing so they stand out cleanly
  const shuffledInterior = [ ...interiorCoords ];

  for ( let i = shuffledInterior.length - 1; i > 0; i-- ) {
    const j = prng.int( 0, i );
    [ shuffledInterior[ i ], shuffledInterior[ j ] ] = [ shuffledInterior[ j ], shuffledInterior[ i ] ];
  }

  const targetOrnaments = Math.max( 8, Math.round( interiorCoords.length * 0.048 ) );
  let placedOrnaments = 0;

  for ( const pos of shuffledInterior ) {
    if ( placedOrnaments >= targetOrnaments ) break;
    if ( isNearOccupied( pos.row, pos.col, 2 ) ) continue;

    const redIdx = prng.int( 1, ORNAMENT_REDS.length - 1 );
    const baubleColor = ORNAMENT_REDS[ redIdx ];

    setCell( grid, pos.row, pos.col, {
      char: prng.pick( ASCII_CHARS.ornaments ), color: baubleColor, alpha: 1, bold: true,
      glowColor: '#ef4444', glowRadius: 6, kind: 'ornament'
    } );

    occupiedDecor.add( `${ pos.row },${ pos.col }` );
    placedOrnaments++;
  }

  // 4. Programmatic ASCII Star Topper
  const starPattern: Array< { dr: number; dc: number; char: string; bright: boolean } > = [
    { dr: -2, dc: 0, char: '^', bright: false }, { dr: -1, dc: -1, char: '/', bright: false },
    { dr: -1, dc: 0, char: '|', bright: true }, { dr: -1, dc: 1, char: '\\', bright: false },
    { dr: 0, dc: -2, char: '-', bright: false }, { dr: 0, dc: -1, char: '<', bright: true },
    { dr: 0, dc: 0, char: prng.pick( ASCII_CHARS.starCore ), bright: true },
    { dr: 0, dc: 1, char: '>', bright: true }, { dr: 0, dc: 2, char: '-', bright: false },
    { dr: 1, dc: -1, char: '\\', bright: false }, { dr: 1, dc: 0, char: '|', bright: true },
    { dr: 1, dc: 1, char: '/', bright: false }
  ];

  for ( const part of starPattern ) setCell( grid, starCenterRow + part.dr, centerCol + part.dc, {
    char: part.char, color: part.bright ? LANDSCAPE_COLORS.starGold : LANDSCAPE_COLORS.starGlow,
    alpha: part.bright ? 1 : 0.85, bold: part.bright, glowColor: LANDSCAPE_COLORS.starGlow,
    glowRadius: part.bright ? 14 : 7, kind: 'star', phase: prng.range( 0, Math.PI * 2 ), twinkleSpeed: 1.5
  } );

  // 5. Textured Trunk
  const trunkHalfWidth = Math.max( 1, Math.min( 3, Math.round( maxRadiusCols * 0.13 ) ) );

  for ( let r = foliageBottomRow + 1; r <= trunkBottomRow; r++ ) for ( let dc = -trunkHalfWidth; dc <= trunkHalfWidth; dc++ ) {
    const isEdge = Math.abs( dc ) === trunkHalfWidth, char = isEdge ? '|' : prng.pick( ASCII_CHARS.trunk );
    const color = dc < 0 ? LANDSCAPE_COLORS.trunkDark : dc === 0 ? LANDSCAPE_COLORS.trunkMid : LANDSCAPE_COLORS.trunkLight;

    setCell( grid, r, centerCol + dc, { char, color, alpha: 0.95, bold: ! isEdge && prng.chance( 0.4 ), kind: 'trunk' } );
  }

  // 6. Programmatic Gift Boxes nestled at the base
  const giftCount = prng.int( 2, 4 ), giftColors = [ '#dc2626', '#d97706', '#0284c7', '#059669' ];

  for ( let g = 0; g < giftCount; g++ ) {
    const side = g % 2 === 0 ? -1 : 1, dist = trunkHalfWidth + 2 + Math.floor( g / 2 ) * 5 + prng.int( 0, 2 );
    const giftWidth = prng.int( 3, 5 ), giftHeight = prng.int( 2, 2 );
    const startCol = centerCol + side * dist - ( side < 0 ? giftWidth : 0 );
    const wrapColor = giftColors[ ( g + prng.int( 0, 3 ) ) % giftColors.length ];
    const ribbonColor = '#fde047';

    if ( startCol < 2 || startCol + giftWidth >= cols - 2 ) continue;

    for ( let gr = 0; gr < giftHeight; gr++ ) {
      const row = trunkBottomRow - gr;

      for ( let gc = 0; gc < giftWidth; gc++ ) {
        const col = startCol + gc;
        const isBorder = gc === 0 || gc === giftWidth - 1;
        const isRibbon = gc === Math.floor( giftWidth / 2 );
        let char: string;

        if ( gr === giftHeight - 1 && isRibbon ) char = prng.pick( [ '*', '&', '^' ] );
        else if ( isBorder ) char = gc === 0 ? '[' : ']';
        else if ( isRibbon ) char = '|';
        else char = prng.pick( ASCII_CHARS.giftWrap );

        setCell( grid, row, col, {
          char, color: isRibbon ? ribbonColor : wrapColor,
          alpha: 0.92, bold: isRibbon, kind: 'gift'
        } );
      }
    }
  }

  return { grid, bounds: {
    centerCol, topRow: starCenterRow - 2, baseRow: foliageBottomRow,
    trunkBottomRow, maxRadiusCols
  } };
}
