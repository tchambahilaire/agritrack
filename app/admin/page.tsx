"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Users, Package, ShoppingBag, TrendingUp, DollarSign, BarChart3 } from "lucide-react"

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (session?.user?.role !== "ADMIN") router.push("/dashboard")
  }, [status, session, router])

  const metrics = [
    { label: "Utilisateurs", value: "1 234", icon: Users, color: "bg-blue-500" },
    { label: "Produits", value: "456", icon: Package, color: "bg-green-500" },
    { label: "Commandes", value: "789", icon: ShoppingBag, color: "bg-orange-500" },
    { label: "Revenus", value: "2.5M FCFA", icon: DollarSign, color: "bg-purple-500" },
  ]

  if (status === "loading") {
    return <div className="flex items-center justify-center h-96">Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">📊 Dashboard Admin</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl ${metric.color} flex items-center justify-center text-white`}>
                  <metric.icon className="h-6 w-6" />
                </div>
                <span className="text-xs text-green-600 font-medium">↑ 12%</span>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                <p className="text-sm text-gray-500">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Dernières commandes</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-900">Commande #CMD-00{i}</p>
                    <p className="text-sm text-gray-400">Il y a {i} heures</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">5 000 FCFA</span>
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">✅ Livré</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top agriculteurs</h3>
            <div className="space-y-3">
              {[
                { name: "Jean Agriculteur", products: 45, revenue: "250K" },
                { name: "Marie Fermière", products: 32, revenue: "180K" },
                { name: "Paul Cacaoyer", products: 28, revenue: "150K" },
              ].map((farmer, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                      {farmer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{farmer.name}</p>
                      <p className="text-sm text-gray-400">{farmer.products} produits</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">{farmer.revenue} FCFA</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
