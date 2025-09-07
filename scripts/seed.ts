import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../src/lib/crypto'
import { config } from 'dotenv'
import { resolve } from 'path'

// Load environment variables from .env.local or .env.prod
const envFile = process.env.NODE_ENV === 'production' ? '.env.prod' : '.env.local'
config({ path: resolve(process.cwd(), envFile) })

const prisma = new PrismaClient()

async function main() {
  // Create admin user with environment variables
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2024!Secure'
  const adminName = process.env.ADMIN_NAME || 'Admin User'
  
  console.log('Environment loaded from:', envFile)
  console.log('Admin Email:', adminEmail)
  console.log('Admin Name:', adminName)
  
  if (!adminPassword) {
    throw new Error('ADMIN_PASSWORD is not defined in environment variables')
  }
  
  const hashedPassword = hashPassword(adminPassword)
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  // Create some sample tasks for admin
  await prisma.task.createMany({
    data: [
      {
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the To-Do-Next application',
        completed: false,
        userId: admin.id,
      },
      {
        title: 'Review code quality',
        description: 'Perform code review and fix any issues',
        completed: true,
        userId: admin.id,
      },
      {
        title: 'Implement user authentication',
        description: 'Set up NextAuth.js with proper security measures',
        completed: true,
        userId: admin.id,
      },
      {
        title: 'Add role-based access control',
        description: 'Implement admin and member role permissions',
        completed: true,
        userId: admin.id,
      },
      {
        title: 'Create responsive UI components',
        description: 'Build mobile-friendly interface with Tailwind CSS',
        completed: false,
        userId: admin.id,
      },
    ],
  })

  console.log('Database seeded successfully!')
  console.log(`Admin user: ${adminEmail} / ${adminPassword}`)
  console.log('Member users can be created through the signup page')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
