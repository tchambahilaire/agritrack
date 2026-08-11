"use client"

import { useState } from "react"
import Link from "next/link"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    { question: "Comment fonctionne AgriTrack ?", answer: "AgriTrack met en relation directe les agriculteurs camerounais et les consommateurs avec une traçabilité complète des produits." },
    { question: "Comment créer un compte ?", answer: "Cliquez sur 'S'inscrire' et remplissez le formulaire avec vos informations." },
    { question: "Comment ajouter un produit ?", answer: "Connectez-vous, allez dans 'Produits' et cliquez sur 'Ajouter'." },
    { question: "Comment suivre un produit ?", answer: "Chaque produit a un historique de traçabilité avec les étapes de production." },
    { question: "Quels sont les modes de paiement ?", answer: "Mobile Money, virement bancaire et paiement à la livraison." },
  ]

  const toggleFAQ = (index: number) => setOpenIndex(openIndex === index ? null : index)

  return (
    <div className="page-faq">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-purple">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
        </div>
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">❓ Foire Aux Questions</h2>
          <p className="text-sm text-gray-500">Trouvez rapidement des réponses</p>
        </div>
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item-app">
            <div className="question" onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span className={`arrow ${openIndex === index ? "open" : ""}`}>▼</span>
            </div>
            <div className={`answer ${openIndex === index ? "open" : ""}`}>{faq.answer}</div>
          </div>
        ))}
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
