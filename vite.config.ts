import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { projectImages } from './scripts/project-images-plugin.ts'
import { thoughtMeta } from './scripts/thought-meta-plugin.ts'
import { profile } from './src/content/profile.ts'
import { profileDescription, profileTitle } from './src/lib/profile-meta.ts'

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

/** Fills the tab title and meta description in index.html from the profile. */
function profileHtml(): Plugin {
  return {
    name: 'profile-html',
    transformIndexHtml: (html) =>
      html
        .replaceAll('%PROFILE_TITLE%', escapeHtml(profileTitle(profile)))
        .replaceAll(
          '%PROFILE_DESCRIPTION%',
          escapeHtml(profileDescription(profile)),
        ),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    thoughtMeta(),
    projectImages(),
    profileHtml(),
    react(),
    tailwindcss(),
  ],
  build: {
    // post-build reads the manifest to preload each project page's chunks.
    manifest: true,
  },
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
