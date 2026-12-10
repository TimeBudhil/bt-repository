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
    name: 'David Kang',
    role: 'Software Engineer, Apple',
    photo: {
      src: '/images/endorsers/david-kang.svg',
      alt: 'Portrait of David Kang',
    },
    linkedinUrl: 'https://www.linkedin.com/in/dvdkang/',
    endorsedFor: 'Leadership',
    quote:
      'Budhil demonstrates exceptional leadership through clear communication, sound decision-making, and the ability to inspire, motivate, and empower others to achieve shared goals.',
  },
  {
    name: 'Rei Yamada',
    role: 'Creative Visionary, CLO Virtual Fashion',
    photo: {
      src: '/images/endorsers/rei-yamada.svg',
      alt: 'Portrait of Rei Yamada',
    },
    linkedinUrl: 'https://www.linkedin.com/in/rei-yamada/',
    endorsedFor: 'Forward-Thinking',
    quote:
      'Consistently demonstrates the initiative to anticipate challenges, recognize future opportunities, and bring people together to achieve ambitious visions.',
  },
  {
    name: 'Polo Altynski-Ross',
    role: "Co-Founder & CEO of Koster Energy, Inc.",
    photo: {
      src: '/images/endorsers/polo-altynski-ross.svg',
      alt: 'Portrait of Polo Altynski-Ross',
    },
    linkedinUrl: 'https://www.linkedin.com/in/poloaltynski/',
    endorsedFor: 'Curiosity',
    quote:
      'He has this willingness to admit uncertainty reflects genuine humility and a commitment to understanding rather than simply being right.',
  },
]
