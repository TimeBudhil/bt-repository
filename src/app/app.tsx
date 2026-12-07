import { getProfile } from '@/features/about/lib/load-profile'
import { Hero } from '@/features/hero/components/hero'
import { sections } from './sections/sections'

export function App() {
  return (
    <main>
      <Hero {...getProfile()} />
      {sections.map(({ id, label, Component }) => (
        <section key={id} id={id}>
          <h2>{label}</h2>
          <Component />
        </section>
      ))}
    </main>
  )
}
