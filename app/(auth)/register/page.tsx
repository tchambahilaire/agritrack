"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTranslation } from "@/hooks/useTranslation"
import toast from "react-hot-toast"
import { UserPlus, Mail, Lock, User, Phone, MapPin } from "lucide-react"

export default function RegisterPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "CONSUMER",
    location: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (formData.password !== formData.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas")
      setLoading(false)
      return
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          role: formData.role,
          location: formData.location,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.error || t('error.500'))
        setLoading(false)
        return
      }

      toast.success(t('success'))
      router.push("/login")
    } catch (error) {
      toast.error(t('error.500'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-register">
      <div className="auth-container">
        <Link href="/" className="btn-giant-back btn-giant-pink mb-4">← {t('nav.back')}</Link>

        <div className="auth-logo">
          <span className="icon">🌿</span>
          <h1>Agri<span>Track</span></h1>
          <p>{t('auth.register.title')}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group-app">
            <label>{t('auth.register.name')}</label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="text" className="pl-12" placeholder="Jean Dupont" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.email')}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="email" className="pl-12" placeholder="exemple@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.password')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="password" className="pl-12" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.confirm')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="password" className="pl-12" placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} required />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.phone')}</label>
            <div className="relative">
              <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="tel" className="pl-12" placeholder="+237 6XX XXX XXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.role')}</label>
            <div className="radio-group-app">
              <label><input type="radio" name="role" value="CONSUMER" checked={formData.role === "CONSUMER"} onChange={(e) => setFormData({ ...formData, role: e.target.value })} /> {t('role.consumer')}</label>
              <label><input type="radio" name="role" value="FARMER" checked={formData.role === "FARMER"} onChange={(e) => setFormData({ ...formData, role: e.target.value })} /> {t('role.farmer')}</label>
              <label><input type="radio" name="role" value="BUYER" checked={formData.role === "BUYER"} onChange={(e) => setFormData({ ...formData, role: e.target.value })} /> {t('role.buyer')}</label>
            </div>
          </div>
          <div className="form-group-app">
            <label>{t('auth.register.location')}</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="text" className="pl-12" placeholder="Douala, Yaoundé, etc." value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn-giant btn-giant-pink" disabled={loading}>
            <UserPlus className="h-6 w-6" />
            {loading ? t('loading') : t('auth.register.button')}
          </button>
        </form>

        <div className="auth-link-app">
          {t('auth.register.login')} <Link href="/login">{t('nav.login')}</Link>
        </div>
      </div>
    </div>
  )
}
