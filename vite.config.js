import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GSAP is loaded with dynamic import() (hooks/useParallax, components/common/Counter) so it is split automatically.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: { environment: 'jsdom', setupFiles: ['./tests/setup.js'], css: false, restoreMocks: true },
})
