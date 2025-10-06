import { PrismaClient, Prisma } from '@prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'

const prisma = new PrismaClient().$extends(withAccelerate())

const productData: Prisma.ProductCreateInput[] = [
  {
    title: "Cosmic Driftwood Lamp",
    image: 'https://picsum.photos/201',
    price: 75.50,
    description: "A unique lamp crafted from salvaged driftwood and embedded with bioluminescent crystals. Its soft glow creates a serene, otherworldly atmosphere in any room."
  },
  {
    title: "Quantum Coffee Mug",
    image: 'https://picsum.photos/202',
    price: 18.99,
    description: "This mug changes its internal temperature based on the ambient noise in the room, keeping your beverage perfectly hot or cold. A small LCD screen displays the current state of its quantum entanglement field."
  },
  {
    title: "Echoing Hourglass",
    image: 'https://picsum.photos/203',
    price: 42.00,
    description: "Filled with fine, shimmering sand that, when turned, whispers memories of the past. The echoes are faint and fleeting, but some users report hearing snippets of forgotten conversations."
  },
]

async function main() {
  console.log(`Start seeding ...`)
  for (const u of productData) {
    const user = await prisma.product.create({
      data: u,
    })
    console.log(`Created user with id: ${user.id}`)
  }
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
