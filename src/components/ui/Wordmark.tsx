import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { site } from '@/content/site'

interface WordmarkProps {
  className?: string
  /** 'logo' renders the official SVG; 'type' renders the typographic fallback. */
  variant?: 'logo' | 'type'
  tone?: 'forest' | 'ivory'
  linked?: boolean
}

/**
 * Brand mark. The official logo is used by default: the forest version on
 * light backgrounds, the ivory version (genisoul-logo-ivory.svg) on dark ones.
 * A lowercase typographic wordmark is retained as a fallback.
 */
export function Wordmark({ className, variant = 'logo', tone = 'forest', linked = true }: WordmarkProps) {
  const inner =
    variant === 'logo' ? (
      <img
        src={tone === 'ivory' ? '/brand/genisoul-logo-ivory.svg' : '/brand/genisoul-logo.svg'}
        alt={site.name}
        width={1080}
        height={318}
        className={cn('h-10 w-auto sm:h-11', className)}
      />
    ) : (
      <span
        className={cn(
          'font-serif text-[1.9rem] leading-none tracking-[-0.02em] lowercase',
          tone === 'ivory' ? 'text-ivory' : 'text-forest',
          className,
        )}
      >
        geni<span className={tone === 'ivory' ? 'text-sage' : 'text-sage'}>soul</span>
      </span>
    )

  if (!linked) return inner
  return (
    <Link to="/" aria-label={`${site.name} — home`} className="inline-flex items-center">
      {inner}
    </Link>
  )
}
