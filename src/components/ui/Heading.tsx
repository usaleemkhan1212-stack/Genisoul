import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Level = 1 | 2 | 3 | 4
interface HeadingProps {
  as?: Level
  size?: 'display' | 'h1' | 'h2' | 'h3' | 'h4'
  children: ReactNode
  className?: string
  id?: string
  tone?: 'forest' | 'ivory' | 'charcoal'
}

const sizeClass = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
}
const toneClass = { forest: 'text-forest', ivory: 'text-ivory', charcoal: 'text-charcoal' }

export function Heading({ as = 2, size = 'h2', children, className, id, tone = 'forest' }: HeadingProps) {
  const Tag = `h${as}` as const
  return (
    <Tag id={id} className={cn('font-serif', sizeClass[size], toneClass[tone], className)}>
      {children}
    </Tag>
  )
}
