"use client"

import { useEffect } from "react"
import Link from "next/link"
import { RefreshCw, Home } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Erreur:", error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl">
        <div className="text-8xl mb-4">😱</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Oups ! Une erreur est survenue</h1>
        <p className="text-gray-600 mb-6">Nous nous excusons pour la gêne occasionnée. Veuillez réessayer.</p>
        <div className="flex flex-col gap-3">
          <button onClick={reset} className="btn-giant btn-giant-blue">
            <RefreshCw className="h-6 w-6" />
            Réessayer
          </button>
          <Link href="/" className="btn-giant btn-giant-green">
            <Home className="h-6 w-6" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
