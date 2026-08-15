import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const { message } = await req.json()

  // Réponses prédéfinies
  const responses = [
    {
      keywords: ["prix", "maïs", "combien", "mais"],
      response: "🌽 Le prix du maïs au Cameroun varie entre 450 et 550 FCFA/kg sur les marchés de Douala et Yaoundé. En saison de récolte (juillet-septembre), les prix sont plus bas."
    },
    {
      keywords: ["cultiver", "tomate", "planter", "tomates"],
      response: "🍅 Pour cultiver des tomates :\n1. Choisissez un sol bien drainé\n2. Semez en pépinière pendant 6 semaines\n3. Repiquez les plants espacés de 50 cm\n4. Arrosez régulièrement (2 fois/jour en saison sèche)\n5. Protégez contre les ravageurs avec du neem"
    },
    {
      keywords: ["cacao", "variété", "meilleur", "chocolat"],
      response: "🍫 Les meilleures variétés de cacao au Cameroun :\n- Forastero (rendement élevé, résistant)\n- Trinitario (qualité supérieure)\n- Criollo (très prisé, goût exceptionnel)\nLa variété SNK-10 est recommandée pour ses performances."
    },
    {
      keywords: ["haricot", "vert", "planter", "quand"],
      response: "🌱 Le haricot vert se plante :\n- En saison sèche (novembre-février)\n- Ou en début de saison des pluies (mars-avril)\nChoisissez un sol riche en humus, espacez les plants de 40 cm."
    },
    {
      keywords: ["ravageur", "chenille", "lutter", "insecte"],
      response: "🛡️ Pour lutter contre les ravageurs :\n1. Utilisez du neem (insecticide naturel)\n2. Faites des rotations de cultures\n3. Introduisez des prédateurs naturels\n4. Utilisez des pièges à phéromones\n5. Plantez des répulsifs (basilic, souci)"
    },
    {
      keywords: ["calendrier", "saison", "agricole", "planter"],
      response: "📅 Calendrier agricole Cameroun :\n- Janvier-Mars : préparation des terres\n- Avril-Juin : semis (maïs, haricot)\n- Juillet-Septembre : entretien, récolte précoce\n- Octobre-Décembre : récolte principale"
    },
    {
      keywords: ["engrais", "fertiliser", "fumier", "compost"],
      response: "🌿 Pour fertiliser naturellement :\n1. Compost (déchets organiques)\n2. Fumier (bovin, volaille)\n3. Cendre de bois (riche en potassium)\n4. Paillage (protège le sol)\n5. Rotation des cultures (restaure les nutriments)"
    },
    {
      keywords: ["irrigation", "arroser", "eau", "sèche"],
      response: "💧 Techniques d'irrigation économes :\n1. Goutte-à-goutte (économise 50% d'eau)\n2. Paillage (maintient l'humidité)\n3. Arrosage tôt le matin ou tard le soir\n4. Récupération d'eau de pluie\n5. Bassins de rétention"
    },
    {
      keywords: ["récolte", "quand", "cueillir", "maturité"],
      response: "🌾 Quand récolter :\n- Maïs : 3-4 mois après semis\n- Tomates : 2-3 mois après repiquage\n- Haricot : 2-3 mois après semis\n- Cacao : 5-6 mois après floraison\n- Patate : 3-4 mois après plantation"
    }
  ]

  // Rechercher une réponse
  let reply = "🤔 Je suis AgriBot, votre assistant agricole. Je peux vous renseigner sur :\n• Prix des cultures\n• Techniques agricoles\n• Calendrier des semis\n• Lutte contre les ravageurs\n• Engrais et fertilisation\n• Irrigation\n• Récolte\n\nPosez-moi une question précise !"

  for (const item of responses) {
    if (item.keywords.some(keyword => message.toLowerCase().includes(keyword))) {
      reply = item.response
      break
    }
  }

  await new Promise(resolve => setTimeout(resolve, 500))

  return NextResponse.json({ reply })
}
