import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Traductions françaises
const frTranslations = {
  common: {
    welcome: "Bienvenue",
    login: "Connexion",
    register: "Inscription",
    logout: "Déconnexion",
    products: "Produits",
    farmers: "Agriculteurs",
    dashboard: "Tableau de bord",
    profile: "Profil",
    cart: "Panier",
    orders: "Commandes",
    messages: "Messages",
    settings: "Paramètres",
    search: "Rechercher...",
    add_to_cart: "Ajouter au panier",
    buy_now: "Acheter maintenant",
    checkout: "Paiement",
    delivery: "Livraison",
    notifications: "Notifications",
    dark_mode: "Mode sombre",
    language: "Langue",
    chat: "Chat",
    ai_assistant: "Assistant IA",
    delivery_tracking: "Suivi livraison"
  }
}

// Traductions anglaises
const enTranslations = {
  common: {
    welcome: "Welcome",
    login: "Login",
    register: "Register",
    logout: "Logout",
    products: "Products",
    farmers: "Farmers",
    dashboard: "Dashboard",
    profile: "Profile",
    cart: "Cart",
    orders: "Orders",
    messages: "Messages",
    settings: "Settings",
    search: "Search...",
    add_to_cart: "Add to cart",
    buy_now: "Buy now",
    checkout: "Checkout",
    delivery: "Delivery",
    notifications: "Notifications",
    dark_mode: "Dark mode",
    language: "Language",
    chat: "Chat",
    ai_assistant: "AI Assistant",
    delivery_tracking: "Delivery tracking"
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        translation: frTranslations
      },
      en: {
        translation: enTranslations
      }
    },
    lng: 'fr',
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  })

export default i18n
