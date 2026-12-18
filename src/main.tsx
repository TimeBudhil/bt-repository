import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/app'
import { preloadFirstPage } from '@/app/lazy-pages'
import '@/index.css'

// A first load of a thought or project gets a short head start on its chunks,
// so the heading renders without a Suspense fallback holding it back (N1.6).
await preloadFirstPage(location.pathname, 1500)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
