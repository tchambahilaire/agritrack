"use client"

import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function NotFound() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl">
        <div className="text-8xl mb-4">🔍</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-xl text-gray-600 mb-2">Page non trouvée</p>
        <p className="text-sm text-gray-400 mb-6">La page que vous recherchez n'existe pas ou a été déplacée.</p>
        <div className="flex flex-col gap-3">
          <Link href="/" className="btn-giant btn-giant-green">
            <Home className="h-6 w-6" />
            Retour à l'accueil
          </Link>
          <button onClick={() => router.back()} className="btn-giant btn-giant-blue">
            <ArrowLeft className="h-6 w-6" />
            Page précédente
          </button>
        </div>
      </div>
    </div>
  )
}
