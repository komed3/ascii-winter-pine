export interface Prng {
  next: () => number;
  range: ( min: number, max: number ) => number;
  int: ( min: number, maxInclusive: number ) => number;
  chance: ( probability: number ) => boolean;
  pick: < T > ( items: readonly T[] ) => T;
  fbm1D: ( x: number, seedOffset: number, octaves?: number ) => number;
}
