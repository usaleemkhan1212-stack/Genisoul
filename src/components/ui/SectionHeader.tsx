import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'
import { Heading } from './Heading'
import { cn } from '@/utils/cn'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleId?: string
  lede?: ReactNode
  align?: 'left' | 'center'
  tone?: 'forest' | 'ivory'
  className?: string
  size?: 'h1' | 'h2'
}

export function SectionHeader({ eyebrow, title, titleId, lede, align = 'left', tone = 'forest', className, size = 'h2' }: SectionHeaderProps) {
  const ivory = tone === 'ivory'
  return (
    <div className={cn('reveal max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow tone={ivory ? 'ivory' : 'terracotta'} className="mb-5">{eyebrow}</Eyebrow>}
      <Heading as={2} size={size} id={titleId} tone={ivory ? 'ivory' : 'forest'}>
        {title}
      </Heading>
      {lede && (
        <p className={cn('mt-6 text-lede', ivory ? 'text-ivory/80' : 'text-charcoal/80')}>{lede}</p>
      )}
    </div>
  )
}
