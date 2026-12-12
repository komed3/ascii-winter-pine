export interface Prng {
  next: () => number;
  range: ( min: number, max: number ) => number;
  int: ( min: number, maxInclusive: number ) => number;
  chance: ( probability: number ) => boolean;
  pick: < T > ( items: readonly T[] ) => T;
  fbm1D: ( x: number, seedOffset: number, octaves?: number ) => number;
}


const SEED_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';


/** Generates a compact, readable 8-character alphanumeric seed. */
export function generateRandomSeed () : string {
  const len = SEED_ALPHABET.length; let res = '';
  for ( let i = 0; i < 8; i++ ) res += SEED_ALPHABET[ Math.floor( Math.random() * len ) ];
  return res;
}
