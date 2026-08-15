import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Simple rate limiting en mémoire (à remplacer par Redis en production)
const rateLimit = new Map()

export function rateLimiter(request: NextRequest, limit: number = 10, window: number = 60000) {
  const ip = request.ip || 'anonymous'
  const key = `ratelimit:${ip}`

  const now = Date.now()
  const userRequests = rateLimit.get(key) || []

  // Filtrer les requêtes dans la fenêtre de temps
  const recentRequests = userRequests.filter((time: number) => now - time < window)

  if (recentRequests.length >= limit) {
    return new NextResponse(
      JSON.stringify({ error: 'Trop de requêtes, veuillez réessayer plus tard' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    )
  }

  recentRequests.push(now)
  rateLimit.set(key, recentRequests)

  return null
}
