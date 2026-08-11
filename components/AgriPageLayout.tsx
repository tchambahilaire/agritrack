'use client'

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ReactNode } from "react"

interface AgriPageLayoutProps {
  children: ReactNode
  theme: 'nature' | 'terre' | 'savane' | 'sunset' | 'crepuscule' | 'brique' | 'foret'
  title: string
  subtitle?: string
  badge?: string
  emoji?: string
  showBackButton?: boolean
  backUrl?: string
}

export function AgriPageLayout({
  children,
  theme,
  title,
  subtitle,
  badge,
  emoji,
  showBackButton = true,
  backUrl = "/"
}: AgriPageLayoutProps) {
  const themeColors = {
    nature: { bg: '#1E4D2B', highlight: '#A8D5BA' },
    terre: { bg: '#8B6B3D', highlight: '#FDE68A' },
    savane: { bg: '#1a4a7a', highlight: '#93C5FD' },
    sunset: { bg: '#8B4513', highlight: '#FDBA74' },
    crepuscule: { bg: '#5B2D8E', highlight: '#D8B4FE' },
    brique: { bg: '#7A1F1F', highlight: '#FCA5A5' },
    foret: { bg: '#065F46', highlight: '#6EE7B7' },
  }

  const colors = themeColors[theme]

  return (
    <div className="min-h-screen flex items-center justify-center p-5" style={{ backgroundColor: colors.bg }}>
      <div className="agri-container" style={{ backgroundColor: colors.bg }}>
        {/* Décoration */}
        <div className="absolute -top-[150px] -right-[150px] w-[500px] h-[500px] bg-white/5 rounded-full pointer-events-none" />
        <div className="absolute -bottom-[100px] -left-[100px] w-[300px] h-[300px] bg-white/5 rounded-full pointer-events-none" />

        {/* Bouton Retour */}
        {showBackButton && (
          <Link 
            href={backUrl} 
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 border border-white/10 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Link>
        )}

        {/* Header */}
        <div className="text-center mb-12">
          {badge && (
            <span className="agri-badge" style={{ borderColor: `${colors.highlight}40`, color: colors.highlight }}>
              {badge}
            </span>
          )}
          {emoji && (
            <div className="text-6xl mb-4 agri-emoji-float">{emoji}</div>
          )}
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/80 text-lg mt-3 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Contenu */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  )
}
