"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslation } from "@/hooks/useTranslation"
import { ArrowLeft, User, Mail, Phone, MapPin, LogOut, Package, ShoppingBag, Star, Bell, CreditCard, Settings, MessageCircle, Bot, Truck } from "lucide-react"

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const { t } = useTranslation()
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
          <p className="text-gray-500 mt-4 text-sm">{t('loading')}</p>
        </div>
      </div>
    )
  }

  const user = session?.user

  return (
    <div className="page-profile">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-purple">← {t('nav.back')}</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <button onClick={() => signOut()} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-2xl hover:bg-red-700 transition-all shadow-md hover:shadow-lg">
            <LogOut className="h-4 w-4" />
            {t('nav.logout')}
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
          <div className="item"><div className="value">24</div><div className="label">{t('page.dashboard.stats.products')}</div></div>
          <div className="item"><div className="value">18</div><div className="label">{t('page.dashboard.stats.sales')}</div></div>
          <div className="item"><div className="value">4.8★</div><div className="label">{t('page.dashboard.stats.rating')}</div></div>
        </div>

        <div className="info-list-app">
          <div className="info-item-app">
            <span className="icon">👤</span>
            <div><div className="label">{t('page.profile.name')}</div><div className="value">{user?.name}</div></div>
          </div>
          <div className="info-item-app">
            <span className="icon">📧</span>
            <div><div className="label">{t('page.profile.email')}</div><div className="value">{user?.email}</div></div>
          </div>
          <div className="info-item-app">
            <span className="icon">📱</span>
            <div><div className="label">{t('page.profile.phone')}</div><div className="value">+237 6XX XXX XXX</div></div>
          </div>
          <div className="info-item-app">
            <span className="icon">📍</span>
            <div><div className="label">{t('page.profile.location')}</div><div className="value">Yaoundé, Cameroun</div></div>
          </div>
        </div>

        <div className="features-title-app" style={{ marginTop: "16px" }}>🆕 {t('page.dashboard.new_features')}</div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <Link href="/chat" className="btn-giant btn-giant-blue flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            {t('nav.chat')}
          </Link>
          <Link href="/ai" className="btn-giant btn-giant-purple flex items-center gap-2">
            <Bot className="h-5 w-5" />
            {t('nav.ai')}
          </Link>
          <Link href="/delivery" className="btn-giant btn-giant-orange flex items-center gap-2">
            <Truck className="h-5 w-5" />
            {t('nav.delivery')}
          </Link>
          <Link href="/settings" className="btn-giant btn-giant-gray flex items-center gap-2">
            <Settings className="h-5 w-5" />
            {t('nav.settings')}
          </Link>
        </div>

        <button onClick={() => signOut()} className="btn-giant btn-giant-red mt-4">
          <LogOut className="h-6 w-6" />
          {t('page.profile.logout')}
        </button>

        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>{t('nav.home')}</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>{t('nav.products')}</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>{t('nav.dashboard')}</span></Link>
          <Link href="/profile" className="nav-item-app active">👤<span>{t('nav.profile')}</span></Link>
        </div>
      </div>
    </div>
  )
}
