"use client"

import { useState, useEffect, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Send, User, Search, Phone, Video, MoreVertical } from "lucide-react"

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: string
  read: boolean
}

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  online: boolean
}

export default function ChatPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [selectedChat, setSelectedChat] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    // Simuler des messages
    if (selectedChat) {
      setMessages([
        { id: "1", senderId: "other", content: "Bonjour ! Votre commande est prête.", timestamp: "10:30", read: true },
        { id: "2", senderId: "me", content: "Super, merci !", timestamp: "10:32", read: true },
        { id: "3", senderId: "other", content: "Je vous livre demain matin.", timestamp: "10:33", read: false },
      ])
    }
  }, [status, router, selectedChat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const conversations: Conversation[] = [
    { id: "1", name: "Jean Agriculteur", avatar: "👨‍🌾", lastMessage: "Votre commande est prête !", time: "10:30", unread: 2, online: true },
    { id: "2", name: "Marie Fermière", avatar: "👩‍🌾", lastMessage: "Merci pour votre achat", time: "Hier", unread: 0, online: false },
    { id: "3", name: "Paul Cacaoyer", avatar: "🌱", lastMessage: "Disponible demain", time: "Hier", unread: 1, online: true },
  ]

  const handleSend = () => {
    if (!message.trim()) return
    setMessages([...messages, {
      id: Date.now().toString(),
      senderId: "me",
      content: message,
      timestamp: new Date().toLocaleTimeString(),
      read: true
    }])
    setMessage("")
  }

  if (status === "loading") {
    return <div className="flex items-center justify-center h-96">Chargement...</div>
  }

  if (!session) return null

  return (
    <div className="page-dashboard">
      <div className="container-app">
        {/* Header */}
        <div className="header-app">
          <Link href="/dashboard" className="btn-giant-back btn-giant-blue">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
          <span className="status-badge-app">💬 Chat</span>
        </div>

        {selectedChat ? (
          // Vue conversation
          <>
            <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
              <button onClick={() => setSelectedChat(null)} className="text-gray-500 hover:text-gray-900">
                ←
              </button>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl">
                {conversations.find(c => c.id === selectedChat)?.avatar}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{conversations.find(c => c.id === selectedChat)?.name}</p>
                <p className="text-xs text-green-600">● En ligne</p>
              </div>
              <button className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors">
                <Phone className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors">
                <Video className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto mb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${msg.senderId === 'me' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <p className={`text-xs mt-1 ${msg.senderId === 'me' ? 'text-green-200' : 'text-gray-400'}`}>{msg.timestamp}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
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
        ) : (
          // Liste des conversations
          <>
            <div className="search-box-app">
              <input type="text" placeholder="Rechercher une conversation..." />
            </div>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedChat(conv.id)}
                  className="w-full bg-white rounded-2xl p-4 border border-gray-100 hover:border-green-200 hover:shadow-md transition-all flex items-center gap-4 text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl flex-shrink-0 relative">
                    {conv.avatar}
                    {conv.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>}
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
