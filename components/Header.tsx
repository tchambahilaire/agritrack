'use client'

import Link from "next/link"
import { useSession } from "next-auth/react"
import LanguageSelector from "./LanguageSelector"
import { Bell, Search } from "lucide-react"

export default function Header() {
  const { data: session } = useSession()

  return (
    <header className="header-app">
      <div className="flex items-center justify-between">
        <Link href="/" className="logo-app">Agri<span>Track</span></Link>
        <div className="flex items-center gap-2">
          <Link href="/products" className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
            <Search className="h-5 w-5 text-gray-500" />
          </Link>
          {session && (
            <Link href="/notifications" className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5 text-gray-500" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">3</span>
            </Link>
          )}
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
