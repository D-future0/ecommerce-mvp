import { execSync } from "node:child_process";
import { config } from "dotenv";

async function main() {
  config({ path: ".env.local" });
  config({ path: ".env" });

  if (!process.env.DATABASE_URL || !process.env.DIRECT_URL) {
    throw new Error("Set DATABASE_URL and DIRECT_URL before resetting the Neon database.");
  }

  const directUrl = process.env.DIRECT_URL;
  process.env.DATABASE_URL = directUrl;
  const { prisma } = await import("../lib/db");

  try {
    await prisma.review.deleteMany();
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.order.deleteMany();
    await prisma.productCollection.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.collection.deleteMany();
    await prisma.banner.deleteMany();
    await prisma.user.deleteMany();
    console.log("Neon database data cleared.");
  } finally {
    await prisma.$disconnect();
  }

  execSync("pnpm run seed", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: directUrl },
  });
  execSync("pnpm run db:seed-landing", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: directUrl },
  });
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
