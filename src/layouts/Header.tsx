import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { navigation, routes, site } from '@/content/site'
import { services } from '@/content/services'
import { photos } from '@/content/images'
import { Wordmark, Container, SocialIcon } from '@/components/ui'
import { cn } from '@/utils/cn'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'


export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [menuPreview, setMenuPreview] = useState(0)
  const closeTimer = useRef<number | null>(null)
  const hoverOpened = useRef(false)
  const { pathname } = useLocation()
  const activeServiceIndex = Math.max(0, services.findIndex((s) => pathname.startsWith(s.href)))
  const navRef = useRef<HTMLElement>(null)

  useLockBodyScroll(mobileOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setMenuPreview(activeServiceIndex)
  }, [pathname, activeServiceIndex])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 180)
  }
  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }

  const linkBase =
    'group/link relative inline-flex items-center gap-1.5 py-2 font-sans text-[0.78rem] font-medium uppercase tracking-[0.16em] text-charcoal/80 transition-colors duration-300 hover:text-forest'
  const dot =
    'before:absolute before:-bottom-1 before:left-1/2 before:h-1.5 before:w-1.5 before:-translate-x-1/2 before:scale-0 before:rounded-full before:bg-terracotta before:transition-transform before:duration-300 before:ease-editorial hover:before:scale-100'
  const linkActive = 'text-forest before:scale-100'

  const phoneHref = `tel:${site.contact.phone.replace(/\s+/g, '')}`
  const liveSocial = site.social.filter((s) => s.href)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50">
        {/* Utility strip — collapses on scroll */}
        <div
          className={cn(
            'hidden overflow-hidden bg-forest-deep text-ivory/80 transition-[height,opacity] duration-500 ease-editorial lg:block',
            scrolled ? 'h-0 opacity-0' : 'h-9 opacity-100',
          )}
          aria-hidden={scrolled}
        >
          <Container size="wide" className="flex h-9 items-center justify-between text-[0.72rem] tracking-[0.08em]">
            <p className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="h-3.5 w-3.5 text-sage" />
              {site.location.line}
            </p>
            <div className="flex items-center gap-6">
              <a href={phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-ivory" tabIndex={scrolled ? -1 : 0}>
                <Phone aria-hidden className="h-3.5 w-3.5 text-sage" />
                {site.contact.phone}
              </a>
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-ivory" tabIndex={scrolled ? -1 : 0}>
                <Mail aria-hidden className="h-3.5 w-3.5 text-sage" />
                {site.contact.email}
              </a>
              {liveSocial.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex items-center transition-colors hover:text-ivory"
                  tabIndex={scrolled ? -1 : 0}
                >
                  <SocialIcon name={s.icon} className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </Container>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            'relative border-b transition-[background-color,border-color,box-shadow] duration-500 ease-editorial',
            scrolled
              ? 'border-line/80 bg-ivory/85 shadow-[0_12px_40px_-24px_rgba(36,75,67,0.35)] backdrop-blur-xl'
              : 'border-transparent bg-ivory',
          )}
        >
          <Container size="wide">
            <nav
              ref={navRef}
              aria-label="Primary"
              className={cn(
                'grid grid-cols-[1fr_auto] items-center gap-6 transition-[height] duration-500 ease-editorial lg:grid-cols-[1fr_auto_1fr]',
                scrolled ? 'h-[68px] sm:h-[72px]' : 'h-[76px] sm:h-[92px]',
              )}
            >
              <div className="flex items-center">
                <Wordmark className={cn('transition-[height] duration-500 ease-editorial', scrolled ? 'h-8 sm:h-9' : 'h-10 sm:h-12')} />
              </div>

              {/* Desktop navigation — centred */}
              <ul className="hidden items-center gap-8 lg:flex">
                {navigation.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      onMouseEnter={() => {
                        cancelClose()
                        hoverOpened.current = true
                        setOpenMenu(item.label)
                      }}
                      onMouseLeave={() => {
                        hoverOpened.current = false
                        scheduleClose()
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={openMenu === item.label}
                        aria-haspopup="true"
                        aria-controls={`menu-${item.label}`}
                        onClick={() => setOpenMenu((cur) => (cur === item.label && !hoverOpened.current ? null : item.label))}
                        className={cn(linkBase, dot, pathname.startsWith(item.href) && linkActive)}
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden
                          className={cn('h-3 w-3 transition-transform duration-300', openMenu === item.label && 'rotate-180')}
                        />
                      </button>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <NavLink
                        to={item.href}
                        end={item.href === '/'}
                        className={({ isActive }) => cn(linkBase, dot, isActive && linkActive)}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>

              {/* Right: CTA + mobile toggle */}
              <div className="flex items-center justify-end gap-3">
                <Link
                  to={routes.enquiry}
                  className="group hidden shrink-0 items-center gap-3 whitespace-nowrap rounded-full border border-forest bg-forest py-1.5 pl-5 pr-1.5 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-ivory transition-[background-color,color] duration-300 ease-editorial hover:bg-transparent hover:text-forest sm:inline-flex"
                >
                  Book a Consultation
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-terracotta text-white transition-transform duration-300 ease-editorial group-hover:rotate-45">
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </span>
                </Link>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-forest transition-colors hover:border-forest lg:hidden"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav"
                  aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                  onClick={() => setMobileOpen((v) => !v)}
                >
                  {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
                </button>
              </div>
            </nav>
          </Container>

          {/* Services mega panel */}
          {navigation
            .filter((n) => n.children)
            .map((item) => (
              <div
                key={item.label}
                id={`menu-${item.label}`}
                onMouseEnter={cancelClose}
                onMouseLeave={() => {
                  hoverOpened.current = false
                  scheduleClose()
                }}
                className={cn(
                  'absolute inset-x-0 top-full hidden border-b border-line bg-ivory transition-[opacity,transform,visibility] duration-300 ease-editorial lg:block',
                  openMenu === item.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <Container size="wide" className="grid grid-cols-12 gap-x-12 py-12">
                  {/* Intro */}
                  <div className="col-span-3 flex flex-col pr-6">
                    <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-terracotta-deep">Our services</p>
                    <p className="mt-4 font-serif text-[1.75rem] leading-[1.15] text-forest">Here for every stage of life.</p>
                    <p className="mt-4 max-w-[26ch] text-[0.9rem] leading-relaxed text-charcoal/70">
                      Professional, compassionate support for children, parents, individuals and families — in person in Lahore and online across Pakistan.
                    </p>
                    <div className="mt-auto flex flex-col gap-3 pt-8">
                      <Link
                        to={item.href}
                        tabIndex={openMenu === item.label ? 0 : -1}
                        className="group/all inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-forest"
                      >
                        All services
                        <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover/all:translate-x-1" />
                      </Link>
                      <Link
                        to={routes.enquiry}
                        tabIndex={openMenu === item.label ? 0 : -1}
                        className="group/book inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-terracotta-deep"
                      >
                        Book a consultation
                        <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover/book:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  {/* Service list */}
                  <ul className="col-span-5 border-l border-line" onMouseLeave={() => setMenuPreview(activeServiceIndex)}>
                    {services.map((s, i) => (
                      <li key={s.slug} className="border-b border-line last:border-b-0">
                        <NavLink
                          to={s.href}
                          tabIndex={openMenu === item.label ? 0 : -1}
                          onMouseEnter={() => setMenuPreview(i)}
                          onFocus={() => setMenuPreview(i)}
                          className={({ isActive }) =>
                            cn(
                              'group/item flex items-center gap-6 py-5 pl-8 pr-4 transition-colors duration-300',
                              menuPreview === i ? 'bg-cream/70' : 'bg-transparent',
                              isActive && 'text-forest',
                            )
                          }
                        >
                          <span className="w-7 shrink-0 font-serif text-[0.95rem] text-sage">0{i + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.66rem] uppercase tracking-[0.18em] text-terracotta-deep">{s.eyebrow}</span>
                            <span className="mt-1 block font-serif text-[1.35rem] leading-tight text-forest">{s.name}</span>
                            <span className="mt-1 block text-[0.85rem] text-stone">
                              {item.children?.find((c) => c.href === s.href)?.description}
                            </span>
                          </span>
                          <span
                            aria-hidden
                            className={cn(
                              'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest text-forest transition-[opacity,transform,background-color,color] duration-300 ease-editorial',
                              menuPreview === i ? 'translate-x-0 bg-forest text-ivory opacity-100' : 'translate-x-2 opacity-0',
                            )}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>

                  {/* Live preview image */}
                  <div className="col-span-4 flex pl-4">
                    <Link
                      to={services[menuPreview]?.href ?? item.href}
                      tabIndex={-1}
                      aria-hidden
                      className="relative block min-h-[22rem] w-full overflow-hidden rounded-[1.25rem] bg-forest"
                    >
                      {services.map((s, i) => (
                        <img
                          key={s.slug}
                          src={photos[s.photo].src}
                          alt=""
                          loading="lazy"
                          className={cn(
                            'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-editorial',
                            menuPreview === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                          )}
                        />
                      ))}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                        <span className="block text-[0.66rem] uppercase tracking-[0.18em] text-sage-light">{services[menuPreview]?.eyebrow}</span>
                        <span className="mt-1 block font-serif text-[1.3rem] leading-snug">{services[menuPreview]?.name}</span>
                      </span>
                    </Link>
                  </div>
                </Container>
              </div>
            ))}
        </div>
      </header>

      {/* Mobile drawer — forest green, editorial */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={cn(
          'fixed inset-0 z-40 bg-forest-deep text-ivory texture-grain transition-[opacity,visibility] duration-400 ease-editorial lg:hidden',
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-[100px] sm:px-10">
          <ol className="flex flex-col divide-y divide-ivory/10 border-y border-ivory/10">
            {navigation.map((item, i) =>
              item.children ? (
                <li key={item.label}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                      <span className="w-6 font-sans text-[0.7rem] tracking-[0.16em] text-sage">0{i + 1}</span>
                      <span className="flex-1 font-serif text-[2rem] leading-none">{item.label}</span>
                      <ChevronDown aria-hidden className="h-5 w-5 text-sage transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-5 pl-11">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <NavLink
                            to={child.href}
                            className={({ isActive }) =>
                              cn('block py-2.5 text-[1.05rem] text-ivory/80 hover:text-ivory', isActive && 'text-ivory underline underline-offset-4 decoration-terracotta')
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                      <li>
                        <Link to={item.href} className="mt-2 inline-flex items-center gap-2 py-2 text-[0.75rem] uppercase tracking-[0.16em] text-sage-light">
                          All services <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) => cn('flex items-center gap-5 py-5', isActive && 'text-sage-light')}
                  >
                    <span className="w-6 font-sans text-[0.7rem] tracking-[0.16em] text-sage">0{i + 1}</span>
                    <span className="font-serif text-[2rem] leading-none">{item.label}</span>
                  </NavLink>
                </li>
              ),
            )}
          </ol>

          <Link
            to={routes.enquiry}
            className="group mt-8 inline-flex items-center justify-between rounded-full bg-ivory py-2 pl-6 pr-2 text-[0.85rem] font-medium uppercase tracking-[0.12em] text-forest"
          >
            Book a Consultation
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </span>
          </Link>

          <div className="mt-auto space-y-3 pt-10 text-[0.9rem] text-ivory/70">
            <p className="inline-flex items-center gap-2"><MapPin aria-hidden className="h-4 w-4 text-sage" />{site.location.line}</p>
            <p><a href={phoneHref} className="inline-flex items-center gap-2 hover:text-ivory"><Phone aria-hidden className="h-4 w-4 text-sage" />{site.contact.phone}</a></p>
            <p><a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-ivory"><Mail aria-hidden className="h-4 w-4 text-sage" />{site.contact.email}</a></p>
            {liveSocial.length > 0 && (
              <p className="flex items-center gap-4 pt-2">
                {liveSocial.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-ivory/70 hover:text-ivory">
                    <SocialIcon name={s.icon} className="h-4 w-4" />
                  </a>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
