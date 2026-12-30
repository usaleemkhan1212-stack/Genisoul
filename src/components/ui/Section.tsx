import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'ivory' | 'cream' | 'forest' | 'white' | 'sage'

interface SectionProps {
  id?: string
  tone?: Tone
  className?: string
  children: ReactNode
  /** Tighter vertical rhythm for secondary sections. */
  compact?: boolean
  grain?: boolean
  'aria-labelledby'?: string
}

const tones: Record<Tone, string> = {
  ivory: 'bg-ivory',
  cream: 'bg-cream',
  forest: 'bg-forest text-ivory',
  white: 'bg-white',
  sage: 'bg-sage-pale',
}

export function Section({ id, tone = 'ivory', className, children, compact, grain, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={rest['aria-labelledby']}
      className={cn(
        tones[tone],
        compact ? 'py-section-sm' : 'py-section',
        grain && 'texture-grain',
        className,
      )}
    >
      {children}
    </section>
  )
}
