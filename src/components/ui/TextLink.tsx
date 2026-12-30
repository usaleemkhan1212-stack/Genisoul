import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'

interface TextLinkProps {
  to: string
  children: ReactNode
  className?: string
  tone?: 'forest' | 'ivory' | 'terracotta'
}

const tones = {
  forest: 'text-forest hover:text-forest-deep',
  ivory: 'text-ivory hover:text-white',
  terracotta: 'text-terracotta-deep hover:text-terracotta',
}

/** Editorial inline link with a sliding underline and arrow. */
export function TextLink({ to, children, className, tone = 'forest' }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-2 font-sans font-medium text-[0.95rem] transition-colors duration-300',
        tones[tone],
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-100 bg-current opacity-40 transition-transform duration-500 ease-editorial group-hover:scale-x-0"
        />
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-editorial delay-100 group-hover:scale-x-100"
        />
      </span>
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
    </Link>
  )
}
