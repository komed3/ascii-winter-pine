import { useEffect, useRef } from 'react';
import { SceneCanvasRenderer } from '../scene/canvasRenderer';
import { stepSnowflakes } from '../scene/snowSystem';
import type { SceneData } from '../shared/types';


interface WinterCanvasProps {
  scene: SceneData;
  dpr: number;
  isPlaying: boolean;
  onCanvasReady: ( canvas: HTMLCanvasElement | null ) => void;
}
