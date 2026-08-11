"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Truck, Clock, CreditCard } from "lucide-react"
import toast from "react-hot-toast"

export default function CartPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Maïs Biologique", price: 500, quantity: 2, emoji: "🌽", unit: "kg", stock: 12 },
    { id: 2, name: "Cacao Premium", price: 1500, quantity: 1, emoji: "🍫", unit: "kg", stock: 8 },
  ])

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items => 
      items.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, Math.min(item.stock, item.quantity + delta))
          return { ...item, quantity: newQty }
        }
        return item
      })
    )
  }

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
    toast.success("Produit retiré du panier")
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Votre panier est vide")
      return
    }
    toast.success("Commande en cours de préparation !")
    router.push("/orders")
  }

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
        {/* Header */}
        <div className="header-app">
          <Link href="/" className="back-btn-app btn-back-dashboard">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">🛒 {totalItems}</span>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Mon Panier</h2>
          <p className="text-gray-500 text-sm">{totalItems} article(s)</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-7xl mb-4">🛒</div>
            <h3 className="text-xl font-bold text-gray-900">Panier vide</h3>
            <p className="text-gray-400 text-sm mt-2">Ajoutez des produits à votre panier</p>
            <Link href="/products" className="mt-4 inline-block bg-green-600 text-white font-semibold py-3 px-8 rounded-2xl hover:bg-green-700 transition-all shadow-md hover:shadow-lg">
              Explorer les produits
            </Link>
          </div>
        ) : (
          <>
            {/* Articles */}
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-100 hover:border-green-200 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-3xl flex-shrink-0">
                      {item.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-400">{item.price} FCFA / {item.unit}</p>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-white rounded-xl px-2 py-1 shadow-sm">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center font-medium text-gray-900 text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="font-bold text-green-600">{item.price * item.quantity} FCFA</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Résumé */}
            <div className="mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Sous-total</span>
                <span className="font-semibold text-gray-900">{total} FCFA</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-500">Livraison</span>
                <span className="font-semibold text-green-600">Gratuit</span>
              </div>
              <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-bold text-green-600 text-xl">{total} FCFA</span>
              </div>
            </div>

            {/* Bouton commander */}
            <button 
              onClick={handleCheckout}
              className="w-full bg-green-600 text-white font-semibold py-4 rounded-2xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 text-lg mt-2"
            >
              <Truck className="h-5 w-5" />
              Commander ({total} FCFA)
            </button>
          </>
        )}

        {/* Bottom Nav */}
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
