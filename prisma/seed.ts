import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Début du seeding...')

  // Créer un admin
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@agritrack.com' },
    update: {},
    create: {
      email: 'admin@agritrack.com',
      name: 'Admin AgriTrack',
      password: adminPassword,
      role: Role.ADMIN,
      location: 'Yaoundé, Cameroun',
    },
  })
  console.log(`✅ Admin créé: ${admin.email}`)

  // Créer un agriculteur
  const farmerPassword = await bcrypt.hash('farmer123', 10)
  const farmerUser = await prisma.user.upsert({
    where: { email: 'farmer@agritrack.com' },
    update: {},
    create: {
      email: 'farmer@agritrack.com',
      name: 'Jean Agriculteur',
      password: farmerPassword,
      role: Role.FARMER,
      phone: '+237 6XX XXX XXX',
      location: 'Bafoussam, Cameroun',
    },
  })

  const farmer = await prisma.farmer.upsert({
    where: { userId: farmerUser.id },
    update: {},
    create: {
      userId: farmerUser.id,
      farmName: 'Ferme de Jean',
      farmLocation: 'Bafoussam, Cameroun',
      farmSize: 5.5,
      crops: ['Maïs', 'Haricot', 'Patate'],
      description: 'Agriculteur expérimenté avec 10 ans d\'expérience',
      isVerified: true,
    },
  })
  console.log(`✅ Agriculteur créé: ${farmerUser.email}`)

  // Créer un consommateur
  const consumerPassword = await bcrypt.hash('consumer123', 10)
  const consumer = await prisma.user.upsert({
    where: { email: 'consumer@agritrack.com' },
    update: {},
    create: {
      email: 'consumer@agritrack.com',
      name: 'Marie Consommateur',
      password: consumerPassword,
      role: Role.CONSUMER,
      location: 'Douala, Cameroun',
    },
  })
  console.log(`✅ Consommateur créé: ${consumer.email}`)

  // Créer des produits
  const products = [
    {
      name: 'Maïs frais',
      description: 'Maïs frais récolté ce matin dans la région de Bafoussam',
      category: 'Céréales',
      price: 500,
      unit: 'kg',
      quantity: 100,
      origin: 'Bafoussam',
      harvestDate: new Date(),
    },
    {
      name: 'Haricot vert',
      description: 'Haricot vert biologique sans pesticides',
      category: 'Légumes',
      price: 800,
      unit: 'kg',
      quantity: 50,
      origin: 'Bafoussam',
      harvestDate: new Date(),
    },
    {
      name: 'Patate douce',
      description: 'Patate douce locale, riche en vitamines',
      category: 'Tubercules',
      price: 400,
      unit: 'kg',
      quantity: 200,
      origin: 'Bafoussam',
      harvestDate: new Date(),
    },
  ]

  for (const productData of products) {
    const product = await prisma.product.create({
      data: {
        ...productData,
        farmerId: farmer.id,
        userId: farmerUser.id,
        images: ['/images/product-placeholder.jpg'],
        traceability: {
          create: {
            step: 'PLANTATION',
            description: `Plantation de ${productData.name}`,
            location: 'Bafoussam, Cameroun',
            date: new Date(),
          },
        },
      },
    })
    console.log(`✅ Produit créé: ${product.name}`)
  }

  console.log('🎉 Seeding terminé avec succès!')
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
