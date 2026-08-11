import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="page-terms">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-red">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
        </div>
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">📜 Conditions Générales</h2>
        </div>
        <div className="term-item-app"><h4>1. Acceptation</h4><p>En utilisant AgriTrack, vous acceptez nos conditions générales.</p></div>
        <div className="term-item-app"><h4>2. Compte</h4><p>Vous êtes responsable de la confidentialité de votre mot de passe.</p></div>
        <div className="term-item-app"><h4>3. Traçabilité</h4><p>Chaque produit bénéficie d'une traçabilité complète.</p></div>
        <div className="term-item-app"><h4>4. Données</h4><p>Vos données sont confidentielles et protégées.</p></div>
        <div className="term-item-app"><h4>5. Paiements</h4><p>Les paiements sont sécurisés via Mobile Money.</p></div>
        <div className="update-date-app">📅 Dernière mise à jour : 11 août 2026</div>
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
