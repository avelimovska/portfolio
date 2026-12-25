// Each project gets a card on the home page and its own page at /work/<slug>.
// Add a new project here and create src/pages/work/<slug>.astro.
// The home page shows them in this order: a tile in the hero and a full-width panel below.
// The pictures for each panel live in src/components/ProjectPanel.astro.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  platforms: string;
  year: string;
  // Soft background of the tile and the panel. All tints share one lightness, so the projects sit together.
  tint: string;
};

export const projects: Project[] = [
  {
    slug: 'goler',
    title: 'Goler',
    summary:
      'Restaurant checks for travelers: reviews turned into a risk score and a verdict. App, website, venue dashboard and admin console.',
    role: 'Product Designer',
    platforms: 'iOS · Android · Web',
    year: '2026',
    tint: '#F8D9E5',
  },
  {
    slug: 'png-report',
    title: 'Crime and violence in Papua New Guinea',
    summary:
      'An unofficial redesign concept: a 36-page World Bank paper turned into a 10-page report and a 3-page factsheet.',
    role: 'Information Designer',
    platforms: 'Print · Report and factsheet',
    year: '2026',
    tint: '#FBE9A6',
  },
  {
    slug: 'duebook',
    title: 'Duebook',
    summary:
      'Self-initiated concept: a web tool that shows which unpaid invoices to chase today, why they are stuck, and has an email ready to check.',
    role: 'Product Designer',
    platforms: 'Web · Self-initiated concept',
    year: '2026',
    tint: '#CFE1F5',
  },
];
