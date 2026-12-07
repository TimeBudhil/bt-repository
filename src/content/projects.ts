/**
 * Projects. Edit freely: the projects feature validates this list on load
 * and throws an error naming the field if an entry is wrong.
 *
 * - `startDate` / `endDate` are `YYYY-MM`. Leave `endDate` out for ongoing work.
 * - `links.repo` and `links.demo` are optional; a missing link shows no button.
 * - `image` is optional, but if present it needs both `src` and `alt`.
 * - `featured: true` puts the project on the main page.
 */
export const projects = [
  {
    slug: 'japanese-dictionary',
    title: 'Japanese Dictionary',
    summary:
      'A comprehensive Japanese-English dictionary designed around the needs of language learners, inspired by jisho.org and built on open linguistic datasets. Supports flexible search across vocabulary, kanji, names, and example sentences using English, romaji, kana, kanji, and inflected forms. Also enables learners to organize personal vocabulary lists and seamlessly transfer them to and from Anki.',
    tech: [
      'React',
      'TypeScript',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'JMdict',
      'KanjiVG'
    ],
    links: {},
    startDate: '2025-01',
    featured: true,
  },
  {
    slug: 'trip-companion',
    title: 'Trip Companion',
    summary:
      'A collaborative travel-planning application designed to make discovering, organizing, and experiencing trips more enjoyable. Combines shared trip planning, location discovery, group decision-making, and contextual notifications to reduce planning friction and help travelers stay present. Explores a more flexible approach to travel: balancing structured itineraries with spontaneous exploration.',
    tech: [
      'React',
      'TypeScript',
      'Python',
      'AI Integration',
      'Maps APIs'
    ],
    links: {},
    startDate: '2025-01',
    featured: true,
  },
  {
    slug: 'nexpath',
    title: 'NexPath',
    summary:
      'An educational technology platform focused on improving how learners navigate educational opportunities. As Technical Product Lead, I work across product strategy, software architecture, and full-stack development, helping translate product vision into technical direction and working software. A hands-on leadership role combining engineering, product development, and the exploration of AI-powered capabilities.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'AWS',
      'Spring AI'
    ],
    links: {},
    startDate: '2025-01',
    featured: true,
  }
]
