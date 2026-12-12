import { useEffect, useRef } from 'react';

import { SceneCanvasRenderer } from '@/src/scene/canvasRenderer';
import { stepSnowflakes } from '@/src/scene/snowSystem';
import type { SceneData } from '@/src/shared/types';


interface WinterCanvasProps {
  scene: SceneData;
  dpr: number;
  isPlaying: boolean;
  onCanvasReady: ( canvas: HTMLCanvasElement | null ) => void;
}


/** Full-viewport Canvas 2D renderer driving smooth antialiased ASCII tree lights and snow. */
export function WinterCanvas ( { scene, dpr, isPlaying, onCanvasReady } : WinterCanvasProps ) {
  const canvasRef = useRef< HTMLCanvasElement | null >( null );
  const rendererRef = useRef< SceneCanvasRenderer | null >( null );
  const elapsedRef = useRef< number >( 0 );

  useEffect( () => {
    onCanvasReady( canvasRef.current );
    return () => onCanvasReady( null );
  }, [ onCanvasReady ] );

  useEffect( () => {
    let cancelled = false;

    if ( ! rendererRef.current ) rendererRef.current = new SceneCanvasRenderer();

    const drawStaticAndInitial = () => {
      if ( cancelled || ! rendererRef.current ) return;

      rendererRef.current.prepare( scene, dpr );
      if ( canvasRef.current ) rendererRef.current.renderFrame(
        canvasRef.current, scene, elapsedRef.current, scene.snowflakes
      );
    };

    drawStaticAndInitial();
    if ( typeof document !== 'undefined' && document.fonts?.ready ) document.fonts.ready.then( drawStaticAndInitial );

    return () => { cancelled = true };
  }, [ scene, dpr ] );

  useEffect( () => {
    if ( ! isPlaying ) return;

    let rafId = 0, lastTime = performance.now();

    const tick = ( now: number ) => {
      const deltaSec = ( now - lastTime ) / 1000;
      lastTime = now;
      elapsedRef.current += Math.min( 0.1, deltaSec );

      stepSnowflakes( scene.snowflakes, scene.metrics.width, scene.metrics.height, deltaSec, elapsedRef.current );
      if ( canvasRef.current && rendererRef.current ) rendererRef.current.renderFrame(
        canvasRef.current, scene, elapsedRef.current, scene.snowflakes
      );

      rafId = requestAnimationFrame( tick );
    };

    rafId = requestAnimationFrame( tick );
    return () => cancelAnimationFrame( rafId );
  }, [ scene, isPlaying ] );


  return (
    <canvas
      ref= { canvasRef }
      aria-label= { `Procedural ASCII Christmas tree in winter landscape, seed ${ scene.seed }` }
      className= 'block w-full h-full'
      style= { {
        width: `${ scene.metrics.width }px`,
        height: `${ scene.metrics.height }px`
      } }
    />
  );
}
