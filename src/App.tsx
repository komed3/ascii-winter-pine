import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { SceneControls } from '@/src/components/SceneControls';
import { WinterCanvas } from '@/src/components/WinterCanvas';
import { useViewportSize } from '@/src/hooks/useViewportSize';
import { downloadScenePng, downloadSceneTxt } from '@/src/scene/exporter';
import { buildScene } from '@/src/scene/sceneBuilder';
import { generateRandomSeed, getInitialSeed } from '@/src/utils/prng';


function prefersReducedMotion () : boolean {
  if ( typeof window === 'undefined' || typeof window.matchMedia !== 'function' ) return false;
  return window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
}


/** Main application component. */
export default function App () {
  const [ seed, setSeed ] = useState< string >( getInitialSeed );
  const [ isPlaying, setIsPlaying ] = useState< boolean >( () => ! prefersReducedMotion() );
  const canvasRef = useRef< HTMLCanvasElement | null >( null );
  const viewport = useViewportSize();

  const scene = useMemo(
    () => buildScene( seed, viewport.width, viewport.height ),
    [ seed, viewport.width, viewport.height ]
  );

  const handleCanvasReady = useCallback( ( canvas: HTMLCanvasElement | null ) => { canvasRef.current = canvas }, [] );
  const handleRandomizeSeed = useCallback( () => { setSeed( generateRandomSeed() ) }, [] );
  const handleApplySeed = useCallback( ( nextSeed: string ) => { setSeed( nextSeed ) }, [] );
  const handleTogglePlay = useCallback( () => { setIsPlaying( prev => ! prev ) }, [] );
  const handleDownloadPng = useCallback( () => { downloadScenePng( canvasRef.current, scene.seed ) }, [ scene.seed ] );
  const handleDownloadTxt = useCallback( () => { downloadSceneTxt( scene ) }, [ scene ] );

  useEffect( () => {
    const handleKeyDown = ( e: KeyboardEvent ) => {
      const target = e.target as HTMLElement | null;
      if ( target && ( target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' ) ) return;
      if ( e.code === 'Space' ) e.preventDefault(), setSeed( generateRandomSeed() );
    };

    window.addEventListener( 'keydown', handleKeyDown );
    return () => window.removeEventListener( 'keydown', handleKeyDown );
  }, [] );


  return (
    <main className= 'relative w-screen h-dvh overflow-hidden bg-[#050a14]'>
      <WinterCanvas
        scene= { scene }
        dpr= { viewport.dpr }
        isPlaying= { isPlaying }
        onCanvasReady= { handleCanvasReady }
      />

      <SceneControls
        seed= { seed }
        isPlaying= { isPlaying }
        onApplySeed= { handleApplySeed }
        onRandomizeSeed= { handleRandomizeSeed }
        onTogglePlay= { handleTogglePlay }
        onDownloadPng= { handleDownloadPng }
        onDownloadTxt= { handleDownloadTxt }
      />
    </main>
  );
}
