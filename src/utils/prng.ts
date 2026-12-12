export interface Prng {
  next: () => number;
  range: ( min: number, max: number ) => number;
  int: ( min: number, maxInclusive: number ) => number;
  chance: ( probability: number ) => boolean;
  pick: < T > ( items: readonly T[] ) => T;
  fbm1D: ( x: number, seedOffset: number, octaves?: number ) => number;
}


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
