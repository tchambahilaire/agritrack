"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslation } from "@/hooks/useTranslation"
import toast from "react-hot-toast"
import { Mail, Lock, LogIn } from "lucide-react"

export default function LoginPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({ email: "", password: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })
      if (result?.error) {
        toast.error(t('error.invalid_credentials'))
      } else {
        toast.success(t('success'))
        router.push("/dashboard")
        router.refresh()
      }
    } catch (error) {
      toast.error(t('error.500'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-login">
      <div className="auth-container">
        <Link href="/" className="btn-giant-back btn-giant-blue mb-4">← {t('nav.back')}</Link>

        <div className="auth-logo">
          <span className="icon">🌿</span>
          <h1>Agri<span>Track</span></h1>
          <p>{t('auth.login.title')}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group-app">
            <label>{t('auth.login.email')}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="email" className="pl-12" placeholder="exemple@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.login.password')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="password" className="pl-12" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
            </div>
          </div>
          <button type="submit" className="btn-giant btn-giant-blue" disabled={loading}>
            <LogIn className="h-6 w-6" />
            {loading ? t('loading') : t('auth.login.button')}
          </button>
        </form>

        <div className="auth-link-app">
          {t('auth.login.register')} <Link href="/register">{t('nav.register')}</Link>
        </div>
      </div>
    </div>
  )
}
