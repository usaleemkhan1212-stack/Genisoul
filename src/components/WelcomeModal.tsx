import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { Button } from '@/components/ui'
import { photos } from '@/content/images'
import { routes, site } from '@/content/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { cn } from '@/utils/cn'

/**
 * Welcome pop-up. Appears once per browser session, 8 seconds after the first
 * page is opened, and never on the enquiry or privacy pages. Change the image
 * by swapping the photo key below; copy is kept short and factual.
 */
const DELAY_MS = 8000
const STORAGE_KEY = 'genisoul-welcome-seen'
const photo = photos.philosophy
const skipOn = [routes.enquiry, routes.privacy]

export function WelcomeModal() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useLockBodyScroll(open)

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return
    if (skipOn.some((p) => pathname.startsWith(p))) return
    const t = window.setTimeout(() => {
      if (sessionStorage.getItem(STORAGE_KEY)) return
      sessionStorage.setItem(STORAGE_KEY, '1')
      returnFocus.current = document.activeElement as HTMLElement | null
      setOpen(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    }, DELAY_MS)
    return () => window.clearTimeout(t)
    // Only the first route matters: the timer must not restart on navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  function close() {
    setVisible(false)
    window.setTimeout(() => {
      setOpen(false)
      returnFocus.current?.focus?.()
    }, 450)
  }

  if (!open) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-[80] flex items-end justify-center p-0 transition-opacity duration-500 ease-editorial sm:items-center sm:p-6',
        visible ? 'opacity-100' : 'opacity-0',
      )}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div aria-hidden className="absolute inset-0 bg-forest-deep/60 backdrop-blur-[3px]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className={cn(
          'relative grid w-full max-w-[60rem] overflow-hidden bg-ivory shadow-[0_40px_90px_-30px_rgba(36,75,67,0.6)] transition-[transform,opacity] duration-[650ms] ease-editorial',
          'max-h-[92dvh] rounded-t-[1.5rem] sm:max-h-none sm:rounded-[1.5rem] md:grid-cols-[1.05fr_1fr]',
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-[0.98] opacity-0 sm:translate-y-4',
        )}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-forest shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:outline-terracotta md:bg-transparent md:shadow-none md:hover:bg-cream"
        >
          <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {/* Image */}
        <div className="relative h-[13rem] overflow-hidden sm:h-[16rem] md:h-auto md:min-h-[30rem]">
          <img
            src={photo.src}
            alt={photo.alt}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-transform duration-[2500ms] ease-editorial',
              visible ? 'scale-100' : 'scale-110',
            )}
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-ivory/0" />
          <span className="absolute bottom-5 left-6 font-serif text-[1.35rem] leading-tight text-ivory md:hidden">
            {site.tagline}
          </span>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center overflow-y-auto px-6 py-7 sm:px-10 sm:py-10 md:px-12 md:py-14">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-terracotta-deep">Welcome to {site.name}</p>
          <h2 id="welcome-title" className="mt-3 font-serif text-[2rem] leading-[1.08] text-forest sm:text-[2.5rem]">
            Begin where <span className="text-terracotta-deep">you</span> are.
          </h2>
          <p className="mt-4 max-w-[36ch] text-[0.98rem] leading-relaxed text-charcoal/80">
            Psychology, child development and family wellbeing support — in person in Lahore and online across Pakistan, in Urdu and English.
          </p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <Button to={routes.enquiry} arrow size="md" className="w-full whitespace-nowrap sm:w-auto">
              Book a consultation
            </Button>
            <Link
              to={routes.services}
              className="group/explore inline-flex items-center gap-2 text-[0.82rem] font-medium uppercase tracking-[0.14em] text-forest transition-colors hover:text-terracotta-deep"
            >
              Explore our services
              <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover/explore:translate-x-1" />
            </Link>
          </div>
          <p className="mt-6 hidden font-serif text-[1.05rem] italic text-forest/70 md:block">{site.tagline}</p>
        </div>
      </div>
    </div>
  )
}
