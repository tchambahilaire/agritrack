"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useEffect } from "react"
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, MapPin, Calendar, MessageCircle, Truck, Shield } from "lucide-react"
import toast from "react-hot-toast"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session, status } = useSession()
  const [quantity, setQuantity] = useState(1)
  const [isWishlist, setIsWishlist] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      // On permet la consultation sans connexion
    }
  }, [status])

  const product = {
    id: params.id,
    name: "Maïs Biologique",
    emoji: "🌽",
    price: 500,
    unit: "kg",
    origin: "Bafoussam, Cameroun",
    farmer: "Jean Agriculteur",
    farmerAvatar: "JA",
    farmerPhone: "+237 6XX XXX XXX",
    description: "Maïs frais récolté ce matin dans la région de Bafoussam. Cultivé sans pesticides, 100% biologique. Riche en vitamines et minéraux.",
    score: 92,
    stock: 12,
    harvestDate: "2026-08-10",
    deliveryTime: "24-48h",
    traceability: [
      { step: "🌱 Plantation", date: "2026-06-15", location: "Bafoussam" },
      { step: "🌿 Croissance", date: "2026-07-20", location: "Bafoussam" },
      { step: "🌾 Récolte", date: "2026-08-10", location: "Bafoussam" },
      { step: "📦 Transport", date: "2026-08-11", location: "En cours" },
    ],
    reviews: [
      { user: "Marie C.", rating: 5, comment: "Excellent produit, très frais !", date: "2026-08-05" },
      { user: "Paul D.", rating: 4, comment: "Très bonne qualité, je recommande.", date: "2026-08-03" },
      { user: "Sophie K.", rating: 5, comment: "Livraison rapide et produit parfait.", date: "2026-08-01" },
    ]
  }

  const handleAddToCart = () => {
    if (!session) {
      toast.error("Veuillez vous connecter pour ajouter au panier")
      router.push("/login")
      return
    }
    toast.success(`${quantity} ${product.unit}(s) ajouté(s) au panier !`)
  }

  const handleBuyNow = () => {
    if (!session) {
      toast.error("Veuillez vous connecter pour acheter")
      router.push("/login")
      return
    }
    router.push("/checkout")
  }

  const handleWishlist = () => {
    setIsWishlist(!isWishlist)
    toast.success(isWishlist ? "Retiré des favoris" : "Ajouté aux favoris ❤️")
  }

  return (
    <div className="page-products">
      <div className="container-app">
        {/* Header */}
        <div className="header-app">
          <Link href="/products" className="back-btn-app btn-back-products">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="flex gap-2">
            <button onClick={handleWishlist} className={`p-2 rounded-xl transition-all ${isWishlist ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              <Heart className={`h-5 w-5 ${isWishlist ? 'fill-red-500' : ''}`} />
            </button>
            <button className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="flex-1">
          {/* Image */}
          <div className="w-full h-56 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl flex items-center justify-center text-8xl shadow-lg mb-4">
            {product.emoji}
          </div>

          {/* Info produit */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">{product.score}%</span>
                <span className="text-sm text-gray-400">• {product.stock} {product.unit} disponibles</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-green-600">{product.price} FCFA</p>
              <p className="text-xs text-gray-400">par {product.unit}</p>
            </div>
          </div>

          {/* Origine et date */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4 p-3 bg-gray-50 rounded-xl">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {product.origin}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Récolté le {product.harvestDate}</span>
            <span className="flex items-center gap-1"><Truck className="h-4 w-4" /> Livraison {product.deliveryTime}</span>
          </div>

          {/* Producteur */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg">
                {product.farmerAvatar}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{product.farmer}</p>
                <p className="text-xs text-gray-400">🌱 Agriculteur certifié</p>
              </div>
              <Link href="/messages" className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 transition-colors flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                Contacter
              </Link>
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">📝 Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl">{product.description}</p>
          </div>

          {/* Traçabilité */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">📋 Traçabilité</h3>
            <div className="space-y-2 bg-gray-50 p-4 rounded-xl">
              {product.traceability.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-sm">
                    {step.step.split(' ')[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{step.step}</p>
                    <p className="text-xs text-gray-400">{step.date} • {step.location}</p>
                  </div>
                  {index < product.traceability.length - 1 && (
                    <div className="absolute ml-4 mt-8 w-0.5 h-4 bg-gray-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Avis */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">⭐ Avis ({product.reviews.length})</h3>
              <button className="text-xs text-green-600 font-medium hover:underline">Voir tout →</button>
            </div>
            <div className="space-y-2">
              {product.reviews.slice(0, 2).map((review, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{review.user}</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{review.comment}</p>
                  <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions - Fixed bottom */}
          <div className="fixed bottom-0 left-0 right-0 max-w-[600px] mx-auto bg-white border-t border-gray-100 p-4 rounded-t-3xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-lg"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold text-gray-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-lg"
                >
                  +
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-2xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                Panier
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 bg-green-600 text-white font-semibold py-3 rounded-2xl hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Acheter
              </button>
            </div>
          </div>
          <div className="h-20"></div>
        </div>

        {/* Bottom Nav */}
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
