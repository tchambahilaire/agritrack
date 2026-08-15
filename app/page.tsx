"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { LogIn, UserPlus, LogOut, User, Bell, CreditCard, Settings, Shield, MessageCircle, Bot, Truck, Globe } from "lucide-react"

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <div className="page-home">
      <div className="container-app">
        {/* Header */}
        <div className="header-app">
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="header-actions-app">
            <Link href="/products">🔍</Link>
            {session && (
              <Link href="/notifications" className="relative">
                🔔
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">3</span>
              </Link>
            )}
          </div>
        </div>

        {/* Hero */}
        <div className="hero-app">
          <div className="badge">🇨🇲 Cameroun</div>
          <h2>Du champ<br /><span>à votre table</span></h2>
          <p>Connectez-vous avec les agriculteurs</p>
          
          {/* Boutons Connexion / Inscription / Déconnexion */}
          <div className="mt-4 flex flex-col gap-3">
            {session ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                    {session.user?.name?.charAt(0) || "U"}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-bold text-white">{session.user?.name}</p>
                    <p className="text-sm text-white/60">{session.user?.email}</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-green-400/20 text-green-200 text-xs font-bold">● En ligne</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/dashboard" className="btn-giant btn-giant-blue">
                    <User className="h-6 w-6" />
                    Dashboard
                  </Link>
                  <button onClick={() => signOut()} className="btn-giant btn-giant-red">
                    <LogOut className="h-6 w-6" />
                    Déconnexion
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" className="btn-giant btn-giant-blue">
                  <LogIn className="h-6 w-6" />
                  Connexion
                </Link>
                <Link href="/register" className="btn-giant btn-giant-green">
                  <UserPlus className="h-6 w-6" />
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="stats-app">
          <div className="stat-app"><div className="value">24</div><div className="label">Produits</div><div className="change">↑ 12%</div></div>
          <div className="stat-app"><div className="value">18</div><div className="label">Ventes</div><div className="change">↑ 8%</div></div>
          <div className="stat-app"><div className="value">450K</div><div className="label">Revenus</div><div className="change">↑ 15%</div></div>
          <div className="stat-app"><div className="value">4.8★</div><div className="label">Note</div><div className="change">↑ 0.2</div></div>
        </div>

        {/* Features */}
        <div className="features-title-app">Pourquoi AgriTrack</div>
        <div className="feature-app">
          <div className="icon">🛡️</div>
          <div className="info"><h4>Traçabilité complète</h4><p>Suivez chaque étape</p></div>
        </div>
        <div className="feature-app">
          <div className="icon">👥</div>
          <div className="info"><h4>Connexion directe</h4><p>Sans intermédiaires</p></div>
        </div>
        <div className="feature-app">
          <div className="icon">🚚</div>
          <div className="info"><h4>Produits frais</h4><p>Récoltés à maturité</p></div>
        </div>

        {/* Nouveaux liens - Fonctionnalités avancées */}
        <div className="features-title-app" style={{ marginTop: "20px" }}>🆕 Fonctionnalités avancées</div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <Link href="/chat" className="btn-giant btn-giant-blue flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Chat
          </Link>
          <Link href="/ai" className="btn-giant btn-giant-purple flex items-center gap-2">
            <Bot className="h-5 w-5" />
            IA Assistant
          </Link>
          <Link href="/delivery" className="btn-giant btn-giant-orange flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Livraison
          </Link>
          <Link href="/settings" className="btn-giant btn-giant-gray flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Langue
          </Link>
        </div>

        {/* Boutons info */}
        <div className="features-title-app" style={{ marginTop: "20px" }}>📋 Informations</div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <Link href="/about" className="btn-giant btn-giant-green">🌱 À propos</Link>
          <Link href="/faq" className="btn-giant btn-giant-purple">❓ FAQ</Link>
          <Link href="/contact" className="btn-giant btn-giant-orange">📧 Contact</Link>
          <Link href="/terms" className="btn-giant btn-giant-red">📜 Conditions</Link>
        </div>

        {/* Bottom Nav */}
        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app active">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
