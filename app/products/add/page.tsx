"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { ArrowLeft, Plus, X, Camera, Upload, Save } from "lucide-react"

export default function AddProductPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    unit: "kg",
    quantity: "",
    origin: "",
    harvestDate: "",
  })

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  const categories = ["Céréales", "Légumes", "Tubercules", "Fruits", "Cacao", "Café", "Épices", "Autres"]
  const units = ["kg", "g", "pièce", "botte", "sac", "litre"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      toast.success("Produit ajouté avec succès!")
      router.push("/products")
      setLoading(false)
    }, 1500)
  }

  if (status === "loading") {
    return (
      <div className="page-products">
        <div className="container-app text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007a5e] mx-auto"></div>
          <p className="text-gray-500 mt-4 text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="page-products">
      <div className="container-app">
        <div className="header-app">
          <Link href="/products" className="btn-giant-back btn-giant-orange">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">➕ Ajouter</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Ajouter un produit</h2>
          <p className="text-gray-500 text-sm">Remplissez les informations de votre produit</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-group-app">
            <label>Nom du produit *</label>
            <input
              type="text"
              required
              placeholder="Ex: Maïs Biologique"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-group-app">
            <label>Catégorie *</label>
            <select
              required
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-[#007a5e] focus:outline-none bg-[#f9fafb]"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="">Sélectionner une catégorie</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="form-group-app">
            <label>Description</label>
            <textarea
              rows={3}
              placeholder="Décrivez votre produit..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-[#007a5e] focus:outline-none bg-[#f9fafb] resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group-app">
              <label>Prix *</label>
              <input
                type="number"
                required
                placeholder="500"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div className="form-group-app">
              <label>Unité *</label>
              <select
                required
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-[#007a5e] focus:outline-none bg-[#f9fafb]"
                value={formData.unit}
                onChange={(e) => setFormData({...formData, unit: e.target.value})}
              >
                {units.map(unit => <option key={unit} value={unit}>{unit}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group-app">
            <label>Quantité *</label>
            <input
              type="number"
              required
              placeholder="10"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
            />
          </div>

          <div className="form-group-app">
            <label>Origine *</label>
            <input
              type="text"
              required
              placeholder="Bafoussam, Cameroun"
              value={formData.origin}
              onChange={(e) => setFormData({...formData, origin: e.target.value})}
            />
          </div>

          <div className="form-group-app">
            <label>Date de récolte</label>
            <input
              type="date"
              value={formData.harvestDate}
              onChange={(e) => setFormData({...formData, harvestDate: e.target.value})}
            />
          </div>

          {/* BOUTONS GÉANTS */}
          <div className="flex gap-3 pt-4">
            <Link href="/products" className="btn-giant btn-giant-red flex-1">
              Annuler
            </Link>
            <button type="submit" className="btn-giant btn-giant-green flex-1" disabled={loading}>
              <Save className="h-6 w-6" />
              {loading ? "Ajout en cours..." : "Ajouter le produit"}
            </button>
          </div>
        </form>

        <div className="bottom-nav-app mt-6">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app active">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
