import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface EyebrowProps {
  children: ReactNode
  className?: string
  tone?: 'forest' | 'terracotta' | 'sage' | 'ivory'
}

const tones = {
  forest: 'text-forest',
  terracotta: 'text-terracotta-deep',
  sage: 'text-sage',
  ivory: 'text-sage-light',
}

export function Eyebrow({ children, className, tone = 'terracotta' }: EyebrowProps) {
  return (
    <p className={cn('font-sans text-eyebrow font-medium uppercase', tones[tone], className)}>
      {children}
    </p>
  )
}
