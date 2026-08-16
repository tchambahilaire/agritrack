"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useTranslation } from "@/hooks/useTranslation"
import Header from "@/components/Header"
import { LogIn, UserPlus, LogOut, User } from "lucide-react"

export default function HomePage() {
  const { data: session } = useSession()
  const { t } = useTranslation()

  return (
    <div className="page-home">
      <div className="container-app">
        <Header />

        <div className="hero-app">
          <div className="badge">{t('page.home.badge')}</div>
          <h2>{t('page.home.title')}</h2>
          <p>{t('page.home.subtitle')}</p>
          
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
                  <span className="px-3 py-1.5 rounded-full bg-green-400/20 text-green-200 text-xs font-bold">● {t('nav.active')}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/dashboard" className="btn-giant btn-giant-blue">
                    <User className="h-6 w-6" />
                    {t('nav.dashboard')}
                  </Link>
                  <button onClick={() => signOut()} className="btn-giant btn-giant-red">
                    <LogOut className="h-6 w-6" />
                    {t('nav.logout')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" className="btn-giant btn-giant-blue">
                  <LogIn className="h-6 w-6" />
                  {t('nav.login')}
                </Link>
                <Link href="/register" className="btn-giant btn-giant-green">
                  <UserPlus className="h-6 w-6" />
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="stats-app">
          <div className="stat-app"><div className="value">24</div><div className="label">{t('page.dashboard.stats.products')}</div><div className="change">↑ 12%</div></div>
          <div className="stat-app"><div className="value">18</div><div className="label">{t('page.dashboard.stats.sales')}</div><div className="change">↑ 8%</div></div>
          <div className="stat-app"><div className="value">450K</div><div className="label">{t('page.dashboard.stats.revenue')}</div><div className="change">↑ 15%</div></div>
          <div className="stat-app"><div className="value">4.8★</div><div className="label">{t('page.dashboard.stats.rating')}</div><div className="change">↑ 0.2</div></div>
        </div>

        <div className="features-title-app">{t('page.home.features.title')}</div>
        <div className="feature-app">
          <div className="icon">🛡️</div>
          <div className="info"><h4>{t('page.home.features.tracability')}</h4><p>{t('page.home.features.tracability.desc')}</p></div>
        </div>
        <div className="feature-app">
          <div className="icon">👥</div>
          <div className="info"><h4>{t('page.home.features.direct')}</h4><p>{t('page.home.features.direct.desc')}</p></div>
        </div>
        <div className="feature-app">
          <div className="icon">🚚</div>
          <div className="info"><h4>{t('page.home.features.fresh')}</h4><p>{t('page.home.features.fresh.desc')}</p></div>
        </div>

        <div className="features-title-app" style={{ marginTop: "20px" }}>{t('page.home.info')}</div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <Link href="/about" className="btn-giant btn-giant-green">🌱 {t('page.home.about')}</Link>
          <Link href="/faq" className="btn-giant btn-giant-purple">❓ {t('page.home.faq')}</Link>
          <Link href="/contact" className="btn-giant btn-giant-orange">📧 {t('page.home.contact')}</Link>
          <Link href="/terms" className="btn-giant btn-giant-red">📜 {t('page.home.terms')}</Link>
        </div>

        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app active">🏠<span>{t('nav.home')}</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>{t('nav.products')}</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>{t('nav.dashboard')}</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>{t('nav.profile')}</span></Link>
        </div>
      </div>
    </div>
  )
}
