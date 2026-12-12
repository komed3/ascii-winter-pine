import type { AsciiCell, GridMetrics, Prng, TreeBounds } from '../shared/types';
import { ASCII_CHARS, LANDSCAPE_COLORS } from './asciiPalette';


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

  for ( let c = 0; c < cols; c++ ) {
    const nx = c / Math.max( 1, cols );

    // Jagged alpine mountain skyline
    const peakNoise = prng.fbm1D( nx * 5.5, noiseSeedA, 3 );
    const valleyDip = Math.exp( -Math.pow( ( c - treeBounds.centerCol ) / Math.max( 8, cols * 0.16 ), 2 ) ) * 0.25;
    const mHeight = Math.round( ( peakNoise - valleyDip * 0.3 ) * Math.max( 4, rows * 0.22 ) );
    mountainRidgeRows[ c ] = Math.max( 4, mountainBaseRow - mHeight );

    // Midground rolling snow hill
    const hillNoise = prng.fbm1D( nx * 3.2, noiseSeedB, 2 );
    const hillRow = Math.round( horizonRow - 2 - hillNoise * Math.max( 2, rows * 0.08 ) );
    backHillRows[ c ] = Math.min( horizonRow, Math.max( mountainRidgeRows[ c ] + 2, hillRow ) );

    // Foreground ground snow contour anchored gently beneath tree trunk
    const distFromCenter = Math.abs( c - treeBounds.centerCol );
    const moundLift = Math.exp( -Math.pow( distFromCenter / Math.max( 6, treeBounds.maxRadiusCols * 0.9 ), 2 ) ) * 1.4;
    const driftWave = ( prng.fbm1D( nx * 4.0, noiseSeedC, 2 ) - 0.5 ) * 2.2;
    const groundRow = Math.round( treeBounds.trunkBottomRow + 1 - moundLift * 0.5 + driftWave );
    frontSnowRows[ c ] = Math.max( treeBounds.trunkBottomRow, Math.min( rows - 2, groundRow ) );
  }

  // 1. Subtle starry winter sky
  const skyLimitRow = Math.max( 6, mountainBaseRow ), starDensity = 0.028;

  for ( let r = 0; r < skyLimitRow; r++ ) for ( let c = 0; c < cols; c++ ) {
    if ( r >= mountainRidgeRows[ c ] ) continue;

    // Keep immediate aura around tree star clean
    if ( Math.abs( c - treeBounds.centerCol ) < 5 && Math.abs( r - treeBounds.topRow ) < 4 ) continue;

    if ( prng.chance( starDensity ) ) {
      const brightness = prng.next();
      const char = brightness > 0.82 ? '+' : brightness > 0.55 ? '*' : prng.pick( [ '.', '`', "'" ] );
      const color = brightness > 0.78 ? LANDSCAPE_COLORS.starBright : brightness > 0.42 ? LANDSCAPE_COLORS.starMid : LANDSCAPE_COLORS.starDim;

      setCell( grid, r, c, {
        char, color, alpha: 0.24 + brightness * 0.34, kind: 'sky', phase: prng.range( 0, Math.PI * 2 ),
        twinkleSpeed: prng.range( 0.5, 1.4 )
      } );
    }
  }

  // 2. Soft crescent moon in upper sky away from the centerpiece tree
  if ( cols >= 48 ) {
    const moonOnLeft = treeBounds.centerCol > cols * 0.48 ? prng.chance( 0.65 ) : prng.chance( 0.35 );
    const moonCol = moonOnLeft
      ? Math.max( 6, Math.round( cols * prng.range( 0.12, 0.22 ) ) )
      : Math.min( cols - 7, Math.round( cols * prng.range( 0.78, 0.88 ) ) );
    const moonRow = Math.max( 3, Math.round( rows * prng.range( 0.1, 0.18 ) ) );

    const crescent = [
      { dr: -1, dc: 0, char: '_' }, { dr: -1, dc: 1, char: '.' },
      { dr: 0, dc: -1, char: '(' }, { dr: 0, dc: 0, char: 'c' },
      { dr: 1, dc: 0, char: '`' }, { dr: 1, dc: 1, char: '-' }
    ];

    for ( const { dr, dc, char } of crescent ) if ( moonRow + dr < mountainRidgeRows[ moonCol + dc ] - 1) setCell(
      grid, moonRow + dr, moonCol + dc, { char: char, color: LANDSCAPE_COLORS.moon, alpha: 0.42, kind: 'moon'
    } );
  }

  // 3. Distant jagged mountain ridges (subdued slate-indigo)
  for ( let c = 0; c < cols; c++ ) {
    const ridgeRow = mountainRidgeRows[ c ];
    const prevRidge = mountainRidgeRows[ Math.max( 0, c - 1 ) ];
    const nextRidge = mountainRidgeRows[ Math.min( cols - 1, c + 1 ) ];

    let ridgeChar = '^';
    if ( prevRidge > ridgeRow && nextRidge >= ridgeRow ) ridgeChar = '/';
    else if ( nextRidge > ridgeRow && prevRidge >= ridgeRow ) ridgeChar = '\\';
    else if ( ridgeRow < prevRidge && ridgeRow < nextRidge ) ridgeChar = '^';
    else ridgeChar = prng.pick( [ '^', '_', '~', '-' ] );

    setCell( grid, ridgeRow, c, { char: ridgeChar, color: LANDSCAPE_COLORS.mountainRidge, alpha: 0.42, kind: 'mountain' } );

    for ( let r = ridgeRow + 1; r < backHillRows[ c ]; r++ ) {
      const slopeShade = ( r - ridgeRow ) / Math.max( 1, backHillRows[ c ] - ridgeRow );

      if ( prng.chance( 0.42 - slopeShade * 0.16 ) ) setCell( grid, r, c, {
        char: prng.pick( ASCII_CHARS.mountainBody ), color: LANDSCAPE_COLORS.mountainBody,
        alpha: 0.28 - slopeShade * 0.08, kind: 'mountain'
      } );
    }
  }

  // 4. Rolling midground snow hills
  for ( let c = 0; c < cols; c++ ) {
    const crestRow = backHillRows[ c ];

    setCell( grid, crestRow, c, {
      char: prng.pick( ASCII_CHARS.hillCrest ), color: LANDSCAPE_COLORS.hillCrest,
      alpha: 0.4, kind: 'hill'
    } );

    for ( let r = crestRow + 1; r < frontSnowRows[ c ]; r++ ) if ( prng.chance( 0.32 ) ) setCell( grid, r, c, {
      char: prng.pick( [ '.', ',', ':', '-', '~' ] ), color: LANDSCAPE_COLORS.hillBody, alpha: 0.28, kind: 'hill'
    } );
  }

  // 5. Distant faint background pine trees along the midground hills (away from center tree)
  const distantTreeCount = Math.max( 2, Math.floor( cols / 22 ) );

  for ( let i = 0; i < distantTreeCount; i++ ) {
    const candidateCol = prng.int( 3, cols - 4 );
    const safeClearance = treeBounds.maxRadiusCols + 5;
    if ( Math.abs( candidateCol - treeBounds.centerCol ) < safeClearance ) continue;

    const baseR = backHillRows[ candidateCol ], height = prng.int( 3, 5 );

    for ( let h = 0; h < height; h++ ) {
      const r = baseR - h, halfW = Math.floor( ( height - 1 - h ) * 0.65 );

      for ( let dc = -halfW; dc <= halfW; dc++ ) {
        const c = candidateCol + dc;
        const char = h === height - 1 ? '^' : dc === -halfW ? '/' : dc === halfW ? '\\' : prng.pick( [ '+', '*', '|', 'A' ] );

        setCell( grid, r, c, { char, color: LANDSCAPE_COLORS.distantTree, alpha: 0.36, kind: 'distantTree' } );
      }
    }
  }

  // 6. Foreground snow plains & gentle warm/emerald reflection beneath the tree
  for ( let c = 0; c < cols; c++ ) {
    const groundRow = frontSnowRows[ c ], distFromTree = Math.abs( c - treeBounds.centerCol );
    const underTreeGlow = Math.exp( -Math.pow( distFromTree / Math.max( 5, treeBounds.maxRadiusCols * 0.72 ), 2 ) );

    setCell( grid, groundRow, c, {
      char: prng.pick( [ '_', '-', '~', '=' ] ),
      color: underTreeGlow > 0.35 ? '#5d7c94' : LANDSCAPE_COLORS.hillCrest,
      alpha: 0.42 + underTreeGlow * 0.2, kind: 'groundSnow'
    } );

    for ( let r = groundRow + 1; r < rows; r++ ) {
      const depth = ( r - groundRow ) / Math.max( 1, rows - groundRow );

      if ( prng.chance( 0.45 - depth * 0.14 ) ) {
        const char = prng.pick( [ '.', ',', '_', '-', '~', ':' ] );
        const color = underTreeGlow > 0.45 && depth < 0.45 && prng.chance( 0.35 ) ? '#4e776c' :
          depth < 0.35 ? LANDSCAPE_COLORS.groundFrost : LANDSCAPE_COLORS.groundShadow;

        setCell( grid, r, c, { char, color, alpha: 0.34 - depth * 0.12 + underTreeGlow * 0.12, kind: 'groundSnow' } );
      }
    }
  }

  return grid;
}
