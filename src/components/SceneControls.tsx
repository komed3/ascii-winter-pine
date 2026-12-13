import { Download, Pause, Play, RefreshCcw } from 'lucide-react';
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
    <div className= 'fixed inset-x-0 bottom-3 z-20 flex justify-center sm:bottom-5'>
      <div
        className= {
          'flex flex-wrap justify-center items-center gap-2 px-2 py-2 bg-slate-950/75 border ' +
          'border-slate-700/60 rounded-xl shadow-2xl backdrop-blur-md'
        }
      >
        <form onSubmit= { handleSubmit } className= 'flex items-center gap-2'>
          <label
            htmlFor= 'scene-seed-input'
            className= 'mx-2 text-xs font-medium whitespace-nowrap text-slate-400'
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

        <span aria-hidden= 'true' className= 'hidden sm:inline-block mx-2 w-px h-4 bg-slate-700/70' />

        <div className= 'flex items-center gap-2'>
          <button
            type= 'button'
            onClick= { onRandomizeSeed }
            title= 'Generate new random tree & landscape (Space)'
            className= {
              'shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ' +
              'text-slate-100 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 ' +
              'hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-emerald-400 rounded-lg ' +
              'transition-colors'
            }
          >
            <RefreshCcw className= 'shrink-0 size-3.5' />
            <span>New Seed</span>
          </button>

          <button
            type= 'button'
            onClick= { onTogglePlay }
            aria-label= { isPlaying ? 'Pause animation' : 'Play animation' }
            title= { isPlaying ? 'Pause animation' : 'Play animation' }
            className= {
              'shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ' +
              'text-slate-100 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 ' +
              'hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-emerald-400 rounded-lg ' +
              'transition-colors'
            }
          >
            { isPlaying ? <Pause className= 'shrink-0 size-3.5' /> : <Play className= 'shrink-0 size-3.5 text-emerald-400' /> }
            <span className= 'hidden sm:inline'>{ isPlaying ? 'Pause' : 'Play' }</span>
          </button>

          <button
            type= 'button'
            onClick= { onDownloadPng }
            title= 'Download high-resolution PNG image'
            className= {
              'shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap ' +
              'text-white bg-emerald-600 hover:bg-emerald-500 transition-colors rounded-lg ' +
              'focus-visible:outline-2 focus-visible:outline-emerald-300'
            }
          >
            <Download className='shrink-0 size-3.5' />
            <span>Download</span>
          </button>

          <button
            type= 'button'
            onClick= { onDownloadTxt }
            title= 'Download ASCII text file'
            className= {
              'shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ' +
              'text-slate-100 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 ' +
              'hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-emerald-400 rounded-lg ' +
              'transition-colors'
            }
          >
            TXT
          </button>
        </div>
      </div>
    </div>
  );
}
