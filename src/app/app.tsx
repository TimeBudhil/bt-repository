<<<<<<< HEAD
import { Rail } from '@/components/rail'
=======
import { Background } from '@/features/background/background'
>>>>>>> phase/01-local-deployment
import { sections } from './sections/sections'

export function App() {
  return (
    <main className="max-w-page px-gutter mx-auto">
      {sections.map(({ id, label, Component }) => (
        <Rail key={id} id={id} label={label}>
          <Component />
        </Rail>
      ))}
      <Background />
    </main>
  )
}
