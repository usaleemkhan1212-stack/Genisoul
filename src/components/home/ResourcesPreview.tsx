import { Container, Section, SectionHeader, Button } from '@/components/ui'
import { ArticleCard } from '@/components/ArticleCard'
import { articles, articleCategories } from '@/content/resources'
import { routes } from '@/content/site'

export function ResourcesPreview() {
  const [featured, ...rest] = articles
  return (
    <Section tone="white" aria-labelledby="resources-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="Resources" title="Knowledge That Helps You Grow." titleId="resources-title" />
          <ul className="reveal reveal-delay-1 flex flex-wrap gap-x-5 gap-y-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-stone lg:pb-2" aria-label="Topics">
            {articleCategories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <ArticleCard article={featured} featured className="reveal lg:col-span-7" />
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.slice(0, 2).map((a, i) => (
              <ArticleCard key={a.slug} article={a} className={i === 0 ? 'reveal reveal-delay-1' : 'reveal reveal-delay-2'} />
            ))}
          </div>
        </div>

        <div className="reveal mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.95rem] text-charcoal/75">
            Plain-language guides for everyday life. General information, not a substitute for professional assessment.
          </p>
          <Button to={routes.resources} variant="secondary" arrow>
            Explore Resources
          </Button>
        </div>
      </Container>
    </Section>
  )
}
