"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { ArrowLeft, Camera, Scan, Check, X } from "lucide-react"

export default function ScanPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<null | { name: string; score: number; origin: string; emoji: string }>(null)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      setResult({
        name: "Maïs Biologique",
        score: 92,
        origin: "Bafoussam, Cameroun",
        emoji: "🌽"
      })
    }, 2000)
  }

  if (status === "loading") {
    return (
      <div className="page-dashboard">
        <div className="container-app text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007a5e] mx-auto"></div>
          <p className="text-gray-500 mt-4 text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">📷 Scanner</span>
        </div>

        <div className="text-center py-4">
          <h2 className="text-2xl font-bold text-gray-900">Scanner un produit</h2>
          <p className="text-gray-500 text-sm">Scannez le code-barres d'un produit pour connaître sa traçabilité</p>
        </div>

        {scanning ? (
          <div className="text-center py-8">
            <div className="w-48 h-48 border-4 border-dashed border-[#007a5e] rounded-3xl flex items-center justify-center mx-auto animate-pulse">
              <Camera className="h-16 w-16 text-[#007a5e]" />
            </div>
            <p className="text-gray-600 mt-4 font-medium text-lg">Analyse en cours...</p>
            <p className="text-gray-400 text-sm">Veuillez patienter</p>
          </div>
        ) : result ? (
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto text-5xl">
                {result.emoji}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-4">{result.name}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-base font-bold">{result.score}%</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-500 text-sm">📍 {result.origin}</span>
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-xl text-left">
                <p className="text-sm font-bold text-gray-700">📋 Traçabilité</p>
                <div className="mt-2 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Plantation - 15/06/2026</div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Croissance - 20/07/2026</div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Récolte - 10/08/2026</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button onClick={() => setResult(null)} className="btn-giant btn-giant-blue">
                  <Scan className="h-6 w-6" />
                  Nouveau scan
                </button>
                <Link href="/products" className="btn-giant btn-giant-green">
                  <Check className="h-6 w-6" />
                  Voir produit
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-48 h-48 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto border-2 border-dashed border-gray-300">
              <Camera className="h-16 w-16 text-gray-400" />
            </div>
            <button
              onClick={handleScan}
              className="btn-giant btn-giant-blue mt-6"
            >
              <Camera className="h-6 w-6" />
              Scanner un produit
            </button>
            <p className="text-gray-400 text-sm mt-4">
              Scannez le code-barres d'un produit<br />
              pour connaître sa traçabilité
            </p>
          </div>
        )}

        <div className="bottom-nav-app mt-4">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app active">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
