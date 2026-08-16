const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  // Mettre à jour le mot de passe pour hilaire@gmail.com
  const password1 = 'hilaire123'
  const hashedPassword1 = await bcrypt.hash(password1, 10)
  
  const user1 = await prisma.user.update({
    where: { email: 'hilaire@gmail.com' },
    data: { password: hashedPassword1 },
  })
  console.log('✅ Mot de passe mis à jour pour:', user1.email)
  console.log('🔑 Mot de passe:', password1)

  // Mettre à jour le mot de passe pour tete@gmail.com
  const password2 = 'tete123'
  const hashedPassword2 = await bcrypt.hash(password2, 10)
  
  const user2 = await prisma.user.update({
    where: { email: 'tete@gmail.com' },
    data: { password: hashedPassword2 },
  })
  console.log('✅ Mot de passe mis à jour pour:', user2.email)
  console.log('🔑 Mot de passe:', password2)

  // Mettre à jour le mot de passe pour admin@agritrack.com
  const password3 = 'admin123'
  const hashedPassword3 = await bcrypt.hash(password3, 10)
  
  const user3 = await prisma.user.update({
    where: { email: 'admin@agritrack.com' },
    data: { password: hashedPassword3 },
  })
  console.log('✅ Mot de passe mis à jour pour:', user3.email)
  console.log('🔑 Mot de passe:', password3)

  console.log('\n📋 RÉSUMÉ DES COMPTES:')
  console.log('┌─────────────────┬─────────────────────┬──────────────┐')
  console.log('│ Email           │ Mot de passe        │ Rôle         │')
  console.log('├─────────────────┼─────────────────────┼──────────────┤')
  console.log(`│ hilaire@gmail.com │ hilaire123          │ CONSUMER     │`)
  console.log(`│ tete@gmail.com    │ tete123             │ FARMER       │`)
  console.log(`│ admin@agritrack.com│ admin123            │ ADMIN        │`)
  console.log('└─────────────────┴─────────────────────┴──────────────┘')
}

main()
  .catch(e => console.error('❌ Erreur:', e))
  .finally(() => prisma.$disconnect())
