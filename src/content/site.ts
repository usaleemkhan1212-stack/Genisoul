/**
 * Site-wide brand configuration.
 * Contact details are placeholders until confirmed — they are rendered as
 * "to be confirmed" labels rather than fake values.
 */
export const site = {
  name: 'Genisoul',
  tagline: 'Nurturing Minds. Empowering Lives.',
  purpose: 'Helping People Live Their Best Lives.',
  category: 'Human Development & Wellbeing',
  description:
    'Genisoul is a human development and wellbeing company founded on psychology and mental wellbeing. We support children, parents, individuals and families from Lahore, with online reach across Pakistan.',
  location: {
    city: 'Lahore',
    country: 'Pakistan',
    line: 'Based in Lahore. Connected across Pakistan.',
  },
  founder: {
    name: 'Amina Malik',
    role: 'Founder & Clinical Lead',
  },
  contact: {
    /** General information and other matters. */
    email: 'info@genisoul.com',
    /** Consultation enquiries — where the booking form is delivered. */
    enquiries: 'enquiries@genisoul.com',
    phone: '+92 328 4514204',
    whatsapp: '+92 328 4514204',
    address: '',
    hours: '',
  },
  social: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@aminamalik7873', icon: 'tiktok' },
    { label: 'Instagram', href: '', icon: 'instagram' },
    { label: 'Facebook', href: '', icon: 'facebook' },
    { label: 'LinkedIn', href: '', icon: 'linkedin' },
    { label: 'YouTube', href: '', icon: 'youtube' },
  ] as const,
}

export const routes = {
  home: '/',
  about: '/about',
  services: '/services',
  psychology: '/services/psychology-counselling',
  childDevelopment: '/services/child-development',
  family: '/services/parent-family-wellbeing',
  online: '/services/online-sessions',
  resources: '/resources',
  article: (slug: string) => `/resources/${slug}`,
  programmes: '/programmes',
  contact: '/contact',
  enquiry: '/book-a-consultation',
  privacy: '/privacy-policy',
} as const

export interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string; description: string }[]
}

export const navigation: NavItem[] = [
  { label: 'Home', href: routes.home },
  { label: 'About', href: routes.about },
  {
    label: 'Services',
    href: routes.services,
    children: [
      { label: 'Psychology & Counselling', href: routes.psychology, description: 'Support for emotional and mental wellbeing.' },
      { label: 'Child Development', href: routes.childDevelopment, description: 'Emotional, cognitive and social growth.' },
      { label: 'Parent & Family Wellbeing', href: routes.family, description: 'Relationships, parenting and family life.' },
      { label: 'Online Sessions', href: routes.online, description: 'Psychological support across Pakistan.' },
    ],
  },
  { label: 'Resources', href: routes.resources },
  { label: 'Programmes', href: routes.programmes },
  { label: 'Contact', href: routes.contact },
]

/** Future business divisions. Not operational — listed only on the About page as direction of travel. */
export const divisions = [
  { name: 'Genisoul Clinical Care', summary: 'Professional psychological care for individuals and families.', status: 'foundation' },
  { name: 'Genisoul Child Development', summary: 'Developmental support and guidance for children and parents.', status: 'foundation' },
  { name: 'Genisoul Learning', summary: 'Education, workshops and learning experiences.', status: 'planned' },
  { name: 'Genisoul for Business', summary: 'Wellbeing partnerships with schools and organisations.', status: 'planned' },
  { name: 'Genisoul Products', summary: 'Thoughtfully designed tools that support growth at home.', status: 'planned' },
] as const
