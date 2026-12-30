import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container, Section, Photo, Notice, Tag, CtaBand, Eyebrow, Heading } from '@/components/ui'
import { ArticleCard } from '@/components/ArticleCard'
import { useSeo } from '@/hooks/useSeo'
import { articles, getArticle } from '@/content/resources'
import { photos } from '@/content/images'
import { routes, site } from '@/content/site'

export function ArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticle(slug)

  useSeo({
    title: article ? (article.status === 'draft' ? `${article.title} (Draft)` : article.title) : 'Article',
    description: article ? article.excerpt : '',
    noIndex: article?.status === 'draft',
  })

  if (!article) return <Navigate to={routes.resources} replace />

  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 2)
  const fallback = articles.filter((a) => a.slug !== article.slug).slice(0, 2)
  const more = related.length ? related : fallback
  const isDraft = article.status === 'draft'

  return (
    <>
      <article>
        <header className="bg-cream texture-grain pt-10 pb-12 sm:pt-16">
          <Container size="narrow">
            <Link to={routes.resources} className="reveal inline-flex items-center gap-2 text-[0.85rem] font-medium text-stone hover:text-forest">
              <ArrowLeft aria-hidden className="h-4 w-4" /> All resources
            </Link>
            <div className="reveal reveal-delay-1 mt-8 flex items-center gap-3">
              <Tag>{article.category}</Tag>
              <span aria-hidden className="h-px w-6 bg-line" />
              <span className="text-[0.8rem] text-stone">{article.readTime}</span>
            </div>
            <Heading as={1} size="h1" className="reveal reveal-delay-1 mt-5">
              {article.title}
            </Heading>
            <p className="reveal reveal-delay-2 mt-6 text-lede text-charcoal/80">{article.excerpt}</p>
            <p className="reveal reveal-delay-2 mt-6 text-[0.85rem] text-stone">
              By the {site.name} team · General information, not a substitute for professional assessment
            </p>
          </Container>
        </header>

        <Container size="narrow" className="-mt-2">
          <Photo photo={photos[article.photo]} frame="organic" aspect="aspect-[16/9]" className="reveal mt-10" sizes="(min-width:840px) 840px, 100vw" />
        </Container>

        <Section tone="ivory" compact>
          <Container size="narrow">
            {isDraft ? (
              <>
                <Notice kind="preview" title="Draft — not yet published" className="reveal mb-10">
                  This article is in preparation and has not been reviewed for publication. The outline below shows what it will cover. Please do not treat it as clinical advice.
                </Notice>
                <div className="reveal prose-editorial">
                  <h2>What this article will cover</h2>
                  <ol>
                    {article.outline.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ol>
                </div>
              </>
            ) : (
              <div className="reveal prose-editorial">
                {article.body.map((para) =>
                  para.startsWith('## ') ? (
                    <h2 key={para}>{para.slice(3)}</h2>
                  ) : (
                    <p key={para.slice(0, 48)}>{para}</p>
                  ),
                )}
                <p>
                  If this topic is relevant to you now, you are welcome to <Link to={routes.contact}>get in touch</Link> — a conversation is often more helpful than an article.
                </p>
              </div>
            )}
          </Container>
        </Section>

        <Section tone="cream" compact aria-labelledby="more-title">
          <Container>
            <Eyebrow className="reveal mb-4">Continue reading</Eyebrow>
            <Heading as={2} size="h3" id="more-title" className="reveal">More from the library</Heading>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {more.map((a, i) => (
                <ArticleCard key={a.slug} article={a} className={i === 0 ? 'reveal' : 'reveal reveal-delay-1'} />
              ))}
            </div>
          </Container>
        </Section>
      </article>
      <CtaBand />
    </>
  )
}
