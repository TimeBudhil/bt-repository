import { Background } from '@/features/background/background'
import { sections } from './sections/sections'

export function App() {
  return (
    <main>
      {sections.map(({ id, label, Component }) => (
        <section key={id} id={id}>
          <h2>{label}</h2>
          <Component />
        </section>
      ))}
      <Background />
    </main>
  )
}
