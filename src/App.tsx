import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { SceneControls } from '@/src/components/SceneControls';
import { WinterCanvas } from '@/src/components/WinterCanvas';
import { useViewportSize } from '@/src/hooks/useViewportSize';
import { downloadScenePng, downloadSceneTxt } from '@/src/scene/exporter';
import { buildScene } from '@/src/scene/sceneBuilder';
import { generateRandomSeed } from '@/src/utils/prng';


function prefersReducedMotion () : boolean {
  if ( typeof window === 'undefined' || typeof window.matchMedia !== 'function' ) return false;
  return window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
}


export default function App () {
  return (
    <></>
  );
}
