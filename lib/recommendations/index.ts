export function getRecommendations(products: any[], userHistory: any[]) {
  // 1. Catégories préférées
  const categoryCount: Record<string, number> = {}
  userHistory.forEach(item => {
    const category = item.category || 'Autres'
    categoryCount[category] = (categoryCount[category] || 0) + 1
  })

  const topCategories = Object.keys(categoryCount)
    .sort((a, b) => categoryCount[b] - categoryCount[a])
    .slice(0, 3)

  // 2. Recommander des produits similaires
  let recommendations = products
    .filter(p => topCategories.includes(p.category))
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 10)

  // 3. Si pas assez de produits, ajouter des produits populaires
  if (recommendations.length < 5) {
    const popular = products
      .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
      .slice(0, 10 - recommendations.length)
    recommendations = [...recommendations, ...popular]
  }

  return recommendations
}

export function predictPrice(product: any) {
  // Basé sur l'historique des prix, la saison, etc.
  const basePrice = product.price || 500
  const seasonMultiplier = 1.0 // Janvier = 1.0, Juin = 1.2, etc.
  const demandMultiplier = 1.1 // Plus de demande = prix plus élevé

  return Math.round(basePrice * seasonMultiplier * demandMultiplier)
}
