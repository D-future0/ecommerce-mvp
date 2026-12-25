export const dynamic = "force-dynamic";

import { FeaturedSection } from "@/components/FeaturedSection";
import {
  EditorialCampaign,
  LandingBenefits,
  LandingHero,
  LandingNewsletter,
  LandingPromotions,
  ShopByEdit,
  ShopByCategory,
  TrendReport,
} from "@/components/LandingPage";
import { connectToDatabase } from "@/lib/db";
import { Collection } from "@/models/Collection";
import { Product } from "@/models/Product";
import { toPlain } from "@/lib/serialize";
import type { ProductListItem } from "@/types/product";

type HomeCollection = {
  id: string;
  title: string;
  slug: string;
  homeTheme?: "purple" | "rose" | "slate" | "emerald" | "gold";
  homeDisplayMode?: "grid" | "carousel";
  image?: string;
};

export default async function HomePage() {
  await connectToDatabase();
  const collections = toPlain<HomeCollection[]>(
    await Collection.findMany({
      where: { showOnHome: true },
      orderBy: [{ homeOrder: "asc" }, { title: "asc" }],
    })
  );
  const collectionSections = await Promise.all(
    collections.map(async (collection) => {
      const collectionProducts = await Product.findMany({
        where: {
          collections: { some: { collectionId: collection.id } },
          isActive: true,
        },
        orderBy: { createdAt: "desc" },
        take: 4,
      });

      return (
        <FeaturedSection
          key={collection.id}
          title={collection.title}
          collectionSlug={collection.slug}
          products={toPlain<ProductListItem[]>(collectionProducts)}
          theme={collection.homeTheme ?? "purple"}
          displayMode={collection.homeDisplayMode ?? "grid"}
          image={collection.image}
        />
      );
    })
  );

  return (
    <main>
      <LandingHero />
      <LandingBenefits />
      <LandingPromotions />
      <TrendReport />
      <ShopByEdit />
      <ShopByCategory />

      {collectionSections.length > 0 ? (
        collectionSections
      ) : (
        <FeaturedSection />
      )}
      <EditorialCampaign />
      <LandingNewsletter />
    </main>
  );
}
