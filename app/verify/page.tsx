"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle, XCircle } from "lucide-react"

export default function VerifyPage() {
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")

  useEffect(() => {
    const token = searchParams.get("token")
    if (token) {
      setTimeout(() => {
        setStatus("success")
      }, 2000)
    } else {
      setStatus("error")
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-xl">
        {status === "loading" && (
          <>
            <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-xl font-bold text-gray-900 mt-4">Vérification en cours...</h2>
            <p className="text-gray-500 text-sm mt-2">Veuillez patienter</p>
          </>
        )}
        {status === "success" && (
          <>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Email vérifié !</h2>
            <p className="text-gray-500 text-sm mt-2">Votre compte a été confirmé avec succès.</p>
            <Link href="/login" className="btn-giant btn-giant-green mt-6">
              Se connecter
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="h-10 w-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Lien invalide</h2>
            <p className="text-gray-500 text-sm mt-2">Le lien de vérification est invalide ou a expiré.</p>
            <Link href="/login" className="btn-giant btn-giant-blue mt-6">
              Retour à la connexion
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
