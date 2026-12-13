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

        <span aria-hidden= 'true' className= 'hidden sm:inline-block mx-2 w-px h-4 bg-slate-700/70' />

        <div className= 'flex items-center gap-1.5'>
          <button
            type="button"
            onClick={onRandomizeSeed}
            title="Generate new random tree & landscape (Space)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg
              className="h-3.5 w-3.5 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
            <span>New Seed</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            title={isPlaying ? 'Pause animation' : 'Play animation'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? (
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg
                className="h-3.5 w-3.5 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            )}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPng}
            title="Download high-resolution PNG image"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={onDownloadTxt}
            title="Download ASCII text file"
            className="inline-flex items-center rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            TXT
          </button>
        </div>
      </div>
    </div>
  );
}
