"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Bell, CheckCircle, Info, MessageCircle, AlertTriangle, X } from "lucide-react"

export default function NotificationsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  const notifications = [
    { id: "1", title: "Nouveau produit disponible", message: "Maïs biologique ajouté par Jean Agriculteur", type: "info", read: false, time: "Il y a 5 min" },
    { id: "2", title: "Votre commande est prête", message: "Commande #CMD-001 prête à être livrée", type: "success", read: false, time: "Il y a 1h" },
    { id: "3", title: "Nouveau message", message: "Jean Agriculteur vous a envoyé un message", type: "message", read: true, time: "Il y a 2h" },
  ]

  if (status === "loading") return <div className="flex items-center justify-center h-96">Chargement...</div>
  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">🔔 Notifications</span>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
          <p className="text-gray-500 text-sm">Restez informé de vos activités</p>
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Aucune notification</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div key={notif.id} className={`p-4 rounded-2xl border transition-all ${notif.read ? 'bg-white border-gray-100' : 'bg-blue-50 border-blue-200'}`}>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {notif.type === "success" && <CheckCircle className="h-5 w-5 text-green-500" />}
                    {notif.type === "message" && <MessageCircle className="h-5 w-5 text-blue-500" />}
                    {notif.type === "warning" && <AlertTriangle className="h-5 w-5 text-yellow-500" />}
                    {notif.type === "info" && <Info className="h-5 w-5 text-gray-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{notif.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-2">{notif.time}</p>
                  </div>
                  {!notif.read && <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>}
                </div>
              </div>
            ))}
          </div>
        )}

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
