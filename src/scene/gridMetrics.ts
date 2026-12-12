import type { GridMetrics } from '../shared/types';

/**
 * Computes responsive monospace grid dimensions that fill 100% of the viewport
 * cleanly without overflow across mobile, tablet, and desktop aspect ratios.
 */
export function computeGridMetrics(width: number, height: number): GridMetrics {
  const safeWidth = Math.max(320, width);
  const safeHeight = Math.max(320, height);

  // Target legible font sizes that scale gracefully with viewport dimensions
  const rawFont = Math.min(safeWidth / 88, safeHeight / 46);
  const fontSize = Math.round(Math.max(10, Math.min(16, rawFont)));

  const cellWidth = fontSize * 0.62;
  const cellHeight = fontSize * 1.18;

  const cols = Math.max(44, Math.floor(safeWidth / cellWidth));
  const rows = Math.max(34, Math.floor(safeHeight / cellHeight));

  const gridPixelWidth = cols * cellWidth;
  const gridPixelHeight = rows * cellHeight;

  const offsetX = (safeWidth - gridPixelWidth) * 0.5;
  const offsetY = (safeHeight - gridPixelHeight) * 0.5;

  return {
    cols,
    rows,
    cellWidth,
    cellHeight,
    fontSize,
    offsetX,
    offsetY,
    width: safeWidth,
    height: safeHeight,
  };
}
