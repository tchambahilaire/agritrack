'use client'

import { useState, useEffect } from 'react'
import { Globe } from 'lucide-react'

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [lang, setLang] = useState('fr')

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'fr'
    setLang(savedLang)
  }, [])

  const changeLanguage = (lng: string) => {
    setLang(lng)
    localStorage.setItem('language', lng)
    setIsOpen(false)
    // Recharger la page pour appliquer la langue
    window.location.reload()
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
      >
        <Globe className="h-4 w-4" />
        <span>{lang === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
          <button
            onClick={() => changeLanguage('fr')}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
          >
            🇫🇷 Français
          </button>
          <button
            onClick={() => changeLanguage('en')}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
          >
            🇬🇧 English
          </button>
        </div>
      )}
    </div>
  )
}
