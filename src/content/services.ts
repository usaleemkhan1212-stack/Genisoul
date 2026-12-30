import type { PhotoKey } from './images'
import { routes } from './site'

/**
 * Service definitions drive the homepage services section, the navigation
 * dropdown and each dedicated service page.
 *
 * All clinical descriptions are editable and remain subject to professional
 * confirmation by the clinical lead before they are treated as final.
 */
export type Availability = 'available' | 'enquire' | 'coming-soon'

export interface ServiceArea {
  title: string
  description: string
}

export interface Service {
  slug: string
  href: string
  name: string
  shortName: string
  eyebrow: string
  summary: string
  headline: string
  intro: string
  photo: PhotoKey
  secondaryPhoto: PhotoKey
  availability: Availability
  whoFor: string[]
  areas: ServiceArea[]
  howItWorks: string[]
  note: string
  faq: { q: string; a: string }[]
}

export const availabilityLabel: Record<Availability, string> = {
  available: 'Enquiries open',
  enquire: 'Enquire for availability',
  'coming-soon': 'Coming soon',
}

export const services: Service[] = [
  {
    slug: 'psychology-counselling',
    href: routes.psychology,
    name: 'Psychology & Counselling',
    shortName: 'Psychology',
    eyebrow: 'Mind',
    summary:
      'Professional psychological support for adults and young people navigating stress, anxiety, low mood, life transitions and emotional difficulties.',
    headline: 'A Space to Be Heard.',
    intro:
      'Counselling offers a confidential, non-judgemental space to understand what you are experiencing and to work towards feeling better. Sessions are led by a qualified clinical professional and shaped around you.',
    photo: 'counselling',
    secondaryPhoto: 'hands',
    availability: 'enquire',
    whoFor: [
      'Adults experiencing stress, anxiety, low mood or burnout',
      'Young people facing emotional or academic pressure',
      'Anyone navigating grief, change or a difficult life transition',
      'People who simply want to understand themselves better',
    ],
    areas: [
      { title: 'Anxiety & stress', description: 'Understanding patterns of worry and building practical ways to manage them.' },
      { title: 'Low mood', description: 'Support for persistent sadness, loss of motivation and feeling stuck.' },
      { title: 'Life transitions', description: 'Adjusting to change — new roles, relationships, loss or relocation.' },
      { title: 'Emotional wellbeing', description: 'Developing self-awareness, resilience and healthier ways of coping.' },
    ],
    howItWorks: [
      'Submit an enquiry with basic contact details. No clinical information is requested online.',
      'We arrange an initial conversation to understand your needs and confirm suitability.',
      'If counselling is appropriate, sessions are scheduled in person in Lahore or online.',
    ],
    note:
      'Counselling is not a substitute for emergency care. If you or someone else is in immediate danger, please contact local emergency services.',
    faq: [
      { q: 'Is what I share confidential?', a: 'Yes. Confidentiality is a core professional obligation, with limited exceptions relating to safety that are explained at the start of any work together.' },
      { q: 'How many sessions will I need?', a: 'This varies from person to person and is agreed together following an initial assessment. We do not promise fixed outcomes or timelines.' },
      { q: 'Do you offer sessions in Urdu?', a: 'Yes. Sessions are offered in both Urdu and English, and you can switch between them freely — whichever helps you express yourself most comfortably.' },
    ],
  },
  {
    slug: 'child-development',
    href: routes.childDevelopment,
    name: 'Child Development',
    shortName: 'Child Development',
    eyebrow: 'Growth',
    summary:
      'Supporting children’s emotional, cognitive and social development — and guiding parents through every stage of that journey.',
    headline: 'Small Steps Today. Greater Possibilities Tomorrow.',
    intro:
      'Childhood is where so much begins. Our child development work focuses on understanding each child as an individual — their strengths, their challenges and the environment around them — and on supporting parents to nurture their growth with confidence.',
    photo: 'childPlay',
    secondaryPhoto: 'childrenLearning',
    availability: 'enquire',
    whoFor: [
      'Parents with questions about their child’s emotional or social development',
      'Children who find school, friendships or big feelings difficult',
      'Families wanting guidance on learning, behaviour and routines',
      'Parents who want to understand their child more deeply',
    ],
    areas: [
      { title: 'Emotional development', description: 'Helping children recognise, express and manage feelings in healthy ways.' },
      { title: 'Social skills & friendships', description: 'Building confidence in play, sharing, communication and belonging.' },
      { title: 'Learning & attention', description: 'Understanding how a child learns best and what support may help at home and school.' },
      { title: 'Parent guidance', description: 'Practical, compassionate guidance for the adults who know the child best.' },
    ],
    howItWorks: [
      'A parent or guardian submits an enquiry. We never collect a child’s details through the public form.',
      'An initial conversation with the parent helps us understand the concern and whether our support is appropriate.',
      'Where suitable, a developmental assessment and personalised support plan are discussed and agreed with the family.',
    ],
    note:
      'Child development support is tailored following professional assessment. Where a child’s needs fall outside our scope, we will say so and help signpost appropriate services.',
    faq: [
      { q: 'At what age can a child be seen?', a: 'Age ranges will be confirmed at the enquiry stage, as suitability depends on the nature of the concern and the service offered.' },
      { q: 'Do parents attend sessions?', a: 'Parents are central to child development work. The level of involvement is agreed together and depends on the child’s age and needs.' },
      { q: 'Do you provide formal diagnoses?', a: 'Any assessment or diagnostic work is carried out only by appropriately qualified professionals, and only where it is clinically appropriate. This website does not provide diagnoses.' },
    ],
  },
  {
    slug: 'parent-family-wellbeing',
    href: routes.family,
    name: 'Parent & Family Wellbeing',
    shortName: 'Family',
    eyebrow: 'Connection',
    summary:
      'Guidance for parents and families seeking stronger relationships, calmer homes and more confident, connected parenting.',
    headline: 'Stronger Together.',
    intro:
      'Family life is rich, demanding and rarely straightforward. Parent and family wellbeing support helps parents and caregivers understand the dynamics in their home, communicate more effectively and build relationships that hold steady through change.',
    photo: 'familyField',
    secondaryPhoto: 'familyCouch',
    availability: 'enquire',
    whoFor: [
      'Parents feeling overwhelmed, uncertain or stretched thin',
      'Families navigating conflict, change or difficult transitions',
      'Couples wanting to parent more consistently together',
      'Caregivers seeking support for their own wellbeing',
    ],
    areas: [
      { title: 'Parenting guidance', description: 'Understanding your child’s behaviour and responding with calm, consistent care.' },
      { title: 'Family relationships', description: 'Improving communication and connection between parents, children and siblings.' },
      { title: 'Caregiver wellbeing', description: 'Because the wellbeing of the whole family begins with the people holding it together.' },
      { title: 'Transitions & change', description: 'Support through new arrivals, separation, relocation, loss and other family change.' },
    ],
    howItWorks: [
      'Submit an enquiry on behalf of your family with adult contact details only.',
      'We arrange an initial conversation to understand your situation and what you hope to change.',
      'Support may take the form of parent guidance, family sessions or a combination, agreed together.',
    ],
    note:
      'Family wellbeing support is shaped by professional assessment. The format and participants involved are agreed with the family and may change as needs evolve.',
    faq: [
      { q: 'Does the whole family need to attend?', a: 'Not necessarily. Some work is with parents alone, some includes children, and this is decided together based on what is most helpful.' },
      { q: 'Can we attend online?', a: 'Online options may be available depending on suitability. See Online Sessions for more detail.' },
    ],
  },
  {
    slug: 'online-sessions',
    href: routes.online,
    name: 'Online Psychology Sessions',
    shortName: 'Online Sessions',
    eyebrow: 'Potential',
    summary:
      'Making psychological support more accessible through secure online consultations across Pakistan, subject to professional suitability.',
    headline: 'Support Beyond Boundaries.',
    intro:
      'Not everyone can reach a clinic in Lahore, and not everyone wants to. Online sessions aim to make professional psychological support available to individuals and families across Pakistan, wherever they are — with the same care, confidentiality and professional standards as in-person work.',
    photo: 'onlineCall',
    secondaryPhoto: 'onlineDesk',
    availability: 'enquire',
    whoFor: [
      'Individuals outside Lahore seeking professional support',
      'Parents who need flexible, home-based consultations',
      'People with mobility, time or privacy considerations',
      'Existing clients continuing support while travelling',
    ],
    areas: [
      { title: 'Individual consultations', description: 'One-to-one sessions for adults and, where appropriate, young people.' },
      { title: 'Parent consultations', description: 'Guidance sessions for parents without the need to travel.' },
      { title: 'Follow-up support', description: 'Continuity of care between in-person appointments.' },
      { title: 'Accessibility', description: 'Reaching families in cities and regions without nearby specialist services.' },
    ],
    howItWorks: [
      'Submit an enquiry and select “online” as your preferred format.',
      'We confirm whether online support is suitable for your needs, which depends on professional judgement and applicable requirements.',
      'Sessions are held over a secure video platform, with details shared privately before your first appointment.',
    ],
    note:
      'Online sessions are offered subject to professional suitability and applicable requirements. Some concerns are better supported in person, and we will advise honestly if that is the case.',
    faq: [
      { q: 'Is online counselling as effective as in person?', a: 'For many people and many concerns, online support can be very helpful. Suitability is assessed individually, and we will recommend in-person support where that is more appropriate.' },
      { q: 'What do I need?', a: 'A private space, a stable internet connection and a device with a camera and microphone.' },
      { q: 'Which language are online sessions in?', a: 'Urdu or English — your choice, and you are welcome to move between the two during a session.' },
      { q: 'Is the platform secure?', a: 'Platform details, privacy and security arrangements are shared before your first session and are selected with confidentiality in mind.' },
    ],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
