import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';


export default defineConfig( () => ( {
  base: '/ascii-winter-pine/',
  plugins: [ react(), tailwindcss() ],
  resolve: { alias: { '@': path.resolve( import.meta.dirname, '.' ) } }
} ) );
