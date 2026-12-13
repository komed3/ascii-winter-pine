import { type SubmitEvent, useEffect, useState } from 'react';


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
    <div className= 'fixed inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-5'>
      <div className= {
        'flex flex-wrap justify-center items-center gap-2 px-3 py-2 bg-slate-950/75 border ' +
        'border-slate-700/60 rounded-xl shadow-2xl backdrop-blur-md'
      }>
        <form onSubmit= { handleSubmit } className= 'flex items-center gap-1.5'>
          <label
            htmlFor= 'scene-seed-input'
            className= 'text-xs font-medium whitespace-nowrap text-slate-400'
          >
            Seed
          </label>
        </form>
      </div>
    </div>
  );
}
