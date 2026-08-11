"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { CardPro } from "@/components/ui/CardPro"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [data, setData] = useState(null)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (session?.user?.role !== "ADMIN") router.push("/dashboard")
  }, [status, session, router])

  // Données simulées
  const salesData = [
    { month: 'Jan', sales: 4000 },
    { month: 'Fév', sales: 3000 },
    { month: 'Mar', sales: 5000 },
    { month: 'Avr', sales: 2780 },
    { month: 'Mai', sales: 1890 },
    { month: 'Jun', sales: 2390 },
  ]

  const categoryData = [
    { name: 'Céréales', value: 400 },
    { name: 'Légumes', value: 300 },
    { name: 'Tubercules', value: 200 },
    { name: 'Cacao', value: 150 },
    { name: 'Fruits', value: 100 },
  ]

  const COLORS = ['#2D6A4F', '#40916C', '#52B788', '#74C69D', '#95D5B2']

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">📊 Dashboard Admin</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <CardPro className="border-l-4 border-l-green-600">
            <p className="text-sm text-gray-500">Utilisateurs</p>
            <p className="text-3xl font-bold text-gray-900">1,234</p>
            <p className="text-xs text-green-600">↑ 12% ce mois</p>
          </CardPro>
          <CardPro className="border-l-4 border-l-blue-600">
            <p className="text-sm text-gray-500">Commandes</p>
            <p className="text-3xl font-bold text-gray-900">456</p>
            <p className="text-xs text-blue-600">↑ 8% ce mois</p>
          </CardPro>
          <CardPro className="border-l-4 border-l-yellow-600">
            <p className="text-sm text-gray-500">Revenus</p>
            <p className="text-3xl font-bold text-gray-900">2.5M</p>
            <p className="text-xs text-yellow-600">↑ 15% ce mois</p>
          </CardPro>
          <CardPro className="border-l-4 border-l-purple-600">
            <p className="text-sm text-gray-500">Produits</p>
            <p className="text-3xl font-bold text-gray-900">789</p>
            <p className="text-xs text-purple-600">↑ 5% ce mois</p>
          </CardPro>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CardPro>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ventes mensuelles</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#2D6A4F" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardPro>

          <CardPro>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Catégories populaires</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardPro>
        </div>
      </div>
    </div>
  )
}
