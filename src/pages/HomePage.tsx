import { useSeo } from '@/hooks/useSeo'
import { Hero } from '@/components/home/Hero'
import { Philosophy } from '@/components/home/Philosophy'
import { Pillars } from '@/components/home/Pillars'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { ChildDevelopmentFeature } from '@/components/home/ChildDevelopmentFeature'
import { Approach } from '@/components/home/Approach'
import { FounderIntro } from '@/components/home/FounderIntro'
import { ResourcesPreview } from '@/components/home/ResourcesPreview'
import { OnlineSupport } from '@/components/home/OnlineSupport'
import { CtaBand } from '@/components/ui'

export function HomePage() {
  useSeo({
    title: 'Genisoul — Helping People Live Their Best Lives',
    description:
      'Genisoul is a human development and wellbeing company in Lahore, Pakistan. Psychology and counselling, child development, parent and family wellbeing, and online sessions across Pakistan.',
  })
  return (
    <>
      <Hero />
      <Philosophy />
      <Pillars />
      <ServicesOverview />
      <ChildDevelopmentFeature />
      <Approach />
      <FounderIntro />
      <ResourcesPreview />
      <OnlineSupport />
      <CtaBand />
    </>
  )
}
