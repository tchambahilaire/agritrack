"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, CreditCard, Smartphone, Wallet } from "lucide-react"

export default function CheckoutPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("orange")
  const [phone, setPhone] = useState("")

  const providers = [
    { id: "orange", name: "Orange Money", icon: "🟠", color: "bg-orange-500" },
    { id: "mtn", name: "MTN Mobile Money", icon: "🟡", color: "bg-yellow-500" },
    { id: "carte", name: "Carte Bancaire", icon: "💳", color: "bg-blue-500" },
    { id: "cash", name: "Paiement à la livraison", icon: "💰", color: "bg-green-500" },
  ]

  const handlePayment = async () => {
    setLoading(true)
    // Simuler le paiement
    setTimeout(() => {
      setLoading(false)
      router.push("/orders")
    }, 2000)
  }

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/cart" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">💳 Paiement</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Paiement sécurisé</h2>
          <p className="text-gray-500 text-sm">Choisissez votre moyen de paiement</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Total à payer</span>
            <span className="text-2xl font-bold text-green-600">2 500 FCFA</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {providers.map((provider) => (
            <button
              key={provider.id}
              onClick={() => setPaymentMethod(provider.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                paymentMethod === provider.id
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl ${provider.color} flex items-center justify-center text-2xl`}>
                {provider.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-gray-900">{provider.name}</p>
                <p className="text-xs text-gray-400">Paiement sécurisé</p>
              </div>
              {paymentMethod === provider.id && (
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm">
                  ✓
                </div>
              )}
            </button>
          ))}
        </div>

        {(paymentMethod === "orange" || paymentMethod === "mtn") && (
          <div className="form-group-app mb-6">
            <label>Numéro de téléphone</label>
            <input
              type="tel"
              placeholder="+237 6XX XXX XXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-green-500 focus:outline-none"
            />
          </div>
        )}

        <button
          onClick={handlePayment}
          className="btn-giant btn-giant-green"
          disabled={loading}
        >
          {loading ? "Traitement en cours..." : "💰 Payer maintenant"}
        </button>

        <div className="text-center text-xs text-gray-400 mt-4">
          🔒 Paiement sécurisé - Vos données sont protégées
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
