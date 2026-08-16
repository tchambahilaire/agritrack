"use client"

import { useEffect, useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslation } from "@/hooks/useTranslation"
import { 
  Package, ShoppingBag, TrendingUp, Star, ArrowLeft, 
  Plus, LogOut, User, Bell, CreditCard, Settings, Shield,
  MessageCircle, Bot, Truck, Globe
} from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const { t } = useTranslation()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (status === "authenticated") setLoading(false)
  }, [status, router])

  if (loading) {
    return (
      <div className="page-dashboard">
        <div className="container-app text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007a5e] mx-auto"></div>
          <p className="text-gray-500 mt-4 text-sm">{t('loading')}</p>
        </div>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-blue">← {t('nav.back')}</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="relative p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">3</span>
            </Link>
            <button onClick={() => signOut()} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-2xl hover:bg-red-700 transition-all shadow-md hover:shadow-lg">
              <LogOut className="h-4 w-4" />
              {t('nav.logout')}
            </button>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-4 flex items-center justify-between">
          <span>👋 {t('page.dashboard.welcome')}, <strong className="text-gray-900 text-base">{session.user?.name || "Utilisateur"}</strong></span>
          <span className="text-xs px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold">{session.user?.role || "Membre"}</span>
        </div>

        <div className="stats-grid-app">
          <div className="stat-card-app"><div className="icon">📦</div><div className="value">24</div><div className="label">{t('page.dashboard.stats.products')}</div></div>
          <div className="stat-card-app"><div className="icon">🛒</div><div className="value">18</div><div className="label">{t('page.dashboard.stats.sales')}</div></div>
          <div className="stat-card-app"><div className="icon">📈</div><div className="value">450K</div><div className="label">{t('page.dashboard.stats.revenue')}</div></div>
          <div className="stat-card-app"><div className="icon">⭐</div><div className="value">4.8★</div><div className="label">{t('page.dashboard.stats.rating')}</div></div>
        </div>

        <div className="features-title-app">{t('page.dashboard.quick_actions')}</div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <Link href="/products/add" className="btn-giant btn-giant-green flex-col gap-1">
            <span className="text-4xl">➕</span>
            {t('action.add')}
          </Link>
          <Link href="/scan" className="btn-giant btn-giant-blue flex-col gap-1">
            <span className="text-4xl">📷</span>
            {t('nav.scan')}
          </Link>
          <Link href="/marketplace" className="btn-giant btn-giant-purple flex-col gap-1">
            <span className="text-4xl">🛒</span>
            {t('nav.marketplace')}
          </Link>
        </div>

        <div className="features-title-app">{t('page.dashboard.new_features')}</div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/chat" className="btn-giant btn-giant-blue flex-col gap-1">
            <span className="text-4xl">💬</span>
            {t('nav.chat')}
          </Link>
          <Link href="/ai" className="btn-giant btn-giant-purple flex-col gap-1">
            <span className="text-4xl">🧠</span>
            {t('nav.ai')}
          </Link>
          <Link href="/delivery" className="btn-giant btn-giant-orange flex-col gap-1">
            <span className="text-4xl">🚚</span>
            {t('nav.delivery')}
          </Link>
          <Link href="/settings" className="btn-giant btn-giant-gray flex-col gap-1">
            <span className="text-4xl">🌍</span>
            {t('nav.settings')}
          </Link>
        </div>

        <div className="weather-app">
          <div className="title">{t('page.dashboard.weather')}</div>
          <div className="weather-grid-app">
            <div className="item"><div className="emoji">🌡️</div><div className="value">28°C</div><div className="label">{t('page.dashboard.temperature')}</div></div>
            <div className="item"><div className="emoji">💧</div><div className="value">65%</div><div className="label">{t('page.dashboard.humidity')}</div></div>
            <div className="item"><div className="emoji">🌧️</div><div className="value">20mm</div><div className="label">{t('page.dashboard.rain')}</div></div>
          </div>
        </div>

        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>{t('nav.home')}</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>{t('nav.products')}</span></Link>
          <Link href="/dashboard" className="nav-item-app active">📊<span>{t('nav.dashboard')}</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>{t('nav.profile')}</span></Link>
        </div>
      </div>
    </div>
  )
}
