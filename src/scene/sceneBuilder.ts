import { computeGridMetrics } from '@/src/scene/gridMetrics';
import { generateLandscape } from '@/src/scene/landscapeGenerator';
import { createSnowflakes } from '@/src/scene/snowSystem';
import { generateTree } from '@/src/scene/treeGenerator';
import type { SceneData } from '@/src/shared/types';
import { createPrng } from '@/src/utils/prng';


/**
 * Deterministically builds the complete ASCII Christmas tree & winter landscape scene
 * for a given seed and viewport dimensions.
 */
export function buildScene ( seed: string, width: number, height: number ) : SceneData {
  const metrics = computeGridMetrics( width, height );
  const treePrng = createPrng( `${ seed }::tree` );
  const landscapePrng = createPrng( `${ seed }::landscape` );
  const snowPrng = createPrng( `${ seed }::snow` );

  const { grid: treeGrid, bounds: treeBounds } = generateTree( metrics, treePrng );
  const landscapeGrid = generateLandscape( metrics, treeBounds, landscapePrng );
  const snowflakes = createSnowflakes( metrics, snowPrng );

  return { seed, metrics, landscapeGrid, treeGrid, treeBounds, snowflakes };
}
