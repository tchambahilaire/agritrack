"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Send, User, Search, MessageCircle, Phone } from "lucide-react"
import toast from "react-hot-toast"

export default function MessagesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [selectedUser, setSelectedUser] = useState<number | null>(null)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  const conversations = [
    { id: 1, name: "Jean Agriculteur", lastMessage: "Votre commande est prête !", time: "10:30", unread: 2, emoji: "👨‍🌾" },
    { id: 2, name: "Marie Fermière", lastMessage: "Merci pour votre achat", time: "Hier", unread: 0, emoji: "👩‍🌾" },
    { id: 3, name: "Paul Cacaoyer", lastMessage: "Disponible demain", time: "Hier", unread: 1, emoji: "🌱" },
  ]

  const messages = [
    { id: 1, user: "Jean Agriculteur", text: "Bonjour, votre commande est prête !", time: "10:30", isMe: false },
    { id: 2, user: "Moi", text: "Super, merci !", time: "10:32", isMe: true },
    { id: 3, user: "Jean Agriculteur", text: "Je vous livre demain matin", time: "10:33", isMe: false },
  ]

  const handleSend = () => {
    if (!message.trim()) return
    toast.success("Message envoyé !")
    setMessage("")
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
          <Link href="/dashboard" className="back-btn-app btn-back-dashboard">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">💬 Messages</span>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Messages</h2>
          <p className="text-gray-500 text-sm">Discutez avec les agriculteurs</p>
        </div>

        {selectedUser === null ? (
          // Liste des conversations
          <>
            <div className="search-box-app">
              <input type="text" placeholder="Rechercher une conversation..." />
            </div>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedUser(conv.id)}
                  className="w-full bg-white rounded-2xl p-4 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all flex items-center gap-4 text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl flex-shrink-0">
                    {conv.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900">{conv.name}</p>
                      <span className="text-xs text-gray-400">{conv.time}</span>
                    </div>
                    <p className="text-sm text-gray-500">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <span className="px-2 py-1 rounded-full bg-green-600 text-white text-xs font-semibold">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </>
        ) : (
          // Conversation
          <>
            <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
              <button onClick={() => setSelectedUser(null)} className="text-gray-500 hover:text-gray-900">
                ←
              </button>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl">
                {conversations.find(c => c.id === selectedUser)?.emoji}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{conversations.find(c => c.id === selectedUser)?.name}</p>
                <p className="text-xs text-gray-400">En ligne</p>
              </div>
              <button className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors">
                <Phone className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto mb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] p-3 rounded-2xl ${msg.isMe ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? 'text-green-200' : 'text-gray-400'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Écrire un message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 p-3 border border-gray-200 rounded-xl text-sm focus:border-green-500 focus:outline-none bg-gray-50"
              />
              <button
                onClick={handleSend}
                className="p-3 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </>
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
