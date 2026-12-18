import type { Components } from 'react-markdown'
import { AppLink } from './app-link'

/** Markdown's `a` renderer, so links in thoughts and `page.md` use `AppLink`. */
export const markdownComponents: Components = {
  a: ({ href, children }) => <AppLink href={href}>{children}</AppLink>,
}
