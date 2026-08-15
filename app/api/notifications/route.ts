import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"

// GET - Récupérer les notifications
export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  return NextResponse.json(notifications)
}

// POST - Créer une notification
export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const { title, message, type, link } = await req.json()

  const notification = await prisma.notification.create({
    data: {
      userId: session.user.id,
      title,
      message,
      type,
      link,
    },
  })

  return NextResponse.json(notification)
}

// PUT - Marquer comme lu
export async function PUT(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const { id } = await req.json()

  await prisma.notification.update({
    where: { id },
    data: { read: true },
  })

  return NextResponse.json({ success: true })
}
