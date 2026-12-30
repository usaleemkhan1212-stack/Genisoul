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
 * Brand mark. The official logo (public/brand/genisoul-logo.svg) is used by
 * default; a lowercase typographic wordmark is retained as a fallback for
 * contexts where the logo cannot be used (e.g. dark backgrounds).
 */
export function Wordmark({ className, variant = 'logo', tone = 'forest', linked = true }: WordmarkProps) {
  const inner =
    variant === 'logo' && tone === 'forest' ? (
      <img
        src="/brand/genisoul-logo.svg"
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
