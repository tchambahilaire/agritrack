"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Plus, Filter, Star, X } from "lucide-react"
import { Pagination } from "@/components/ui/Pagination"
import { ProductCardSkeleton } from "@/components/ui/Skeleton"

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [ratingFilter, setRatingFilter] = useState(0)
  const [sortBy, setSortBy] = useState("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const itemsPerPage = 4

  const products = [
    { id: 1, name: "Maïs Biologique", origin: "Bafoussam", price: 500, emoji: "🌽", score: 92, stock: "12kg", category: "Céréales" },
    { id: 2, name: "Haricot Vert", origin: "Yaoundé", price: 800, emoji: "🫘", score: 88, stock: "8kg", category: "Légumes" },
    { id: 3, name: "Patate Douce", origin: "Douala", price: 400, emoji: "🍠", score: 95, stock: "20kg", category: "Tubercules" },
    { id: 4, name: "Cacao Bio", origin: "Ebolowa", price: 1500, emoji: "🍫", score: 90, stock: "5kg", category: "Cacao" },
    { id: 5, name: "Plantain", origin: "Buea", price: 600, emoji: "🍌", score: 85, stock: "15kg", category: "Fruits" },
    { id: 6, name: "Manioc", origin: "Bertoua", price: 350, emoji: "🌿", score: 93, stock: "25kg", category: "Tubercules" },
    { id: 7, name: "Café Arabica", origin: "Bafoussam", price: 2500, emoji: "☕", score: 96, stock: "3kg", category: "Café" },
    { id: 8, name: "Piment", origin: "Yaoundé", price: 200, emoji: "🌶️", score: 87, stock: "10kg", category: "Épices" },
  ]

  const categories = ["Tous", "Céréales", "Légumes", "Tubercules", "Fruits", "Cacao", "Café", "Épices"]

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.origin.toLowerCase().includes(search.toLowerCase())
      const matchCategory = selectedCategory === "Tous" || p.category === selectedCategory
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1]
      const matchRating = p.score >= ratingFilter
      return matchSearch && matchCategory && matchPrice && matchRating
    })

    switch (sortBy) {
      case "price-asc": filtered.sort((a, b) => a.price - b.price); break
      case "price-desc": filtered.sort((a, b) => b.price - a.price); break
      case "rating": filtered.sort((a, b) => b.score - a.score); break
      case "recent": filtered.sort((a, b) => b.id - a.id); break
    }

    return filtered
  }, [products, search, selectedCategory, priceRange, ratingFilter, sortBy])

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const resetFilters = () => {
    setSelectedCategory("Tous")
    setPriceRange([0, 10000])
    setRatingFilter(0)
    setSortBy("recent")
    setSearch("")
  }

  return (
    <div className="page-products">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-orange">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="flex gap-2">
            <button onClick={() => setShowFilters(!showFilters)} className="p-3 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
              <Filter className="h-5 w-5" />
            </button>
            <Link href="/products/add" className="p-3 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors">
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
              <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Catégorie</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        selectedCategory === cat ? 'bg-green-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Prix max: {priceRange[1]} FCFA</label>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-green-600"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Note minimum</label>
                <div className="flex gap-1 mt-1">
                  {[0, 1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRatingFilter(star)}
                      className={`text-xl transition-all ${star === 0 ? 'text-gray-300' : star <= ratingFilter ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      {star === 0 ? '✕' : '★'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Trier par</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full p-2 rounded-xl border border-gray-200 bg-white text-sm focus:border-green-500 focus:outline-none"
                >
                  <option value="recent">Plus récents</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Meilleure note</option>
                </select>
              </div>
              <button onClick={resetFilters} className="text-sm text-red-500 font-medium hover:underline">
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        )}

        <div className="categories-app">
          {categories.slice(0, 5).map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-3">{filteredProducts.length} produit(s) trouvé(s)</p>

        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="product-list-app">
            {currentProducts.map((product) => (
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
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-600 font-medium">Aucun produit trouvé</p>
            <p className="text-gray-400 text-sm">Essayez de modifier vos filtres</p>
            <button onClick={resetFilters} className="btn-giant btn-giant-blue mt-4">
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {filteredProducts.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}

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
