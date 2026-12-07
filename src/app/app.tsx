import { Rail } from '@/components/rail'
import { getProfile } from '@/features/about/lib/load-profile'
import { Background } from '@/features/background/background'
import { Hero } from '@/features/hero/components/hero'
import { sections } from './sections/sections'

export function App() {
  return (
    <main className="max-w-page px-gutter mx-auto">
      <Hero {...getProfile()} />
      {sections.map(({ id, label, Component }) => (
        <Rail key={id} id={id} label={label}>
          <Component />
        </Rail>
      ))}
      <Background />
    </main>
  )
}
