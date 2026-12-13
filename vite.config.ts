import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';


export default defineConfig( () => ( {
  base: '/ascii-winter-pine/',
  plugins: [ react(), tailwindcss() ],
  resolve: { alias: { '@': path.resolve( import.meta.dirname, '.' ) } },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: { output: { manualChunks( id: string ) {
      if ( id.includes( 'node_modules' ) ) {
        if ( id.includes( 'lucide') ) return 'icons';
        if ( id.includes( 'react' ) || id.includes( 'react-dom' ) ) return 'react';
        return 'vendor';
      }
    } } }
  }
} ) );
