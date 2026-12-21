
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set base to './' to allow the app to be deployed to any subdirectory
  base: './', 
  build: {
    rollupOptions: {
      // Externalize modules that are provided via CDN/importmap in index.html
      // This prevents Rollup/Vite from failing when these are not installed in node_modules
      external: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'framer-motion']
    }
  }
})
