import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { thoughtMeta } from './scripts/thought-meta-plugin.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [thoughtMeta(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    testTimeout: 30000,
    include: ['tests/**/*.test.ts', 'src/**/*.test.{ts,tsx}'],
  },
})
