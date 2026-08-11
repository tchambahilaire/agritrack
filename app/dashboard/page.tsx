"use client"

import { useEffect, useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Package, ShoppingBag, TrendingUp, Star, ArrowLeft, Plus, LogOut, User } from "lucide-react"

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
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <button onClick={() => signOut()} className="btn-giant-back btn-giant-red">
            <LogOut className="h-5 w-5" />
            Quitter
          </button>
        </div>

        <div className="text-sm text-gray-500 mb-4 flex items-center justify-between">
          <span>👋 Bonjour, <strong className="text-gray-900 text-base">{session.user?.name || "Utilisateur"}</strong></span>
          <span className="text-xs px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold">{session.user?.role || "Membre"}</span>
        </div>

        <div className="stats-grid-app">
          <div className="stat-card-app"><div className="icon">📦</div><div className="value">24</div><div className="label">Produits</div></div>
          <div className="stat-card-app"><div className="icon">🛒</div><div className="value">18</div><div className="label">Ventes</div></div>
          <div className="stat-card-app"><div className="icon">📈</div><div className="value">450K</div><div className="label">Revenus</div></div>
          <div className="stat-card-app"><div className="icon">⭐</div><div className="value">4.8★</div><div className="label">Note</div></div>
        </div>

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

        <div className="weather-app">
          <div className="title">🌤️ Données agricoles</div>
          <div className="weather-grid-app">
            <div className="item"><div className="emoji">🌡️</div><div className="value">28°C</div><div className="label">Température</div></div>
            <div className="item"><div className="emoji">💧</div><div className="value">65%</div><div className="label">Humidité</div></div>
            <div className="item"><div className="emoji">🌧️</div><div className="value">20mm</div><div className="label">Pluie</div></div>
          </div>
        </div>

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
