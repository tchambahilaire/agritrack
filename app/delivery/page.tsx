"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Truck, MapPin, Clock, CheckCircle, Package, Phone, Navigation, RefreshCw } from "lucide-react"

export default function DeliveryPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [tracking, setTracking] = useState({
    status: "in_progress",
    steps: [
      { label: "Commande confirmée", time: "09:00", completed: true },
      { label: "Préparation", time: "09:30", completed: true },
      { label: "En cours de livraison", time: "10:00", completed: false },
      { label: "Livré", time: "Prévu 11:00", completed: false }
    ],
    driver: {
      name: "Jean Livreur",
      phone: "+237 6XX XXX XXX",
      location: "Yaoundé - Carrefour Nlongkak",
      distance: "2.5 km"
    },
    estimatedDelivery: "11:30",
    order: {
      id: "CMD-001",
      items: 3,
      total: "5 000 FCFA"
    }
  })

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    // Simuler une mise à jour de position
    const interval = setInterval(() => {
      setTracking(prev => ({
        ...prev,
        driver: {
          ...prev.driver,
          distance: (parseFloat(prev.driver.distance) - 0.1).toFixed(1) + " km"
        }
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [status, router])

  if (status === "loading") {
    return <div className="flex items-center justify-center h-96">Chargement...</div>
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-orange">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">🚚 Livraison</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Suivi de livraison</h2>
          <p className="text-gray-500 text-sm">Votre commande est en route</p>
        </div>

        {/* Carte de la commande */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Commande {tracking.order.id}</p>
                <p className="text-sm text-gray-400">{tracking.order.items} articles • {tracking.order.total}</p>
              </div>
            </div>
            <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              ⏳ En cours
            </span>
          </div>
        </div>

        {/* Livreur */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
              <Truck className="h-7 w-7 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-lg">{tracking.driver.name}</p>
              <p className="text-sm text-gray-400 flex items-center gap-1">
                <Navigation className="h-3 w-3" />
                {tracking.driver.distance} restants
              </p>
            </div>
            <button className="ml-auto p-3 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors">
              <Phone className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 p-3 rounded-xl">
            <MapPin className="h-4 w-4 text-green-600" />
            <span>{tracking.driver.location}</span>
          </div>
        </div>

        {/* Progression */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">📋 Étapes de livraison</h3>
            <span className="text-sm text-green-600 font-medium">~ {tracking.estimatedDelivery}</span>
          </div>
          <div className="space-y-4">
            {tracking.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="relative">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-500' : 'bg-gray-200'}`}>
                    {step.completed ? <CheckCircle className="h-4 w-4 text-white" /> : <Clock className="h-4 w-4 text-gray-400" />}
                  </div>
                  {index < tracking.steps.length - 1 && (
                    <div className={`absolute top-8 left-4 w-0.5 h-12 ${step.completed ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  )}
                </div>
                <div>
                  <p className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>{step.label}</p>
                  <p className="text-sm text-gray-400">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-2xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Actualiser
        </button>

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
