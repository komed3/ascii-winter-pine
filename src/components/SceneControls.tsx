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


/** Compact, unobtrusive floating toolbar for seed control, playback, and scene export. */
export function SceneControls( { seed, isPlaying, onApplySeed, onRandomizeSeed, onTogglePlay, onDownloadPng, onDownloadTxt } : SceneControlsProps ) {
  const [ draftSeed, setDraftSeed ] = useState( seed );
  useEffect( () => { setDraftSeed( seed ) }, [ seed ] );

  const handleSubmit = ( event: SubmitEvent ) => {
    event.preventDefault();

    const cleaned = draftSeed.trim();
    if ( cleaned ) onApplySeed( cleaned );
    else onRandomizeSeed();
  };


  return (
    <></>
  );
}
