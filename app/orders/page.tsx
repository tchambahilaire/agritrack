"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Package, Clock, CheckCircle, Truck, Calendar, Eye } from "lucide-react"

export default function OrdersPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
    if (status === "authenticated") {
      setLoading(false)
    }
  }, [status, router])

  const orders = [
    { id: "CMD-001", date: "2026-08-10", total: 2500, status: "livré", items: 3, emoji: "🌽" },
    { id: "CMD-002", date: "2026-08-08", total: 1500, status: "en cours", items: 2, emoji: "🍫" },
    { id: "CMD-003", date: "2026-08-05", total: 800, status: "livré", items: 1, emoji: "🫘" },
  ]

  const statusColors = {
    "livré": "bg-green-100 text-green-700",
    "en cours": "bg-blue-100 text-blue-700",
    "en attente": "bg-yellow-100 text-yellow-700",
    "annulé": "bg-red-100 text-red-700",
  }

  const statusIcons = {
    "livré": <CheckCircle className="h-4 w-4" />,
    "en cours": <Truck className="h-4 w-4" />,
    "en attente": <Clock className="h-4 w-4" />,
    "annulé": <Package className="h-4 w-4" />,
  }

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
          <Link href="/dashboard" className="back-btn-app btn-back-dashboard">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">📦 Commandes</span>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Mes Commandes</h2>
          <p className="text-gray-500 text-sm">Suivez l'historique de vos commandes</p>
        </div>

        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-2xl flex-shrink-0">
                  {order.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900">{order.id}</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${statusColors[order.status as keyof typeof statusColors]}`}>
                      {statusIcons[order.status as keyof typeof statusIcons]}
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {order.date}</span>
                    <span className="flex items-center gap-1"><Package className="h-3 w-3" /> {order.items} article(s)</span>
                    <span className="font-bold text-green-600">{order.total} FCFA</span>
                  </div>
                </div>
                <Link href={`/orders/${order.id}`} className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors">
                  <Eye className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-900">Aucune commande</h3>
            <p className="text-gray-400 text-sm mt-2">Vos commandes apparaîtront ici</p>
          </div>
        )}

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
