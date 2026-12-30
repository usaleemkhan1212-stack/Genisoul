import type { ReactNode } from 'react'
import { Container } from './Container'
import { Eyebrow } from './Eyebrow'
import { Heading } from './Heading'
import { Photo } from './Photo'
import type { Photo as PhotoType } from '@/content/images'
import { cn } from '@/utils/cn'

interface PageHeroProps {
  eyebrow?: string
  title: string
  lede?: ReactNode
  photo?: PhotoType
  children?: ReactNode
  tone?: 'ivory' | 'cream' | 'forest'
  align?: 'left' | 'center'
}

/** Consistent inner-page opening: eyebrow, large serif title, lede, optional photograph. */
export function PageHero({ eyebrow, title, lede, photo, children, tone = 'cream', align = 'left' }: PageHeroProps) {
  const forest = tone === 'forest'
  return (
    <header className={cn('texture-grain pt-10 pb-section-sm sm:pt-16', forest ? 'bg-forest text-ivory' : tone === 'cream' ? 'bg-cream' : 'bg-ivory')}>
      <Container>
        <div className={cn('grid gap-10 lg:gap-16', photo ? 'lg:grid-cols-12 lg:items-end' : '', align === 'center' && 'text-center')}>
          <div className={cn('reveal', photo ? 'lg:col-span-7' : 'max-w-3xl', align === 'center' && 'mx-auto')}>
            {eyebrow && <Eyebrow tone={forest ? 'ivory' : 'terracotta'} className="mb-6">{eyebrow}</Eyebrow>}
            <Heading as={1} size="h1" tone={forest ? 'ivory' : 'forest'}>
              {title}
            </Heading>
            {lede && <p className={cn('mt-7 max-w-2xl text-lede', forest ? 'text-ivory/80' : 'text-charcoal/80', align === 'center' && 'mx-auto')}>{lede}</p>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {photo && (
            <div className="reveal reveal-delay-1 lg:col-span-5">
              <Photo photo={photo} frame="organic-alt" aspect="aspect-[5/4] lg:aspect-[4/5]" priority sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
          )}
        </div>
      </Container>
    </header>
  )
}
