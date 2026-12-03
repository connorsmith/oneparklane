export const SITE = {
  name: 'One Park Lane',
  tagline: 'An unofficial guide for residents, visitors and neighbours',
  description:
    'Unofficial community website for One Park Lane (Strata Plan BCS1128), 170 West 1st Street, North Vancouver, BC. Building information and a visitor guide.',
  strataPlan: 'BCS1128',
  conciergeHours: 'Monday to Friday, 8 am to 4 pm',
  propertyManager: { name: 'Stratawest Management Ltd.', url: 'https://www.stratawest.com/' },
  address: {
    street: '170 West 1st Street',
    city: 'North Vancouver',
    province: 'BC',
    postalCode: 'V7M 3P2',
    neighbourhood: 'Lower Lonsdale',
  },
  coordinates: { lat: 49.3132309, lon: -123.0810854 },
  repo: 'https://github.com/connorsmith/oneparklane',
  branch: 'main',
} as const;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'The Building' },
  { href: '/visitors/', label: 'Visitors' },
] as const;

export const fullAddress = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.province} ${SITE.address.postalCode}`;

export const editUrl = (repoPath: string) => `${SITE.repo}/edit/${SITE.branch}/${repoPath}`;

export const newIssueUrl = (template = 'correction.yml', title = '') =>
  `${SITE.repo}/issues/new?template=${template}${title ? `&title=${encodeURIComponent(title)}` : ''}`;
