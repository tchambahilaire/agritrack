"use client"

import { useState } from "react"
import Link from "next/link"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="page-contact">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-orange">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
        </div>
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">📧 Prenons contact</h2>
          <p className="text-sm text-gray-500">Nous sommes à votre écoute !</p>
        </div>
        {submitted ? (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-center">✅ Votre message a été envoyé avec succès !</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group-app"><label>Nom complet</label><input type="text" placeholder="Jean Dupont" /></div>
            <div className="form-group-app"><label>Email</label><input type="email" placeholder="jean@email.com" /></div>
            <div className="form-group-app"><label>Sujet</label><input type="text" placeholder="Sujet de votre message" /></div>
            <div className="form-group-app"><label>Message</label><textarea className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:border-[#007a5e] focus:outline-none bg-[#f9fafb]" rows={4} placeholder="Décrivez votre demande..."></textarea></div>
            <button type="submit" className="btn-giant btn-giant-orange">📤 Envoyer</button>
          </form>
        )}
        <div className="info-list-app mt-4">
          <div className="info-item-app"><span className="icon">📍</span><div><div className="label">Adresse</div><div className="value">Yaoundé, Cameroun</div></div></div>
          <div className="info-item-app"><span className="icon">📱</span><div><div className="label">Téléphone</div><div className="value">+237 6XX XXX XXX</div></div></div>
          <div className="info-item-app"><span className="icon">📧</span><div><div className="label">Email</div><div className="value">contact@agritrack.com</div></div></div>
          <div className="info-item-app"><span className="icon">⏰</span><div><div className="label">Horaires</div><div className="value">Lun - Ven : 8h - 18h</div></div></div>
        </div>
        <div className="bottom-nav-app">
          <Link href="/" className="nav-item-app">🏠<span>Accueil</span></Link>
          <Link href="/products" className="nav-item-app">📦<span>Produits</span></Link>
          <Link href="/dashboard" className="nav-item-app">📊<span>Données</span></Link>
          <Link href="/profile" className="nav-item-app">👤<span>Profil</span></Link>
        </div>
      </div>
    </div>
  )
}
