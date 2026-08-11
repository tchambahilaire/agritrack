'use client'

import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface BadgeProProps {
  children: ReactNode
  variant?: 'default' | 'light' | 'dark' | 'accent'
  className?: string
}

export function BadgePro({ children, variant = 'default', className }: BadgeProProps) {
  const variantStyles = {
    default: "bg-agri-dark text-white",
    light: "bg-gray-100 text-gray-700",
    dark: "bg-agri-forest text-white",
    accent: "bg-agri-ochre text-white",
  }

  return (
    <span className={cn(
      "inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider",
      variantStyles[variant],
      className
    )}>
      {children}
    </span>
  )
}
