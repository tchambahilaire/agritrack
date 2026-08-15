// Système de recommandation simple basé sur l'historique

export function getRecommendations(products: any[], userHistory: any[]) {
  // 1. Catégories préférées
  const categoryCount = {}
  userHistory.forEach(item => {
    categoryCount[item.category] = (categoryCount[item.category] || 0) + 1
  })

  const topCategories = Object.keys(categoryCount)
    .sort((a, b) => categoryCount[b] - categoryCount[a])
    .slice(0, 3)

  // 2. Recommander des produits similaires
  const recommendations = products
    .filter(p => topCategories.includes(p.category))
    .sort(() => Math.random() - 0.5)
    .slice(0, 10)

  return recommendations
}

// Prédiction de prix (simulée)
export function predictPrice(product: any) {
  // Basé sur l'historique des prix, la saison, etc.
  const basePrice = product.price
  const seasonMultiplier = 1.0 // Janvier = 1.0, Juin = 1.2, etc.
  const demandMultiplier = 1.1 // Plus de demande = prix plus élevé

  return Math.round(basePrice * seasonMultiplier * demandMultiplier)
}
