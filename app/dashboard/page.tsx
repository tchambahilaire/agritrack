"use client"

import { useEffect, useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { 
  Package, ShoppingBag, TrendingUp, Star, ArrowLeft, 
  Plus, LogOut, User, Bell, CreditCard, Settings, Shield,
  MessageCircle, Bot, Truck, Globe
} from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (status === "authenticated") setLoading(false)
  }, [status, router])

  if (loading) {
    return (
      <div className="page-dashboard">
        <div className="container-app text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007a5e] mx-auto"></div>
          <p className="text-gray-500 mt-4 text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        {/* Header */}
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="relative p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">3</span>
            </Link>
            <button onClick={() => signOut()} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-2xl hover:bg-red-700 transition-all shadow-md hover:shadow-lg">
              <LogOut className="h-4 w-4" />
              Quitter
            </button>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-4 flex items-center justify-between">
          <span>👋 Bonjour, <strong className="text-gray-900 text-base">{session.user?.name || "Utilisateur"}</strong></span>
          <span className="text-xs px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold">{session.user?.role || "Membre"}</span>
        </div>

        {/* Stats */}
        <div className="stats-grid-app">
          <div className="stat-card-app"><div className="icon">📦</div><div className="value">24</div><div className="label">Produits</div></div>
          <div className="stat-card-app"><div className="icon">🛒</div><div className="value">18</div><div className="label">Ventes</div></div>
          <div className="stat-card-app"><div className="icon">📈</div><div className="value">450K</div><div className="label">Revenus</div></div>
          <div className="stat-card-app"><div className="icon">⭐</div><div className="value">4.8★</div><div className="label">Note</div></div>
        </div>

        {/* Actions rapides - Premium */}
        <div className="features-title-app">⚡ Actions rapides</div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <Link href="/products/add" className="btn-giant btn-giant-green flex-col gap-1">
            <span className="text-4xl">➕</span>
            Ajouter
          </Link>
          <Link href="/scan" className="btn-giant btn-giant-blue flex-col gap-1">
            <span className="text-4xl">📷</span>
            Scanner
          </Link>
          <Link href="/marketplace" className="btn-giant btn-giant-purple flex-col gap-1">
            <span className="text-4xl">🛒</span>
            Market
          </Link>
        </div>

        {/* Nouvelles fonctionnalités Premium */}
        <div className="features-title-app">🆕 Fonctionnalités Premium</div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/chat" className="btn-giant btn-giant-blue flex-col gap-1">
            <span className="text-4xl">💬</span>
            Chat
          </Link>
          <Link href="/ai" className="btn-giant btn-giant-purple flex-col gap-1">
            <span className="text-4xl">🧠</span>
            IA Assistant
          </Link>
          <Link href="/delivery" className="btn-giant btn-giant-orange flex-col gap-1">
            <span className="text-4xl">🚚</span>
            Livraison
          </Link>
          <Link href="/settings" className="btn-giant btn-giant-gray flex-col gap-1">
            <span className="text-4xl">🌍</span>
            Langue
          </Link>
        </div>

        {/* Boutons standard */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/checkout" className="btn-giant btn-giant-green flex-col gap-1">
            <span className="text-4xl">💳</span>
            Paiement
          </Link>
          <Link href="/notifications" className="btn-giant btn-giant-blue flex-col gap-1">
            <span className="text-4xl">🔔</span>
            Notifications
          </Link>
          <Link href="/analytics" className="btn-giant btn-giant-purple flex-col gap-1">
            <span className="text-4xl">📊</span>
            Analytics
          </Link>
          {session.user?.role === "ADMIN" && (
            <Link href="/admin" className="btn-giant btn-giant-red flex-col gap-1 col-span-2">
              <span className="text-4xl">📊</span>
              Admin Dashboard
            </Link>
          )}
        </div>

        {/* Weather */}
        <div className="weather-app">
          <div className="title">🌤️ Données agricoles</div>
          <div className="weather-grid-app">
            <div className="item"><div className="emoji">🌡️</div><div className="value">28°C</div><div className="label">Température</div></div>
            <div className="item"><div className="emoji">💧</div><div className="value">65%</div><div className="label">Humidité</div></div>
            <div className="item"><div className="emoji">🌧️</div><div className="value">20mm</div><div className="label">Pluie</div></div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app active">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
