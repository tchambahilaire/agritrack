import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"
import { z } from "zod"

const registerSchema = z.object({
  name: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Mot de passe trop court"),
  phone: z.string().optional(),
  role: z.enum(["ADMIN", "FARMER", "BUYER", "CONSUMER"]).default("CONSUMER"),
  location: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validatedData = registerSchema.parse(body)
    const { name, email, password, phone, role, location } = validatedData

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "Cet email est déjà utilisé" },
        { status: 400 }
      )
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10)

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        role,
        location,
      },
    })

    // Si l'utilisateur est un agriculteur, créer un profil farmer
    if (role === "FARMER") {
      await prisma.farmer.create({
        data: {
          userId: user.id,
          farmName: `Ferme de ${name}`,
          farmLocation: location || "Cameroun",
          description: "Agriculteur camerounais",
        },
      })
    }

    // Supprimer le mot de passe de la réponse
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(
      { 
        message: "Compte créé avec succès", 
        user: userWithoutPassword 
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    console.error("Erreur lors de l'inscription:", error)
    return NextResponse.json(
      { error: "Erreur lors de la création du compte" },
      { status: 500 }
    )
  }
}
