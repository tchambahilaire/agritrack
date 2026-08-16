'use client'

import { useState, useEffect } from 'react'
import { Globe } from 'lucide-react'

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState('fr')

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'fr'
    setCurrentLang(savedLang)
  }, [])

  const changeLanguage = (lang: string) => {
    localStorage.setItem('language', lang)
    setCurrentLang(lang)
    setIsOpen(false)
    window.location.reload()
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
        title="Changer la langue"
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{currentLang === 'fr' ? '🇫🇷' : '🇬🇧'}</span>
        <span className="text-xs">{currentLang === 'fr' ? 'FR' : 'EN'}</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
          <button
            onClick={() => changeLanguage('fr')}
            className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors text-sm flex items-center gap-2 ${
              currentLang === 'fr' ? 'bg-green-50 text-green-700' : ''
            }`}
          >
            🇫🇷 Français {currentLang === 'fr' && '✓'}
          </button>
          <button
            onClick={() => changeLanguage('en')}
            className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors text-sm flex items-center gap-2 ${
              currentLang === 'en' ? 'bg-green-50 text-green-700' : ''
            }`}
          >
            🇬🇧 English {currentLang === 'en' && '✓'}
          </button>
        </div>
      )}
    </div>
  )
}
