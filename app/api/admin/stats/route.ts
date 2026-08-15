import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
  }

  // Simuler des statistiques
  const stats = {
    users: {
      total: 1234,
      newThisMonth: 156,
      growth: 12,
    },
    products: {
      total: 456,
      newThisMonth: 89,
      growth: 8,
    },
    orders: {
      total: 789,
      newThisMonth: 234,
      growth: 15,
    },
    revenue: {
      total: 2500000,
      thisMonth: 450000,
      growth: 20,
    },
    farmers: {
      total: 234,
      verified: 156,
    },
    consumers: {
      total: 1000,
      active: 567,
    },
  }

  return NextResponse.json(stats)
}
