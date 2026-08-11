"use client"

import { useState, useEffect } from "react"

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Vérifier si le mode sombre est activé au chargement
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  return (
    <button 
      onClick={toggleDarkMode}
      className="dark-toggle"
      aria-label="Basculer le mode sombre"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
