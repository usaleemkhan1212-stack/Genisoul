import type { LucideIcon } from 'lucide-react'
import { Brain, Sprout, HeartHandshake, Sun } from 'lucide-react'

export interface Pillar {
  id: string
  name: string
  strap: string
  description: string
  icon: LucideIcon
  numeral: string
}

export const pillars: Pillar[] = [
  {
    id: 'mind',
    name: 'Mind',
    strap: 'Psychology, mental health and emotional wellbeing',
    description:
      'Understanding how we think, feel and cope — and offering professional support when life feels heavier than it should.',
    icon: Brain,
    numeral: 'I',
  },
  {
    id: 'growth',
    name: 'Growth',
    strap: 'Child development, learning and personal growth',
    description:
      'Nurturing the emotional, cognitive and social foundations that help children — and adults — keep growing at every age.',
    icon: Sprout,
    numeral: 'II',
  },
  {
    id: 'connection',
    name: 'Connection',
    strap: 'Relationships, parenting and family wellbeing',
    description:
      'Strengthening the bonds between parents, children and partners, because wellbeing is rarely a solitary journey.',
    icon: HeartHandshake,
    numeral: 'III',
  },
  {
    id: 'potential',
    name: 'Potential',
    strap: 'Education, experiences and tools that help people thrive',
    description:
      'Creating learning, experiences and thoughtfully designed products that help people move towards the lives they want.',
    icon: Sun,
    numeral: 'IV',
  },
]
