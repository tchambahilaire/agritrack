'use client'

import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface CardProProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'none'
}

export function CardPro({ 
  children, 
  className, 
  hover = true, 
  padding = 'md' 
}: CardProProps) {
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    none: 'p-0',
  }

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-gray-100/80 shadow-card transition-all duration-300",
        hover && "hover:shadow-card-hover hover:-translate-y-1",
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  )
}
