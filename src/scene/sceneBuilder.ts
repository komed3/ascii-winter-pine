import { createPrng } from '../utils/prng';
import { computeGridMetrics } from './gridMetrics';
import { generateLandscape } from './landscapeGenerator';
import { createSnowflakes } from './snowSystem';
import { generateTree } from './treeGenerator';
import type { SceneData } from '../shared/types';


/**
 * Deterministically builds the complete ASCII Christmas tree & winter landscape scene
 * for a given seed and viewport dimensions.
 */
export function buildScene(seed: string, width: number, height: number): SceneData {
  const metrics = computeGridMetrics(width, height);
  const treePrng = createPrng(`${seed}::tree`);
  const landscapePrng = createPrng(`${seed}::landscape`);
  const snowPrng = createPrng(`${seed}::snow`);

  const { grid: treeGrid, bounds: treeBounds } = generateTree(metrics, treePrng);
  const landscapeGrid = generateLandscape(metrics, treeBounds, landscapePrng);
  const snowflakes = createSnowflakes(metrics, snowPrng);

  return {
    seed,
    metrics,
    landscapeGrid,
    treeGrid,
    treeBounds,
    snowflakes,
  };
}
