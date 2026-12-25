import { config } from "dotenv";

type LandingCollection = {
  title: string;
  slug: string;
  description: string;
  image: string;
  productSlugs: string[];
};

const landingCollections: LandingCollection[] = [
  {
    title: "Soft Structure",
    slug: "soft-structure",
    description: "Tailored layers and clean silhouettes for a polished everyday wardrobe.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["tailored-urban-shirt", "layered-utility-jacket", "moonlight-knit-polo"],
  },
  {
    title: "After Dark",
    slug: "after-dark",
    description: "Statement pieces for evenings, celebrations, and standout plans.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["flare-colour-pop-dress", "soft-pleat-dress", "refined-ribbed-dress"],
  },
  {
    title: "Everyday Denim",
    slug: "everyday-denim",
    description: "Easy denim staples made for repeat wear and relaxed days.",
    image: "https://images.unsplash.com/photo-1543076659-5739a01b7c35?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["everyday-denim-short", "relaxed-utility-shorts"],
  },
  {
    title: "The Set Edit",
    slug: "the-set-edit",
    description: "Coordinated looks that make getting dressed effortless.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["soft-knit-set", "charm-jewellery-set"],
  },
  {
    title: "The Everyday Edit",
    slug: "the-everyday-edit",
    description: "Comfort-first staples that move easily through every part of your day.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["satin-everyday-tank", "relaxed-utility-shorts", "soft-knit-set", "refined-ribbed-dress"],
  },
  {
    title: "The Curve Edit",
    slug: "the-curve-edit",
    description: "Confident silhouettes designed to celebrate shape and movement.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["refined-ribbed-dress", "flare-colour-pop-dress", "petal-kiko-dress"],
  },
  {
    title: "The Active Edit",
    slug: "the-active-edit",
    description: "Flexible pieces for active plans, travel, and on-the-go comfort.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["active-sport-tee", "trail-utility-shorts", "city-zip-hoodie"],
  },
  {
    title: "The Occasion Edit",
    slug: "the-occasion-edit",
    description: "Elevated dresses and finishing touches for your biggest plans.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["flare-colour-pop-dress", "soft-pleat-dress", "refined-ribbed-dress"],
  },
  {
    title: "New In",
    slug: "new-in",
    description: "The newest pieces to arrive in the store.",
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["moonlight-knit-polo", "soft-pleat-dress", "minimal-chain-jewellery", "kids-story-tee"],
  },
  {
    title: "Dresses",
    slug: "dresses",
    description: "Easy dresses for everyday plans, celebrations, and everything between.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["flare-colour-pop-dress", "soft-pleat-dress", "refined-ribbed-dress", "petal-kiko-dress"],
  },
  {
    title: "Denim",
    slug: "denim",
    description: "Modern denim staples with an easy, lived-in feel.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["everyday-denim-short"],
  },
  {
    title: "Occasion",
    slug: "occasion",
    description: "Polished occasionwear selected for memorable moments.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["flare-colour-pop-dress", "soft-pleat-dress"],
  },
  {
    title: "Sets",
    slug: "sets",
    description: "Ready-to-wear pairings for a complete, effortless look.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["soft-knit-set", "charm-jewellery-set"],
  },
  {
    title: "Accessories",
    slug: "accessories",
    description: "Bags and jewellery that finish every look.",
    image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1200&q=85",
    productSlugs: ["joy-drop-crossbody", "minimal-chain-jewellery", "charm-jewellery-set", "weekend-leather-bag", "canvas-utility-tote"],
  },
  {
    title: "The New Season",
    slug: "the-new-season",
    description: "Fresh colors, modern silhouettes, and new-season favorites.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90",
    productSlugs: ["satin-everyday-tank", "moonlight-knit-polo", "soft-pleat-dress", "layered-utility-jacket"],
  },
  {
    title: "Weekend Ready",
    slug: "weekend-ready",
    description: "Relaxed layers and easy pieces for slower plans and spontaneous days.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
    productSlugs: ["relaxed-utility-shorts", "canvas-utility-tote", "city-zip-hoodie", "everyday-denim-short"],
  },
];

async function main() {
  config({ path: ".env.local" });
  config({ path: ".env" });

  if (!process.env.DIRECT_URL) {
    throw new Error("Set DIRECT_URL before seeding landing-page collections.");
  }

  process.env.DATABASE_URL = process.env.DIRECT_URL;
  const { prisma } = await import("../lib/db");

  try {
    for (const collection of landingCollections) {
      const products = await prisma.product.findMany({
        where: { slug: { in: collection.productSlugs } },
        select: { id: true, slug: true },
      });
      const foundSlugs = new Set(products.map((product) => product.slug));
      const missing = collection.productSlugs.filter((slug) => !foundSlugs.has(slug));
      if (missing.length > 0) {
        throw new Error(`Missing products for ${collection.title}: ${missing.join(", ")}`);
      }

      const saved = await prisma.collection.upsert({
        where: { slug: collection.slug },
        create: {
          title: collection.title,
          slug: collection.slug,
          description: collection.description,
          image: collection.image,
          showOnHome: false,
          homeOrder: 100,
        },
        update: {
          title: collection.title,
          description: collection.description,
          image: collection.image,
          showOnHome: false,
          homeOrder: 100,
        },
      });

      await prisma.productCollection.deleteMany({ where: { collectionId: saved.id } });
      await prisma.productCollection.createMany({
        data: products.map((product) => ({
          productId: product.id,
          collectionId: saved.id,
        })),
      });
    }

    console.log(`Seeded ${landingCollections.length} landing-page collections.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
