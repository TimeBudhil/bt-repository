/**
 * Endorsements shown in the "Kind words" section, in display order.
 * Validated by the endorsements feature when it loads; an invalid entry
 * fails with an error naming the field. Delete every entry to hide the
 * section and its nav item.
 *
 * Photos live in `public/images/endorsers/`.
 */
export const endorsements = [
  {
    name: 'Alex Rivera',
    role: 'Engineering Manager, Example Corp',
    photo: {
      src: '/images/endorsers/alex-rivera.svg',
      alt: 'Portrait of Alex Rivera',
    },
    linkedinUrl: 'https://www.linkedin.com/in/example-alex-rivera',
    endorsedFor: 'Leadership',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Jane led the team through a hard migration with patience and clarity.',
  },
  {
    name: 'Sam Patel',
    role: 'Senior Designer, Placeholder Studio',
    photo: {
      src: '/images/endorsers/sam-patel.svg',
      alt: 'Portrait of Sam Patel',
    },
    linkedinUrl: 'https://www.linkedin.com/in/example-sam-patel',
    endorsedFor: 'Collaboration',
    quote:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Working with Jane made every handoff feel easy.',
  },
  {
    name: 'Morgan Lee',
    photo: {
      src: '/images/endorsers/morgan-lee.svg',
      alt: 'Portrait of Morgan Lee',
    },
    linkedinUrl: 'https://www.linkedin.com/in/example-morgan-lee',
    endorsedFor: 'Problem solving',
    quote:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. Jane finds the simple answer hiding inside the complicated question.',
  },
]
