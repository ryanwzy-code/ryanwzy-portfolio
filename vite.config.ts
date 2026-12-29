import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { studioSavePlugin } from './scripts/studio-save-plugin.mjs';

export default defineConfig({
  plugins: [react(), studioSavePlugin()],
});
