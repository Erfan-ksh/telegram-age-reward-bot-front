import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'


const timestamp = new Date().toISOString().replace(/[:.-]/g, '_');

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `[name].[hash].${timestamp}.js`,
        chunkFileNames: `[name].[hash].${timestamp}.js`,
      },
    },
  },
})
