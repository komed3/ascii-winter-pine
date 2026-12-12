import { useEffect, useState } from 'react';


interface SceneControlsProps {
  seed: string;
  isPlaying: boolean;
  onApplySeed: ( nextSeed: string ) => void;
  onRandomizeSeed: () => void;
  onTogglePlay: () => void;
  onDownloadPng: () => void;
  onDownloadTxt: () => void;
}
