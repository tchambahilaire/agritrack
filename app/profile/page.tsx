"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, User, Mail, Phone, MapPin, LogOut, Package, ShoppingBag, Star } from "lucide-react"

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  if (status === "unauthenticated") {
    router.push("/login")
    return null
  }

  if (status === "loading") {
    return (
      <div className="page-profile">
        <div className="container-app text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007a5e] mx-auto"></div>
          <p className="text-gray-500 mt-4 text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  const user = session?.user

  return (
    <div className="page-profile">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-purple">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <button onClick={() => signOut()} className="btn-giant-back btn-giant-red">
            <LogOut className="h-5 w-5" />
            Déconnexion
          </button>
        </div>

        <div className="profile-card-app">
          <div className="avatar">{user?.name?.charAt(0) || "U"}</div>
          <div className="info">
            <div className="name text-lg">{user?.name}</div>
            <div className="email">{user?.email}</div>
            <div className="role">{user?.role || "Utilisateur"}</div>
          </div>
        </div>

        <div className="stats-mini-app">
          <div className="item"><div className="value">24</div><div className="label">Produits</div></div>
          <div className="item"><div className="value">18</div><div className="label">Ventes</div></div>
          <div className="item"><div className="value">4.8★</div><div className="label">Note</div></div>
        </div>

        <div className="info-list-app">
          <div className="info-item-app"><span className="icon">👤</span><div><div className="label">Nom</div><div className="value">{user?.name}</div></div></div>
          <div className="info-item-app"><span className="icon">📧</span><div><div className="label">Email</div><div className="value">{user?.email}</div></div></div>
          <div className="info-item-app"><span className="icon">📱</span><div><div className="label">Téléphone</div><div className="value">+237 6XX XXX XXX</div></div></div>
          <div className="info-item-app"><span className="icon">📍</span><div><div className="label">Localisation</div><div className="value">Yaoundé, Cameroun</div></div></div>
        </div>

        <button onClick={() => signOut()} className="btn-giant btn-giant-red mt-4">
          <LogOut className="h-6 w-6" />
          Se déconnecter
        </button>

        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app active">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
