import type { Prng } from '@/src/shared/types';


const SEED_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function hashInt ( n: number, salt: number ) : number {
  let x = ( n ^ salt ) >>> 0;
  x = Math.imul( x ^ ( x >>> 16 ), 0x45d9f3b );
  x = Math.imul( x ^ ( x >>> 16 ), 0x45d9f3b );
  x = ( x ^ ( x >>> 16 ) ) >>> 0;
  return x / 4294967296;
}

function smoothstep ( t: number ) : number {
  return t * t * ( 3 - 2 * t );
}

function valueNoise1D ( x: number, salt: number ) : number {
  const i = Math.floor( x ), a = hashInt( i, salt );
  return a + ( hashInt( i + 1, salt ) - a ) * smoothstep( x - i );
}


/** Generates a compact, readable 8-character alphanumeric seed. */
export function generateRandomSeed () : string {
  const len = SEED_ALPHABET.length; let res = '';
  for ( let i = 0; i < 8; i++ ) res += SEED_ALPHABET[ Math.floor( Math.random() * len ) ];
  return res;
}


/** Computes a deterministic 32-bit FNV-1a hash from an arbitrary seed string. */
export function hashSeed ( seed: string ) : number {
  const normalized = seed.trim() || 'WINTER';
  let hash = 2166136261;

  for ( let i = 0; i < normalized.length; i++ ) {
    hash ^= normalized.charCodeAt( i );
    hash = Math.imul( hash, 16777619 );
  }

  return hash >>> 0;
}


/** Returns the initial seed from the URL query parameter or generates a new one. */
export function getInitialSeed () : string {
  if ( typeof window !== 'undefined' ) {
    const paramSeed = new URLSearchParams( window.location.search ).get( 'seed' )?.trim();
    if ( paramSeed ) return paramSeed;
  }

  return generateRandomSeed();
}


/** Creates a deterministic Mulberry32 PRNG instance for a seed string. */
export function createPrng ( seed: string ) : Prng {
  let state = hashSeed( seed ) || 1;
  const baseSalt = state;

  const next = () : number => {
    state = ( state + 0x6d2b79f5 ) >>> 0;

    let t = Math.imul( state ^ ( state >>> 15 ), 1 | state );
    t = ( t + Math.imul( t ^ ( t >>> 7 ), 61 | t ) ) ^ t;

    return ( ( t ^ ( t >>> 14 ) ) >>> 0 ) / 4294967296;
  };

  const range = ( min: number, max: number ) : number => min + ( max - min ) * next();
  const int = ( min: number, maxInclusive: number ) : number => Math.floor( range( min, maxInclusive + 1 ) );
  const chance = ( probability: number ) : boolean => next() < probability;
  const pick = < T > ( items: readonly T[] ) : T => items[ Math.floor( next() * items.length ) ];

  const fbm1D = ( x: number, seedOffset: number, octaves = 3 ) : number => {
    const salt = ( baseSalt + Math.imul( seedOffset, 2654435761 ) ) >>> 0;
    let total = 0, amplitude = 1, frequency = 1, maxAmplitude = 0;

    for ( let o = 0; o < octaves; o++ ) {
      total += valueNoise1D( x * frequency, ( salt + o * 1013 ) >>> 0 ) * amplitude;
      maxAmplitude += amplitude, amplitude *= 0.5, frequency *= 2.02;
    }

    return total / maxAmplitude;
  };

  return { next, range, int, chance, pick, fbm1D };
}
