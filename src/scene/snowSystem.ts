import type { GridMetrics, Prng, Snowflake } from '../shared/types';
import { ASCII_CHARS } from './asciiPalette';


/** Creates a parallax set of animated ASCII snow particles across the viewport. */
export function createSnowflakes ( metrics: GridMetrics, prng: Prng ) : Snowflake[] {
  const area = metrics.width * metrics.height;
  const count = Math.max( 36, Math.min( 130, Math.round( area / 12500 ) ) );
  const flakes: Snowflake[] = [];

  for ( let i = 0; i < count; i++ ) {
    const depth = prng.range( 0.35, 1.0 );

    flakes.push( {
      x: prng.range( 0, metrics.width ),
      y: prng.range( 0, metrics.height ),
      char: depth > 0.78 ? prng.pick( [ '*', '+' ] ) : prng.pick( ASCII_CHARS.snowParticles ),
      speedY: ( 16 + depth * 28 ) * prng.range( 0.85, 1.15 ),
      driftX: prng.range( -8, 10 ) * depth,
      swayAmp: prng.range( 6, 18 ) * depth,
      swayFreq: prng.range( 0.6, 1.5 ),
      phase: prng.range( 0, Math.PI * 2 ),
      alpha: 0.22 + depth * 0.38,
      fontScale: 0.75 + depth * 0.35
    } );
  }

  return flakes;
}
