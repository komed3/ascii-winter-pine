import { useEffect, useState } from 'react';

export interface ViewportSize {
  width: number;
  height: number;
  dpr: number;
}

function readViewport(): ViewportSize {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 720, dpr: 1 };
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2.5),
  };
}

/**
 * Tracks viewport dimensions and capped devicePixelRatio across window resizes.
 */
export function useViewportSize(): ViewportSize {
  const [size, setSize] = useState<ViewportSize>(readViewport);

  useEffect(() => {
    let rafId = 0;

    const handleResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setSize(readViewport());
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return size;
}
