import { useState } from 'react'
import { Container, Section, PageHero, CtaBand } from '@/components/ui'
import { ArticleCard } from '@/components/ArticleCard'
import { useSeo } from '@/hooks/useSeo'
import { articles, articleCategories, type ArticleCategory } from '@/content/resources'
import { routes } from '@/content/site'
import { cn } from '@/utils/cn'

export function ResourcesPage() {
  useSeo({
    title: 'Resources & Learning',
    description:
      'Articles and guides on psychology, parenting, child development, emotional wellbeing and personal growth from Genisoul.',
  })
  const [active, setActive] = useState<ArticleCategory | 'All'>('All')
  const filtered = active === 'All' ? articles : articles.filter((a) => a.category === active)

  return (
    <>
      <PageHero
        eyebrow="Resources & learning"
        title="Knowledge That Helps You Grow."
        lede="Thoughtful, plain-language writing on psychology, parenting, child development, emotional wellbeing and personal growth. Articles are general information and are not a substitute for professional assessment."
      />
      <Section tone="ivory">
        <Container>
          <div className="reveal flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {(['All', ...articleCategories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={cn(
                  'rounded-full border px-4 py-2 text-[0.82rem] font-medium transition-colors duration-300',
                  active === c ? 'border-forest bg-forest text-ivory' : 'border-line bg-transparent text-charcoal/75 hover:border-forest hover:text-forest',
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {filtered.map((a, i) => (
              <li key={a.slug} className={cn('reveal', i % 3 === 1 && 'reveal-delay-1', i % 3 === 2 && 'reveal-delay-2')}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
          {filtered.length === 0 && <p className="mt-12 text-stone">No articles in this topic yet.</p>}
        </Container>
      </Section>
      <CtaBand title="Have a Question Only a Conversation Can Answer?" text="Articles inform. People help." primaryLabel="Get in touch" primaryTo={routes.contact} />
    </>
  )
}
