import type { PhotoKey } from './images'

/**
 * Workshops & programmes.
 *
 * Genisoul is in its launch phase: no programme has confirmed dates, venues
 * or pricing yet, so every entry is listed as "coming soon" with a
 * notify-me option. Nothing below is fabricated.
 *
 * ADMIN NOTE — publishing a programme run:
 *   Add one or more `runs` to a programme. Each run can carry its dates,
 *   time, venue or online link, delivery format, price, capacity and a
 *   registration link. Any field left out is simply not shown. Once a
 *   programme has at least one run, set its `status` to 'open' (or 'full'
 *   when capacity is reached) and the page switches from "Notify me" to the
 *   run details and registration automatically. This structure maps one-to-one
 *   onto a future CMS or database table.
 */
export type ProgrammeStatus = 'coming-soon' | 'open' | 'full'
export type DeliveryFormat = 'in-person' | 'online' | 'hybrid'

export interface ProgrammeRun {
  /** ISO date, e.g. '2027-03-14'. */
  startDate?: string
  endDate?: string
  /** Free text, e.g. 'Saturdays, 11:00–13:00'. */
  time?: string
  venue?: string
  delivery?: DeliveryFormat
  /** Display price, e.g. 'PKR 12,000' or 'Free'. */
  price?: string
  capacity?: number
  /** External registration or payment link; omit to route through the contact page. */
  registrationUrl?: string
}

export interface Programme {
  slug: string
  title: string
  audience: string
  /** Planned delivery, worded honestly until runs are confirmed. */
  plannedDelivery: string
  summary: string
  description: string
  photo: PhotoKey
  pillar: 'Mind' | 'Growth' | 'Connection' | 'Potential'
  status: ProgrammeStatus
  runs: ProgrammeRun[]
}

export const programmes: Programme[] = [
  {
    slug: 'parenting-and-child-development-workshops',
    title: 'Parenting & Child Development Workshops',
    audience: 'Parents & caregivers',
    plannedDelivery: 'In person in Lahore and online across Pakistan',
    summary: 'Helping parents understand and support their children’s emotional, behavioural, cognitive and social development.',
    description:
      'Practical, psychology-informed workshops on how children grow and what they need from the adults around them — from early years through adolescence. Each session pairs developmental insight with everyday strategies you can use at home.',
    photo: 'childrenLearning',
    pillar: 'Growth',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'mindful-parenting-programmes',
    title: 'Mindful Parenting Programmes',
    audience: 'Parents & caregivers',
    plannedDelivery: 'In person in Lahore and online across Pakistan',
    summary: 'Building healthier parent–child relationships and positive parenting strategies.',
    description:
      'A programme for parents who want to respond to their children with more calm, clarity and connection. It explores attention, emotional regulation and the small daily moments that shape a child’s sense of security.',
    photo: 'programmeMindfulParenting',
    pillar: 'Connection',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'screen-free-learning-and-meaningful-play',
    title: 'Screen-Free Learning & Meaningful Play',
    audience: 'Children, with parent involvement',
    plannedDelivery: 'In person in Lahore',
    summary: 'Encouraging creativity, learning and healthy developmental habits in children.',
    description:
      'Hands-on sessions built around play, making and exploring — the activities through which children learn best. Parents take away ideas for screen-free routines that support attention, imagination and social skills.',
    photo: 'programmePlay',
    pillar: 'Growth',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'mental-health-and-emotional-wellbeing-workshops',
    title: 'Mental Health & Emotional Wellbeing Workshops',
    audience: 'Adults',
    plannedDelivery: 'In person in Lahore and online across Pakistan',
    summary: 'Promoting emotional awareness, resilience and stress management.',
    description:
      'An accessible introduction to looking after your own mind: recognising stress and low mood early, understanding emotions, and building the habits and boundaries that protect wellbeing over the long term.',
    photo: 'programmeWellbeing',
    pillar: 'Mind',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'personal-growth-and-human-development-programmes',
    title: 'Personal Growth & Human Development Programmes',
    audience: 'Adults',
    plannedDelivery: 'Online across Pakistan, with in-person sessions in Lahore',
    summary: 'Supporting self-awareness, confidence and personal wellbeing.',
    description:
      'Structured programmes for people who want to understand themselves better, grow in confidence and move towards what matters to them — drawing on psychology, reflection and the company of others on a similar path.',
    photo: 'programmeGrowth',
    pillar: 'Potential',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'school-and-educational-institution-programmes',
    title: 'School & Educational Institution Programmes',
    audience: 'Schools, teachers, students & parents',
    plannedDelivery: 'On site at schools in Lahore, with online elements across Pakistan',
    summary: 'Supporting students, teachers and parents through psychology and developmental education.',
    description:
      'Programmes designed with schools: wellbeing and developmental sessions for students, awareness and classroom strategies for teachers, and parent education evenings. Each partnership is shaped around the institution’s needs.',
    photo: 'programmeSchools',
    pillar: 'Potential',
    status: 'coming-soon',
    runs: [],
  },
  {
    slug: 'corporate-wellbeing-programmes',
    title: 'Corporate Wellbeing Programmes',
    audience: 'Organisations & teams',
    plannedDelivery: 'On site in Lahore and online across Pakistan',
    summary: 'Supporting workplace mental health and employee wellbeing as part of our future expansion.',
    description:
      'Part of the planned Genisoul for Business division: psychologically informed sessions on stress, resilience and healthy working relationships, built for teams and leaders who want wellbeing to be more than a policy.',
    photo: 'meeting',
    pillar: 'Mind',
    status: 'coming-soon',
    runs: [],
  },
]

export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug)

export const formatRunDates = (run: ProgrammeRun) => {
  const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  if (run.startDate && run.endDate && run.startDate !== run.endDate) return `${fmt(run.startDate)} – ${fmt(run.endDate)}`
  if (run.startDate) return fmt(run.startDate)
  return undefined
}
