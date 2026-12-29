import "dotenv/config"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@/generated/prisma/client"
import { auth } from "@/lib/auth"

const connectionString = `${process.env.DATABASE_URL}`
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })
async function main() {
  console.log("Creating superuser")

  const email = process.env.SUPERUSER_EMAIL || "superuser@example.com"
  const password = process.env.SUPERUSER_PASSWORD || "superuser"
  const existingUser = await prisma.user.findUnique({ where: { email } })

  if (!existingUser) {
    await auth.api.signUpEmail({
      body: { name: "Superuser", email, password },
    })
  }
}
main()
  .then(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    await pool.end()
    process.exit(1)
  })
