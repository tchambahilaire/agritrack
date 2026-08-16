const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const user = await prisma.user.upsert({
    where: { email: 'admin@agritrack.com' },
    update: {},
    create: {
      email: 'admin@agritrack.com',
      name: 'Admin AgriTrack',
      password: hashedPassword,
      role: 'ADMIN',
      location: 'Yaoundé, Cameroun',
    },
  })
  
  console.log('✅ Utilisateur créé:', user.email)
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect())
