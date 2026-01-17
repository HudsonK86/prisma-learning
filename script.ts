import { PrismaClient } from "@prisma/client"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"

// Create a pool of connections to the database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,   
})

// Create an adapter for the Prisma client
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const user = await prisma.user.findMany()
  console.log(user)
}

main().then(() => {
  console.log("User created")
}).catch((error) => {
  console.error(error)
}).finally(() => {
  prisma.$disconnect()
})