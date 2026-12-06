import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the project from /<repository>/.
export default defineConfig(({ mode }) => ({
  base: mode === 'development' ? '/' : '/AD-SneakerPaint-Ecom/',
  plugins: [react()],
}))
