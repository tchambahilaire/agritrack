'use client'

import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react"
import { Loader2 } from "lucide-react"

interface ButtonProProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  fullWidth?: boolean
  className?: string
}

export const ButtonPro = forwardRef<HTMLButtonElement, ButtonProProps>(
  ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    loading = false, 
    icon, 
    fullWidth = false, 
    className,
    disabled,
    ...props 
  }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    
    const variantStyles = {
      primary: "bg-agri-dark text-white hover:bg-agri-forest shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95",
      secondary: "bg-agri-green text-white hover:bg-agri-forest shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95",
      outline: "border-2 border-agri-dark text-agri-dark hover:bg-agri-dark/5 hover:-translate-y-0.5 active:scale-95",
      ghost: "text-agri-dark hover:bg-agri-dark/5 hover:-translate-y-0.5",
      danger: "bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95",
    }
    
    const sizeStyles = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    }

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!loading && icon}
        {children}
      </button>
    )
  }
)

ButtonPro.displayName = 'ButtonPro'
