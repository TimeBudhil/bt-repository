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
    slug: 'lorem-dashboard',
    title: 'Lorem Dashboard',
    summary:
      'A placeholder analytics dashboard. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    links: {
      repo: 'https://github.com/example/lorem-dashboard',
      demo: 'https://example.com/lorem-dashboard',
    },
    startDate: '2025-02',
    featured: true,
  },
  {
    slug: 'ipsum-api',
    title: 'Ipsum API',
    summary:
      'A placeholder REST service. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL'],
    links: {
      repo: 'https://github.com/example/ipsum-api',
    },
    startDate: '2024-06',
    endDate: '2024-12',
    featured: true,
  },
  {
    slug: 'dolor-cli',
    title: 'Dolor CLI',
    summary:
      'A placeholder command-line tool. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    tech: ['Go'],
    links: {
      demo: 'https://example.com/dolor-cli',
    },
    startDate: '2023-09',
    endDate: '2024-01',
    featured: false,
  },
  {
    slug: 'sit-amet-notes',
    title: 'Sit Amet Notes',
    summary:
      'A placeholder note-taking app. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    tech: ['Python', 'SQLite'],
    links: {},
    startDate: '2022-03',
    endDate: '2022-08',
    featured: false,
  },
]
