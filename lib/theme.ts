// Définition des thèmes par page
export const pageThemes = {
  // Page d'accueil - Vert Nature
  home: {
    primary: 'nature',
    gradient: 'from-nature-600 via-nature-700 to-emerald-800',
    buttonPrimary: 'bg-nature-600 hover:bg-nature-700',
    buttonSecondary: 'border-nature-600 text-nature-600 hover:bg-nature-50',
    buttonOutline: 'border-white text-white hover:bg-white/20',
    title: 'text-nature-700',
    cardBorder: 'border-nature-200',
    iconBg: 'bg-nature-100',
    iconColor: 'text-nature-600',
    footerAccent: 'text-nature-400',
  },
  
  // Connexion - Vert Nature
  login: {
    primary: 'nature',
    gradient: 'from-nature-600 via-nature-700 to-emerald-800',
    buttonPrimary: 'bg-nature-600 hover:bg-nature-700',
    title: 'text-nature-700',
    inputBorder: 'border-nature-300 focus:border-nature-500 focus:ring-nature-500',
  },
  
  // Inscription - Vert Forêt
  register: {
    primary: 'foret',
    gradient: 'from-emerald-600 via-foret-700 to-foret-800',
    buttonPrimary: 'bg-foret-600 hover:bg-foret-700',
    title: 'text-foret-700',
    inputBorder: 'border-foret-300 focus:border-foret-500 focus:ring-foret-500',
  },
  
  // À propos - Vert Forêt
  about: {
    primary: 'foret',
    gradient: 'from-foret-50 via-foret-100 to-foret-200',
    buttonPrimary: 'bg-foret-600 hover:bg-foret-700',
    title: 'text-foret-800',
    cardBorder: 'border-foret-300',
    sectionBg: 'bg-foret-50',
    sectionBorder: 'border-foret-600',
  },
  
  // FAQ - Violet Crépuscule
  faq: {
    primary: 'crepuscule',
    gradient: 'from-crepuscule-50 via-crepuscule-100 to-crepuscule-200',
    buttonPrimary: 'bg-crepuscule-600 hover:bg-crepuscule-700',
    title: 'text-crepuscule-800',
    cardBorder: 'border-crepuscule-300',
    buttonText: 'text-crepuscule-600',
    iconColor: 'text-crepuscule-600',
    borderColor: 'border-crepuscule-100',
  },
  
  // Contact - Orange Sunset
  contact: {
    primary: 'sunset',
    gradient: 'from-sunset-50 via-sunset-100 to-sunset-200',
    buttonPrimary: 'bg-sunset-600 hover:bg-sunset-700',
    title: 'text-sunset-800',
    cardBorder: 'border-sunset-300',
    inputFocus: 'focus:ring-sunset-500',
    bgLight: 'bg-sunset-50',
  },
  
  // Conditions - Rouge Brique
  terms: {
    primary: 'brique',
    gradient: 'from-brique-50 via-brique-100 to-brique-200',
    buttonPrimary: 'bg-brique-600 hover:bg-brique-700',
    title: 'text-brique-800',
    cardBorder: 'border-brique-300',
    sectionBg: 'bg-brique-50',
    sectionBorder: 'border-brique-600',
  },
  
  // Dashboard - Vert Nature
  dashboard: {
    primary: 'nature',
    buttonPrimary: 'bg-nature-600 hover:bg-nature-700',
    title: 'text-nature-700',
    cardBorder: 'border-nature-200',
  },
  
  // Produits - Terre/Ocre
  products: {
    primary: 'terre',
    buttonPrimary: 'bg-terre-600 hover:bg-terre-700',
    title: 'text-terre-700',
    cardBorder: 'border-terre-200',
    iconBg: 'bg-terre-100',
    iconColor: 'text-terre-600',
  },
  
  // Commandes - Bleu Savane
  orders: {
    primary: 'savane',
    buttonPrimary: 'bg-savane-600 hover:bg-savane-700',
    title: 'text-savane-700',
    cardBorder: 'border-savane-200',
    iconBg: 'bg-savane-100',
    iconColor: 'text-savane-600',
  },
  
  // Agriculteurs - Violet Crépuscule
  farmers: {
    primary: 'crepuscule',
    buttonPrimary: 'bg-crepuscule-600 hover:bg-crepuscule-700',
    title: 'text-crepuscule-700',
    cardBorder: 'border-crepuscule-200',
    iconBg: 'bg-crepuscule-100',
    iconColor: 'text-crepuscule-600',
  },
}

// Composant Button avec thème
export const getButtonClasses = (theme: string, variant: 'primary' | 'secondary' | 'outline' = 'primary') => {
  const themes = {
    nature: {
      primary: 'bg-nature-600 hover:bg-nature-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-nature-100 text-nature-700 hover:bg-nature-200',
      outline: 'border-2 border-nature-600 text-nature-600 hover:bg-nature-50',
    },
    foret: {
      primary: 'bg-foret-600 hover:bg-foret-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-foret-100 text-foret-700 hover:bg-foret-200',
      outline: 'border-2 border-foret-600 text-foret-600 hover:bg-foret-50',
    },
    terre: {
      primary: 'bg-terre-600 hover:bg-terre-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-terre-100 text-terre-700 hover:bg-terre-200',
      outline: 'border-2 border-terre-600 text-terre-600 hover:bg-terre-50',
    },
    savane: {
      primary: 'bg-savane-600 hover:bg-savane-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-savane-100 text-savane-700 hover:bg-savane-200',
      outline: 'border-2 border-savane-600 text-savane-600 hover:bg-savane-50',
    },
    crepuscule: {
      primary: 'bg-crepuscule-600 hover:bg-crepuscule-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-crepuscule-100 text-crepuscule-700 hover:bg-crepuscule-200',
      outline: 'border-2 border-crepuscule-600 text-crepuscule-600 hover:bg-crepuscule-50',
    },
    sunset: {
      primary: 'bg-sunset-600 hover:bg-sunset-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-sunset-100 text-sunset-700 hover:bg-sunset-200',
      outline: 'border-2 border-sunset-600 text-sunset-600 hover:bg-sunset-50',
    },
    brique: {
      primary: 'bg-brique-600 hover:bg-brique-700 text-white shadow-lg hover:shadow-xl',
      secondary: 'bg-brique-100 text-brique-700 hover:bg-brique-200',
      outline: 'border-2 border-brique-600 text-brique-600 hover:bg-brique-50',
    },
  }
  
  return themes[theme as keyof typeof themes]?.[variant] || themes.nature.primary
}
