import { PrismaClient } from "@prisma/client"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "test@test.com",
      password: "123456",
    },
  })
}

main().then(() => {
  console.log("User created")
}).catch((error) => {
  console.error(error)
}).finally(() => {
  prisma.$disconnect()
})