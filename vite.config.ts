import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    rolldownOptions: {
      output: {
        // Tesseract appends the exact language filename to langPath.
        assetFileNames: asset => asset.names.includes('eng.traineddata.gz')
          ? 'assets/ocr-[hash]/eng.traineddata.gz'
          : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
