import { PrismaClient } from "@prisma/client";

import { PrismaNeon } from "@prisma/adapter-neon";
const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL as string })
const prisma = new PrismaClient({ adapter });
async function main() {
  // Clean existing data
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();
  // Create users with nested posts
  const alice = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice",
      role: "ADMIN",
      posts: {
        create: [
          { title: "Hello World", published: true },
          { title: "Draft Post", published: false },
        ],
      },
    },
    include: { posts: true },
  });
  const bob = await prisma.user.create({
    data: { email: "bob@example.com", name: "Bob" },
  });
  console.log("Seeded:", { alice, bob });
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
