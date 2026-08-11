'use client'

import { Button } from '@/components/ui/button'
import { getButtonClasses } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface ThemeButtonProps {
  children: ReactNode
  theme: keyof typeof import('@/lib/theme').pageThemes
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export function ThemeButton({
  children,
  theme,
  variant = 'primary',
  className,
  onClick,
  type = 'button',
  disabled = false,
}: ThemeButtonProps) {
  const baseClasses = getButtonClasses(theme, variant)
  
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseClasses, className)}
    >
      {children}
    </Button>
  )
}
