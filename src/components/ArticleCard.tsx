import { Link } from 'react-router-dom'
import { Photo, Tag } from '@/components/ui'
import type { Article } from '@/content/resources'
import { photos } from '@/content/images'
import { routes } from '@/content/site'
import { cn } from '@/utils/cn'

interface ArticleCardProps {
  article: Article
  /** Destination override; defaults to the Resources article route. */
  to?: string
  /** Optional meta shown in place of read time (e.g. a date). */
  meta?: string
  featured?: boolean
  className?: string
}

export function ArticleCard({ article, to, meta, featured, className }: ArticleCardProps) {
  return (
    <article className={cn('group', className)}>
      <Link to={to ?? routes.article(article.slug)} className="block">
        <Photo
          photo={photos[article.photo]}
          frame={featured ? 'organic' : 'soft'}
          aspect={featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}
          sizes={featured ? '(min-width:1024px) 60vw, 100vw' : '(min-width:1024px) 30vw, 100vw'}
          imgClassName="transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.04]"
        />
        <div className="mt-5 flex items-center gap-3">
          <Tag>{article.category}</Tag>
          <span aria-hidden className="h-px w-6 bg-line" />
          <span className="text-[0.78rem] text-stone">{meta ?? article.readTime}</span>
          {article.status === 'draft' && (
            <span className="ml-auto rounded-full border border-line px-2.5 py-0.5 text-[0.66rem] font-medium uppercase tracking-[0.14em] text-stone">
              Draft
            </span>
          )}
        </div>
        <h3 className={cn('mt-3 font-serif text-forest transition-colors group-hover:text-forest-soft', featured ? 'text-h2' : 'text-h4 sm:text-[1.4rem]')}>
          {article.title}
        </h3>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-charcoal/75">{article.excerpt}</p>
      </Link>
    </article>
  )
}
