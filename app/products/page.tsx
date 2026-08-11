"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Plus, Filter, Star } from "lucide-react"

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [ratingFilter, setRatingFilter] = useState(0)

  const products = [
    { id: 1, name: "Maïs Biologique", origin: "Bafoussam", price: 500, emoji: "🌽", score: 92, stock: "12kg", category: "Céréales" },
    { id: 2, name: "Haricot Vert", origin: "Yaoundé", price: 800, emoji: "🫘", score: 88, stock: "8kg", category: "Légumes" },
    { id: 3, name: "Patate Douce", origin: "Douala", price: 400, emoji: "🍠", score: 95, stock: "20kg", category: "Tubercules" },
    { id: 4, name: "Cacao Bio", origin: "Ebolowa", price: 1500, emoji: "🍫", score: 90, stock: "5kg", category: "Cacao" },
  ]

  const categories = ["Tous", "Céréales", "Légumes", "Tubercules", "Cacao"]

  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.origin.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === "Tous" || p.category === selectedCategory
    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1]
    const matchRating = p.score >= ratingFilter
    return matchSearch && matchCategory && matchPrice && matchRating
  })

  return (
    <div className="page-products">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-orange">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="flex gap-2">
            <button onClick={() => setShowFilters(!showFilters)} className="p-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
              <Filter className="h-5 w-5" />
            </button>
            <Link href="/products/add" className="p-2 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors">
              <Plus className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="search-box-app">
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {showFilters && (
          <div className="bg-gray-50 rounded-2xl p-4 mb-4 border border-gray-200 animate-fadeIn">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">🔍 Filtres avancés</h3>
              <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Catégorie</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Prix max: {priceRange[1]} FCFA</label>
                <input type="range" min="0" max="10000" step="500" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="w-full accent-green-600" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Note minimum</label>
                <div className="flex gap-1 mt-1">
                  {[0, 1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setRatingFilter(star)} className={`text-xl transition-all ${star === 0 ? 'text-gray-300' : star <= ratingFilter ? 'text-yellow-400' : 'text-gray-300'}`}>
                      {star === 0 ? '✕' : '★'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="categories-app">
          {categories.map((cat) => (
            <button key={cat} className={selectedCategory === cat ? "active" : ""} onClick={() => setSelectedCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-3">{filteredProducts.length} produit(s) trouvé(s)</p>

        <div className="product-list-app">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="product-item-app">
              <div className="emoji">{product.emoji}</div>
              <div className="info">
                <div className="name">{product.name}</div>
                <div className="origin">📍 {product.origin}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="price">{product.price} FCFA</span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="flex items-center gap-0.5 text-xs">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    {product.score}%
                  </span>
                </div>
              </div>
              <div className="score">{product.score}%</div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">Aucun produit trouvé avec ces filtres</div>
        )}

        {/* BOUTON GÉANT AJOUTER */}
        <Link href="/products/add" className="btn-giant btn-giant-green mt-4">
          <Plus className="h-6 w-6" />
          Ajouter un produit
        </Link>

        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app active">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
