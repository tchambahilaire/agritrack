"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Globe, Moon, Sun, Bell, Lock, User, MessageCircle, Bot, Truck } from "lucide-react"
import { useState } from "react"

// Version simplifiée du sélecteur de langue
function SimpleLanguageSelector() {
  const [lang, setLang] = useState('fr')

  const changeLanguage = (lng: string) => {
    setLang(lng)
    localStorage.setItem('language', lng)
    window.location.reload()
  }

  return (
    <div className="relative">
      <button
        onClick={() => document.getElementById('langDropdown')?.classList.toggle('hidden')}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
      >
        <Globe className="h-4 w-4" />
        <span>{lang === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}</span>
      </button>
      <div id="langDropdown" className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 hidden">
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
    </div>
  )
}

export default function SettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)

  if (status === "unauthenticated") {
    router.push("/login")
    return null
  }

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/profile" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">⚙️ Paramètres</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Paramètres</h2>
          <p className="text-gray-500 text-sm">Personnalisez votre expérience</p>
        </div>

        <div className="space-y-3">
          {/* Langue */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Langue</p>
                  <p className="text-xs text-gray-400">Changer la langue de l'application</p>
                </div>
              </div>
              <SimpleLanguageSelector />
            </div>
          </div>

          {/* Mode sombre */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                  {darkMode ? <Sun className="h-5 w-5 text-yellow-600" /> : <Moon className="h-5 w-5 text-gray-600" />}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Mode sombre</p>
                  <p className="text-xs text-gray-400">Basculer entre mode clair et sombre</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setDarkMode(!darkMode)
                  document.documentElement.classList.toggle('dark')
                }}
                className={`w-12 h-7 rounded-full transition-all ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>

          {/* Lien vers chat */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all">
            <Link href="/chat" className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Chat</p>
                  <p className="text-xs text-gray-400">Messages en temps réel</p>
                </div>
              </div>
              <span className="text-blue-500">→</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all">
            <Link href="/ai" className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Assistant IA</p>
                  <p className="text-xs text-gray-400">Intelligence artificielle</p>
                </div>
              </div>
              <span className="text-purple-500">→</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 transition-all">
            <Link href="/delivery" className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Livraison</p>
                  <p className="text-xs text-gray-400">Suivi en temps réel</p>
                </div>
              </div>
              <span className="text-orange-500">→</span>
            </Link>
          </div>
        </div>

        <div className="bottom-nav-app mt-4">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
