import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="page-about">
      <div className="container-app">
        <div className="header-app">
          <Link href="/" className="btn-giant-back btn-giant-green">← Retour</Link>
          <Link href="/" className="logo-app">Agri<span>Track</span></Link>
        </div>
        <div className="section-app">
          <span className="icon">🌱</span>
          <h3>Notre Mission</h3>
          <p>Connecter directement les agriculteurs camerounais aux consommateurs pour garantir la traçabilité des produits agricoles.</p>
        </div>
        <div className="section-app">
          <span className="icon">👁️</span>
          <h3>Notre Vision</h3>
          <p>Devenir la référence en matière de traçabilité agricole en Afrique centrale.</p>
        </div>
        <div className="section-app">
          <span className="icon">💎</span>
          <h3>Nos Valeurs</h3>
          <div className="values-app">
            <div className="item"><span className="emoji">🔍</span><div className="label">Transparence</div><div className="desc">Traçabilité complète</div></div>
            <div className="item"><span className="emoji">🤝</span><div className="label">Confiance</div><div className="desc">Relations directes</div></div>
            <div className="item"><span className="emoji">🌍</span><div className="label">Durabilité</div><div className="desc">Agriculture responsable</div></div>
            <div className="item"><span className="emoji">🇨🇲</span><div className="label">Cameroun</div><div className="desc">Produits locaux</div></div>
          </div>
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
