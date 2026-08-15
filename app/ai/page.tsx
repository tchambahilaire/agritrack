"use client"

import { useState, useRef, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Send, Bot, User, Sparkles, RefreshCw, Mic } from "lucide-react"

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export default function AIPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "👋 Bonjour ! Je suis AgriBot, votre assistant agricole intelligent. Posez-moi toutes vos questions sur l'agriculture, les cultures, les prix du marché, ou les techniques agricoles.",
      timestamp: new Date().toLocaleTimeString()
    }
  ])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const suggestions = [
    "Quel est le prix du maïs cette semaine ?",
    "Comment cultiver des tomates en saison sèche ?",
    "Quelles sont les meilleures variétés de cacao ?",
    "Quand planter le haricot vert ?",
    "Comment lutter contre les ravageurs ?",
  ]

  const handleSend = async () => {
    if (!message.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date().toLocaleTimeString()
    }
    setMessages(prev => [...prev, userMessage])
    setMessage("")
    setLoading(true)

    try {
      const history = messages
        .filter(m => m.role !== 'system')
        .slice(-10)
        .map(m => ({
          role: m.role,
          content: m.content
        }))

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message,
          history: history,
        }),
      })

      const data = await res.json()
      const reply = data.reply || "Je n'ai pas pu traiter votre demande."

      const aiMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: reply,
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: "❌ Désolé, une erreur est survenue. Veuillez réessayer.",
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  if (status === "loading") {
    return <div className="flex items-center justify-center h-96">Chargement...</div>
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-purple">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">🧠 IA</span>
        </div>

        <div className="text-center mb-3">
          <div className="flex items-center justify-center gap-3 mb-1">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg">
              <Bot className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">AgriBot</h2>
              <p className="text-sm text-gray-500">Assistant agricole intelligent</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto mb-3 bg-gray-50 rounded-2xl p-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-white border border-gray-200 text-gray-900 shadow-sm'}`}>
                <div className="flex items-center gap-2 mb-1">
                  {msg.role === 'assistant' ? (
                    <Bot className="h-4 w-4 text-purple-600" />
                  ) : (
                    <User className="h-4 w-4 text-white" />
                  )}
                  <span className="text-xs opacity-70">{msg.timestamp}</span>
                </div>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-purple-600 animate-spin" />
                  <span className="text-sm text-gray-400">AgriBot réfléchit...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => {
                setMessage(suggestion)
                setTimeout(handleSend, 300)
              }}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-purple-100 hover:text-purple-700 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Posez votre question à AgriBot..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 p-3 border border-gray-200 rounded-xl text-sm focus:border-purple-500 focus:outline-none bg-gray-50"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="p-3 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>

        <div className="text-center text-xs text-gray-400 mt-2">
          🔒 Conversations sécurisées - IA DeepSeek
        </div>

        <div className="bottom-nav-app mt-3">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app active">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
