"use client"

import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'
import { useState } from 'react'

export default function LanguageSelector() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const currentLanguage = i18n.language || 'fr'

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
      >
        <Globe className="h-4 w-4" />
        {currentLanguage === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}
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
