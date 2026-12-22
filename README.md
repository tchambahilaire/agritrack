🌽 AgriTrack - Traçabilité Agricole Camerounaise

![AgriTrack Logo](https://via.placeholder.com/1200x300/1B4332/FFFFFF?text=AgriTrack)

[![CI/CD Pipeline](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?style=flat-square&logo=github-actions)](https://github.com/votre-username/agritrack/actions)
[![Next.js](https://img.shields.io/badge/Next.js-14.0.4-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.6.0-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 📋 Table des matières
- [Problème résolu](#problème-résolu)
- [Solution](#solution)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Installation](#installation)
- [Variables d'environnement](#variables-denvironnement)
- [Déploiement](#déploiement)
- [Structure du projet](#structure-du-projet)
- [API Endpoints](#api-endpoints)
- [Tests](#tests)
- [Contribution](#contribution)
- [Licence](#licence)
- [Contact](#contact)

---

## 🎯 Problème résolu

### Le constat au Cameroun

| Problème | Impact |
|----------|--------|
| **Manque de traçabilité** | Les consommateurs ne savent pas d'où viennent leurs produits |
| **Intermédiaires multiples** | Les agriculteurs vendent à perte, les prix sont gonflés |
| **Pertes post-récolte** | Jusqu'à 40% des produits sont perdus |
| **Défiance des consommateurs** | Doute sur la qualité et l'origine des produits |
| **Accès au marché limité** | Les petits agriculteurs n'ont pas accès aux consommateurs |

### La solution AgriTrack

AgriTrack est une **plateforme de traçabilité agricole** qui connecte directement les agriculteurs camerounais aux consommateurs, en garantissant la **transparence totale** du parcours du produit.

---

## 💡 Solution

### Comment ça fonctionne ?

🌱 Plantation → 🌿 Croissance → 🌾 Récolte → 📦 Transport → 🏠 Livraison
↓ ↓ ↓ ↓ ↓
📍 GPS 📅 Date 📸 Photo 🚚 Suivi ⭐ Notation
text


### Pour les agriculteurs
- ✅ **Vendre directement** sans intermédiaires
- ✅ **Gagner plus** avec des prix justes
- ✅ **Traçabilité** de leurs produits
- ✅ **Visibilité** sur le marché
- ✅ **Notation** par les consommateurs

### Pour les consommateurs
- ✅ **Produits frais** et de qualité
- ✅ **Origine certifiée** des produits
- ✅ **Traçabilité complète**
- ✅ **Prix justes** sans intermédiaires
- ✅ **Livraison rapide**

---

## ⚡ Fonctionnalités

### 🔐 Authentification
- Connexion par email/mot de passe
- Google OAuth
- GitHub OAuth
- Protection des routes
- Sessions JWT

### 📦 Gestion des produits
- Liste des produits disponibles
- Filtres avancés (catégorie, prix, note)
- Recherche de produits
- Ajout de produits (pour agriculteurs)
- Détail du produit avec traçabilité

### 📍 Traçabilité complète
- Suivi de chaque produit : Plantation → Croissance → Récolte → Transport → Vente
- Localisation GPS
- Dates et horaires
- Photos des étapes
- Score de qualité

### 🛒 Marketplace
- Place de marché pour les agriculteurs
- Produits tendance
- Derniers produits ajoutés
- Connexion directe producteurs-consommateurs

### 📷 Scanner de produits
- Scan du code-barres
- Identification du produit
- Affichage de la traçabilité
- Score de qualité (style Yuka)

### 🛍️ Panier et commandes
- Ajout au panier
- Gestion des quantités
- Calcul du total
- Historique des commandes
- Suivi de commande en direct

### 📊 Dashboard
- Statistiques (produits, ventes, revenus)
- Données météo (température, humidité, pluie)
- Actions rapides
- Activité récente

### 👤 Profil utilisateur
- Informations personnelles
- Statistiques personnelles
- Mes produits (pour agriculteurs)
- Mes avis
- Historique des commandes

### 💬 Messages
- Communication directe entre utilisateurs
- Notifications en temps réel
- Historique des conversations

### 🎨 Design
- Mode sombre/clair
- Design responsive
- Animations fluides
- Accessibilité (ARIA labels)

---

## 🛠️ Stack technique

| Catégorie | Technologie | Version |
|-----------|-------------|---------|
| **Framework** | Next.js | 14.0.4 |
| **Langage** | TypeScript | 5.2.2 |
| **Styling** | TailwindCSS | 3.3.5 |
| **Base de données** | PostgreSQL | 15+ |
| **ORM** | Prisma | 5.6.0 |
| **Authentification** | NextAuth.js | 4.24.5 |
| **Tests** | Jest | 29.7.0 |
| **CI/CD** | GitHub Actions | - |
| **Hébergement** | Vercel | - |
| **Base de données cloud** | Neon | - |

---

## 🚀 Installation

### Prérequis
- Node.js 18+
- PostgreSQL 15+
- npm ou yarn

### Étapes d'installation

#### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/agritrack.git
cd agritrack

2. Installer les dépendances
bash

npm install

3. Configurer les variables d'environnement
bash

cp .env.example .env.local

4. Configurer la base de données
bash

# Créer la base de données PostgreSQL
sudo -u postgres psql -c "CREATE DATABASE agritrack;"

# Générer le client Prisma
npx prisma generate

# Pousser le schéma
npx prisma db push

# (Optionnel) Remplir avec des données de test
npx prisma db seed

5. Lancer en développement
bash

npm run dev

6. Accéder à l'application
text

http://localhost:3000

Comptes de test
Rôle	Email	Mot de passe
Admin	admin@agritrack.com	admin123
Agriculteur	farmer@agritrack.com	farmer123
Consommateur	consumer@agritrack.com	consumer123
🔧 Variables d'environnement
env

# Base de données
DATABASE_URL="postgresql://user:password@localhost:5432/agritrack"

# Next Auth
NEXTAUTH_SECRET="votre-secret-ici"
NEXTAUTH_URL="http://localhost:3000"

# OAuth (optionnel)
GOOGLE_CLIENT_ID="votre-google-client-id"
GOOGLE_CLIENT_SECRET="votre-google-client-secret"
GITHUB_ID="votre-github-id"
GITHUB_SECRET="votre-github-secret"

Générer un secret NextAuth
bash

openssl rand -base64 32

🌐 Déploiement
Déploiement sur Vercel
1. Créer un compte Vercel

    Aller sur vercel.com

    S'inscrire avec GitHub

2. Connecter le dépôt

    Cliquer sur "Add New" → "Project"

    Sélectionner le dépôt agritrack

    Cliquer sur "Deploy"

3. Ajouter les variables d'environnement

Dans les paramètres du projet sur Vercel :
text

DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
GITHUB_ID
GITHUB_SECRET

4. Base de données (Neon)
bash

# Créer un compte sur Neon
# https://neon.tech

# Copier la DATABASE_URL et l'ajouter sur Vercel

Déploiement manuel
bash

# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod

📁 Structure du projet
text

agritrack/
├── app/
│   ├── (auth)/              # Pages d'authentification
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── api/                 # API Routes
│   │   ├── auth/
│   │   │   ├── [...nextauth]/
│   │   │   │   └── route.ts
│   │   │   └── register/
│   │   │       └── route.ts
│   │   ├── products/
│   │   │   └── route.ts
│   │   └── dashboard/
│   │       └── stats/
│   │           └── route.ts
│   ├── products/            # Pages produits
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   ├── add/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── profile/
│   │   └── page.tsx
│   ├── cart/
│   │   └── page.tsx
│   ├── scan/
│   │   └── page.tsx
│   ├── marketplace/
│   │   └── page.tsx
│   ├── orders/
│   │   └── page.tsx
│   ├── messages/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── terms/
│   │   └── page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/              # Composants réutilisables
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   ├── layout/
│   │   └── PremiumLayout.tsx
│   └── forms/
├── lib/                     # Configuration
│   ├── auth.ts
│   ├── db.ts
│   └── utils.ts
├── prisma/                  # Base de données
│   ├── schema.prisma
│   └── seed.ts
├── tests/                   # Tests
│   ├── unit/
│   │   └── auth.test.ts
│   └── integration/
├── .github/                 # CI/CD
│   └── workflows/
│       └── ci.yml
├── public/                  # Fichiers statiques
├── middleware.ts
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md

📡 API Endpoints
Méthode	Endpoint	Description	Auth
POST	/api/auth/register	Inscription	❌
POST	/api/auth/[...nextauth]	Connexion	❌
GET	/api/products	Liste des produits	❌
POST	/api/products	Ajouter un produit	✅
GET	/api/products/[id]	Détail d'un produit	❌
PUT	/api/products/[id]	Modifier un produit	✅
DELETE	/api/products/[id]	Supprimer un produit	✅
GET	/api/dashboard/stats	Statistiques dashboard	✅
POST	/api/orders	Créer une commande	✅
GET	/api/orders	Liste des commandes	✅
GET	/api/messages	Messages	✅
POST	/api/messages	Envoyer un message	✅
🧪 Tests
Exécuter les tests
bash

# Lancer tous les tests
npm run test

# Lancer les tests en mode watch
npm run test:watch

# Lancer les tests avec couverture
npm run test -- --coverage

Tests disponibles
typescript

// tests/unit/auth.test.ts
- ✅ Test d'inscription
- ✅ Test de connexion
- ✅ Test de protection des routes
- ✅ Test de validation des données
- ✅ Test de déconnexion

// tests/integration/api.test.ts
- ✅ Test GET /api/products
- ✅ Test POST /api/auth/register
- ✅ Test GET /api/dashboard/stats

🤝 Contribution
Comment contribuer ?

    Fork le projet

    Créer une branche (git checkout -b feature/AmazingFeature)

    Committer (git commit -m 'Add some AmazingFeature')

    Pusher (git push origin feature/AmazingFeature)

    Ouvrir une Pull Request

Standards de code

    ✅ TypeScript

    ✅ ESLint

    ✅ Prettier

    ✅ Tests unitaires

📝 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.
📞 Contact
Équipe AgriTrack
Rôle	Nom	Contact
Lead Developer	Votre Nom	votre@email.com
UI/UX Designer	Votre Nom	votre@email.com
Expert Agricole	Votre Nom	votre@email.com
Réseaux sociaux

    Site web : https://agritrack.com

    Email : contact@agritrack.com

    WhatsApp : +237 6XX XXX XXX

    Twitter : @agritrack_cm

    Instagram : @agritrack_cm

🙏 Remerciements

    Merci aux agriculteurs camerounais pour leur travail

    Merci à la communauté open source

    Merci à tous les contributeurs

📊 Statistiques
Métrique	Valeur
Lignes de code	5000+
Pages	15+
Composants	20+
Tests	10+
API Routes	10+
Modèles Prisma	8+
🔗 Liens utiles

    Documentation Next.js

    Documentation Prisma

    Documentation NextAuth

    Documentation Tailwind

AgriTrack - Traçabilité Agricole Camerounaise 🌽

test.txt
