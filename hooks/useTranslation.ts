'use client'

import { useState, useEffect } from 'react'
import { t } from '@/lib/translations'

export function useTranslation() {
  const [lang, setLang] = useState('fr')

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'fr'
    setLang(savedLang)
  }, [])

  const translate = (key: string) => {
    return t(key, lang)
  }

  const changeLanguage = (newLang: string) => {
    setLang(newLang)
    localStorage.setItem('language', newLang)
    window.location.reload()
  }

  return { t: translate, lang, changeLanguage }
}
