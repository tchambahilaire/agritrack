"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Search, ShoppingBag, TrendingUp, Clock, Star, ArrowLeft, Filter } from "lucide-react"

export default function MarketplacePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'all' | 'trending' | 'recent'>('all')
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  const products = [
    { id: 1, name: "Maïs Bio", price: "500", emoji: "🌽", seller: "Jean Agri", rating: 4.9, time: "2h" },
    { id: 2, name: "Cacao Premium", price: "1500", emoji: "🍫", seller: "Paul Cacaoyer", rating: 5.0, time: "5h" },
    { id: 3, name: "Haricot Vert", price: "800", emoji: "🫘", seller: "Marie Fermière", rating: 4.8, time: "1j" },
    { id: 4, name: "Patate Douce", price: "400", emoji: "🍠", seller: "Pierre Agriculteur", rating: 4.7, time: "2j" },
  ]

  if (status === "loading") {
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
          <Link href="/dashboard" className="btn-giant-back btn-giant-purple">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">🛒 Market</span>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Marketplace</h2>
          <p className="text-gray-500 text-sm">Découvrez les produits des agriculteurs</p>
        </div>

        <div className="search-box-app">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Rechercher dans le marketplace..." 
              className="pl-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <button 
            onClick={() => setActiveTab('all')}
            className={`py-4 rounded-2xl font-bold text-sm transition-colors ${activeTab === 'all' ? 'btn-giant btn-giant-blue' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            Tous
          </button>
          <button 
            onClick={() => setActiveTab('trending')}
            className={`py-4 rounded-2xl font-bold text-sm transition-colors ${activeTab === 'trending' ? 'btn-giant btn-giant-orange' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            🔥 Tendance
          </button>
          <button 
            onClick={() => setActiveTab('recent')}
            className={`py-4 rounded-2xl font-bold text-sm transition-colors ${activeTab === 'recent' ? 'btn-giant btn-giant-green' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            🕐 Récents
          </button>
        </div>

        <div className="space-y-3">
          {products.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="block">
              <div className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-[#007a5e] transition-all hover:shadow-md">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#007a5e] to-[#005a4a] flex items-center justify-center text-3xl flex-shrink-0">
                    {product.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 text-base">{product.name}</p>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-bold text-gray-700">{product.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400">par {product.seller}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="font-bold text-[#007a5e] text-lg">{product.price} FCFA</p>
                      <span className="text-sm text-gray-400">🕐 {product.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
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
