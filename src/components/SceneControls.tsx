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
      <div
        className= {
          'flex flex-wrap justify-center items-center gap-2 px-3 py-2 bg-slate-950/75 border ' +
          'border-slate-700/60 rounded-xl shadow-2xl backdrop-blur-md'
        }
      >
        <form onSubmit= { handleSubmit } className= 'flex items-center gap-1.5'>
          <label
            htmlFor= 'scene-seed-input'
            className= 'text-xs font-medium whitespace-nowrap text-slate-400'
          >
            Seed
          </label>

          <input
            id= 'scene-seed-input' type= 'text'
            value= { draftSeed } onChange= { e => setDraftSeed( e.target.value ) }
            maxLength= { 24 } spellCheck= { false } autoComplete= 'off'
            aria-label= 'Scene generation seed'
            className= {
              'w-24 px-2.5 py-1.5 text-xs font-mono tabular-nums text-slate-100 bg-slate-900/90 border ' +
              'border-slate-700/70 rounded-lg outline-none transition-colors focus:border-emerald-400/80'
            }
          />

          <button
            type= 'submit'
            className= {
              'shrink-0 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-emerald-300 ' +
              'hover:bg-emerald-500/25 bg-emerald-500/15 border border-emerald-500/40 rounded-lg ' +
              'focus-visible:outline-2 focus-visible:outline-emerald-400 transition-colors'
            }
          >
            Apply
          </button>
        </form>
      </div>
    </div>
  );
}
