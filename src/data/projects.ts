// Each project gets a card on the home page and its own page at /work/<slug>.
// Add a new project here and create src/pages/work/<slug>.astro.
// The home page shows them in this order: a tile in the hero and a full-width panel below.
// The pictures for each panel live in src/components/ProjectPanel.astro.

export type Project = {
  slug: string;
  title: string;
  // Shown above the title to catch at a glance: what it is about and what kind of work it is.
  label: string;
  // The project's own color, used for the label, and a text color readable on it.
  color: string;
  onColor: string;
  summary: string;
  role: string;
  platforms: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: 'goler',
    title: 'Goler',
    label: 'Restaurant safety app',
    color: '#bf0056',
    onColor: '#ffffff',
    summary:
      'Restaurant checks for travelers: reviews turned into a risk score and a verdict. App, website, venue dashboard and admin console.',
    role: 'Product Designer',
    platforms: 'iOS · Android · Web',
    year: '2026',
  },
  {
    slug: 'png-report',
    title: 'Crime and violence in Papua New Guinea',
    label: 'Crime report design',
    color: '#ffd200',
    onColor: '#0b0b0c',
    summary:
      'An unofficial redesign concept: a 36-page World Bank paper turned into a 10-page report and a 3-page factsheet.',
    role: 'Information Designer',
    platforms: 'Print · Report and factsheet',
    year: '2026',
  },
  {
    slug: 'duebook',
    title: 'Duebook',
    label: 'Invoice web app',
    color: '#1769c9',
    onColor: '#ffffff',
    summary:
      'Self-initiated concept: a web tool that shows which unpaid invoices to chase today, why they are stuck, and has an email ready to check.',
    role: 'Product Designer',
    platforms: 'Web · Self-initiated concept',
    year: '2026',
  },
  {
    slug: 'language-exchange',
    title: 'Montevideo Language Exchange',
    label: 'Brand identity',
    color: '#1e5c44',
    onColor: '#fdfcf3',
    summary: 'In Spanish, lengua means both tongue and language.',
    role: 'Self-initiated concept',
    platforms: 'For a real community',
    year: '2026',
  },
];
