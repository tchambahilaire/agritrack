// Prédiction des prix
export function predictPrice(product: any, historicalData: any[]) {
  // 1. Analyse des tendances
  const avgPrice = historicalData.reduce((acc, d) => acc + d.price, 0) / historicalData.length
  const trend = historicalData.length > 1 ? 
    (historicalData[historicalData.length - 1].price - historicalData[0].price) / historicalData.length : 0

  // 2. Facteurs saisonniers
  const month = new Date().getMonth()
  const seasonalFactor = {
    0: 1.0,  // Janvier
    1: 0.95, // Février
    2: 0.9,  // Mars
    3: 0.85, // Avril
    4: 0.9,  // Mai
    5: 0.95, // Juin
    6: 1.0,  // Juillet
    7: 1.05, // Août
    8: 1.1,  // Septembre
    9: 1.15, // Octobre
    10: 1.1, // Novembre
    11: 1.05 // Décembre
  }

  // 3. Prédiction
  const predictedPrice = (avgPrice + trend * 30) * (seasonalFactor[month as keyof typeof seasonalFactor] || 1.0)
  
  return {
    predictedPrice: Math.round(predictedPrice),
    confidence: Math.min(Math.random() * 20 + 80, 100),
    factors: {
      avgPrice,
      trend,
      seasonalFactor: seasonalFactor[month as keyof typeof seasonalFactor] || 1.0
    }
  }
}

// Recommandations personnalisées
export function getPersonalizedRecommendations(user: any, products: any[], history: any[]) {
  // 1. Analyse des préférences
  const preferences = {
    categories: {} as Record<string, number>,
    priceRange: { min: Infinity, max: 0 },
    origins: {} as Record<string, number>
  }

  history.forEach(item => {
    // Catégories
    preferences.categories[item.category] = (preferences.categories[item.category] || 0) + 1
    // Prix
    if (item.price < preferences.priceRange.min) preferences.priceRange.min = item.price
    if (item.price > preferences.priceRange.max) preferences.priceRange.max = item.price
    // Origines
    preferences.origins[item.origin] = (preferences.origins[item.origin] || 0) + 1
  })

  // 2. Filtrer les produits
  const recommended = products
    .filter(p => {
      const categoryMatch = preferences.categories[p.category] > 0
      const priceMatch = p.price >= preferences.priceRange.min * 0.8 && p.price <= preferences.priceRange.max * 1.2
      const originMatch = preferences.origins[p.origin] > 0
      return categoryMatch || priceMatch || originMatch
    })
    .sort((a, b) => {
      // Score de pertinence
      const scoreA = (preferences.categories[a.category] || 0) * 2 + (preferences.origins[a.origin] || 0)
      const scoreB = (preferences.categories[b.category] || 0) * 2 + (preferences.origins[b.origin] || 0)
      return scoreB - scoreA
    })
    .slice(0, 10)

  return recommended
}
