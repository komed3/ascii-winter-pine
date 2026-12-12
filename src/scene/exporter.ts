import type { SceneData } from '../shared/types';


function triggerDownload ( blob: Blob, filename: string ) : void {
  const url = URL.createObjectURL( blob );
  const anchor = document.createElement( 'a' );
  anchor.href = url;
  anchor.download = filename;

  document.body.appendChild( anchor );
  anchor.click();
  document.body.removeChild( anchor );

  setTimeout( () => URL.revokeObjectURL( url ), 1000 );
}


/** Exports the current antialiased canvas frame as a PNG image. */
export function downloadScenePng ( canvas: HTMLCanvasElement | null, seed: string ) : void {
  if ( ! canvas ) return;

  const safeSeed = seed.replace( /[^a-zA-Z0-9_-]/g, '' ) || 'winter';
  canvas.toBlob( blob => { if ( blob ) triggerDownload( blob, `ascii-winter-tree-${ safeSeed }.png` ) }, 'image/png' );
}
