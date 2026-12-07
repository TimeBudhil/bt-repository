import { Rail } from '@/components/rail'
import { Background } from '@/features/background/background'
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
      <main id="main" tabIndex={-1} className="max-w-page px-gutter mx-auto">
        {sections.map(({ id, label, Component }) => (
          <Rail key={id} id={id} label={label}>
            <Component />
          </Rail>
        ))}
        <Background />
      </main>
    </>
  )
}
