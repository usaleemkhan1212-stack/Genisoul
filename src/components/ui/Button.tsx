import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'inverse-ghost' | 'terracotta'
type Size = 'md' | 'lg' | 'sm'

interface BaseProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  arrow?: boolean
}
type LinkProps = BaseProps & { to: string; external?: boolean }
type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined }

const base =
  'group inline-flex items-center justify-center gap-2.5 font-sans font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-editorial focus-visible:outline-terracotta disabled:opacity-60 disabled:pointer-events-none select-none rounded-full'

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-ivory hover:bg-forest-deep',
  secondary: 'bg-transparent text-forest border border-forest/40 hover:border-forest hover:bg-forest/5',
  ghost: 'bg-transparent text-forest px-0 py-0 rounded-none hover:text-forest-deep',
  inverse: 'bg-ivory text-forest hover:bg-white',
  'inverse-ghost': 'bg-transparent text-ivory border border-ivory/40 hover:border-ivory hover:bg-ivory/10',
  terracotta: 'bg-terracotta text-white hover:bg-terracotta-deep',
}
const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[0.9rem]',
  md: 'px-7 py-3.5 text-[0.95rem]',
  lg: 'px-8 py-4 text-base',
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="h-4 w-4 shrink-0 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
    />
  )
}

export function Button(props: LinkProps | ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, arrow } = props
  const classes = cn(base, variants[variant], variant !== 'ghost' && sizes[size], className)

  if ('to' in props && typeof props.to === 'string') {
    if (props.external) {
      return (
        <a href={props.to} className={classes} target="_blank" rel="noreferrer">
          {children}
          {arrow && <Arrow />}
        </a>
      )
    }
    return (
      <Link to={props.to} className={classes}>
        {children}
        {arrow && <Arrow />}
      </Link>
    )
  }
  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, ...rest } = props as ButtonProps
  return (
    <button className={classes} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  )
}
