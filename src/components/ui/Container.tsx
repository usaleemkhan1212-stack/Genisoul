import type { ElementType, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
  size?: 'default' | 'wide' | 'narrow'
}

const sizes = {
  default: 'max-w-[1280px]',
  wide: 'max-w-[1440px]',
  narrow: 'max-w-[840px]',
}

export function Container({ as: Tag = 'div', className, children, size = 'default' }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizes[size], className)}>{children}</Tag>
}
