import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ContactItems } from './contact-section'

const contact = {
  email: 'jane@example.com',
  linkedin: 'https://www.linkedin.com/in/jane',
  github: undefined,
}

describe('ContactItems', () => {
  it('renders three items from full content, each with a logo, name and handle', () => {
    const html = renderToStaticMarkup(
      <ContactItems
        contact={{ ...contact, github: 'https://github.com/jane' }}
      />,
    )
    expect(html.match(/fill-current/g)).toHaveLength(3)
    for (const text of ['Gmail', 'LinkedIn', 'GitHub', 'jane@example.com'])
      expect(html).toContain(text)
  })

  it('renders no GitHub item for a blank GitHub value', () => {
    const html = renderToStaticMarkup(<ContactItems contact={contact} />)
    expect(html).not.toContain('GitHub')
    expect(html.match(/fill-current/g)).toHaveLength(2)
  })

  it('opens external items in a new tab with screen-reader text, not mailto', () => {
    const html = renderToStaticMarkup(<ContactItems contact={contact} />)
    expect(html.match(/target="_blank"/g)).toHaveLength(1)
    expect(html.match(/opens in a new tab/g)).toHaveLength(1)
    expect(html).not.toContain('mailto:')
  })

  it('fades the hover pill by opacity only, wraps on narrow screens', () => {
    const html = renderToStaticMarkup(<ContactItems contact={contact} />)
    expect(html).toContain('duration-200')
    expect(html).toContain('flex-wrap')
    expect(html).not.toMatch(/group-hover:\[backdrop-filter/)
  })

  it('renders the email item as a named copy button with no href, announced via aria-live', () => {
    const html = renderToStaticMarkup(<ContactItems contact={contact} />)
    const button = html.match(/<button[\s\S]*?<\/button>/)?.[0] ?? ''
    expect(button).toContain('jane@example.com')
    expect(button).not.toContain('href')
    expect(button).toContain('type="button"')
    expect(button).toMatch(/aria-label="Copy email address[^"]*"/)
    expect(button).toMatch(
      /<span[^>]*aria-live="polite"[^>]*>jane@example.com</,
    )
    expect(html.match(/<a /g)).toHaveLength(1)
  })
})
