import type { SceneData } from '@/src/shared/types';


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


/** Exports the procedural ASCII character matrix (landscape + centerpiece tree) as plain text. */
export function downloadSceneTxt ( scene: SceneData | null ) : void {
  if ( ! scene ) return;

  const { rows, cols } = scene.metrics, lines: string[] = [];

  for ( let r = 0; r < rows; r++ ) {
    let line = '';

    for ( let c = 0; c < cols; c++ ) {
      const treeCell = scene.treeGrid[ r ]?.[ c ];
      const landscapeCell = scene.landscapeGrid[ r ]?.[ c ];
      line += treeCell?.char ?? landscapeCell?.char ?? ' ';
    }

    lines.push( line.replace( /\s+$/, '' ) );
  }

  const safeSeed = scene.seed.replace( /[^a-zA-Z0-9_-]/g, '' ) || 'winter';
  const blob = new Blob( [ lines.join( '\n' ) ], { type: 'text/plain;charset=utf-8' } );
  triggerDownload( blob, `ascii-winter-tree-${ safeSeed }.txt` );
}
