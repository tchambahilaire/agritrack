// Traductions simplifiées
export const translations = {
  fr: {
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
  },
  en: {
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

export function getTranslation(lang: string = 'fr') {
  return translations[lang as keyof typeof translations] || translations.fr
}
