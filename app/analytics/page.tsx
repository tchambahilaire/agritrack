"use client"

import { useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, TrendingUp, Users, Package, DollarSign } from "lucide-react"

export default function AnalyticsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  const metrics = [
    { label: "Visiteurs", value: "1 234", change: "+12%", icon: Users, color: "text-blue-500" },
    { label: "Ventes", value: "456", change: "+8%", icon: Package, color: "text-green-500" },
    { label: "Revenus", value: "2.5M", change: "+15%", icon: DollarSign, color: "text-yellow-500" },
    { label: "Conversion", value: "3.2%", change: "+0.4%", icon: TrendingUp, color: "text-purple-500" },
  ]

  if (status === "loading") {
    return <div className="flex items-center justify-center h-96">Chargement...</div>
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-purple">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">📊 Analytics</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          <p className="text-gray-500 text-sm">Suivez vos performances en temps réel</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
                <span className="text-xs text-green-600 font-medium">{metric.change}</span>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                <p className="text-sm text-gray-500">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">📈 Activité récente</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">👤</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Nouvel utilisateur</p>
                  <p className="text-xs text-gray-400">Marie Dupont</p>
                </div>
              </div>
              <span className="text-xs text-gray-400">2 min</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">🛒</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Commande passée</p>
                  <p className="text-xs text-gray-400">Jean Agriculteur</p>
                </div>
              </div>
              <span className="text-xs text-gray-400">15 min</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">📦</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Produit ajouté</p>
                  <p className="text-xs text-gray-400">Paul Cacaoyer</p>
                </div>
              </div>
              <span className="text-xs text-gray-400">1 h</span>
            </div>
          </div>
        </div>

        <div className="bottom-nav-app mt-4">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app active">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
