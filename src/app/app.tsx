import { SiteHeader } from '@/features/header/components/site-header'
import { useHashScroll } from '@/hooks/use-hash-scroll'
import { sectionNavItems, sections } from './sections/sections'

export function App() {
  useHashScroll()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader items={sectionNavItems} />
      <main id="main" tabIndex={-1}>
        {sections.map(({ id, label, Component }) => (
          <section key={id} id={id}>
            <h2>{label}</h2>
            <Component />
          </section>
        ))}
      </main>
    </>
  )
}
