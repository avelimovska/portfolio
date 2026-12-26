// Everything on the home page comes from this file.
// Empty strings are hidden on the site, so fill them in when ready.

export const profile = {
  name: 'Anna Velimovska',
  role: 'Product Designer',
  // One line under the name: what she does, not adjectives.
  headline:
    'I design digital products end to end, from the first flow to the build in the App Store, and ship the front end myself with AI tools.',
  // Home page, first screen: the headline and the text under it.
  heroTitle: 'I take products from the first flow to the App Store.',
  heroText:
    "I'm Anna Velimovska, a product designer. I work on mobile apps, web products and design systems, and ship the front end myself with AI tools.",
  location: 'Montevideo, Uruguay',
  timezone: 'UTC−3',
  availability: 'Open to remote roles',
  // Status above the headline on the home page. Empty string hides it.
  status: 'Available for full-time positions',

  // Photo: put a square photo at src/assets/anna.jpg and set this to true.
  hasPhoto: false,

  links: {
    email: 'avelimovska@gmail.com', // e.g. 'anna@example.com'
    linkedin: 'https://www.linkedin.com/in/annavel/', // full URL
    behance: '', // full URL
    // Resume: save the PDF as public/Anna-Velimovska-Resume.pdf and the buttons download it.
    // To update it, replace that file. Without the file the buttons say "Coming soon".
    resume: 'Anna-Velimovska-Resume.pdf',
  },

  facts: [
    { label: 'Focus', value: 'Mobile apps, web products, design systems' },
    { label: 'Languages', value: 'English C1 · Russian, Ukrainian native · Spanish B1' },
    { label: 'Tools', value: 'Figma, Affinity, Illustrator, Claude, ChatGPT' },
    { label: 'Certificates', value: 'Google UX Design · GoIT UI/UX Design' },
  ],

  // Large statement in the About section.
  about:
    'I joined Goler as its first designer and designed the traveler app, the website, the dashboard for venue owners and the admin console. The apps are live in the App Store and Google Play.',

  // What Anna brings, each point backed by the work on this site.
  strengths: [
    {
      title: 'Whole products',
      text: 'One system behind an iOS and Android app, a website, a dashboard and an admin console.',
    },
    {
      title: 'Dense data, made readable',
      text: 'Risk scores, overdue invoices, crime statistics: the screen or page says what matters first.',
    },
    {
      title: 'Design that gets built',
      text: 'I design in Figma and build parts of the front end myself with AI tools.',
    },
    {
      title: "An illustrator's hand",
      text: 'Before product design I worked as an illustrator: vector, characters, motion assets.',
    },
  ],

  // An empty period is hidden. TODO: fill in the exact Goler dates.
  experience: [
    { period: '', title: 'Founding Product Designer', org: 'Goler' },
  ],
};
