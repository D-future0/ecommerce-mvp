import { getFeaturedProducts } from "@/lib/products";
import { toPlain } from "@/lib/serialize";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import type { ProductListItem } from "@/types/product";

interface FeaturedSectionProps {
  title?: string;
  collectionSlug?: string;
  products?: ProductListItem[];
  theme?: "purple" | "rose" | "slate" | "emerald" | "gold";
  displayMode?: "grid" | "carousel";
  image?: string;
}

const themeClasses = {
  purple: "bg-white",
  rose: "bg-[#f7f2ee]",
  slate: "bg-neutral-100",
  emerald: "bg-[#f3f6f1]",
  gold: "bg-[#f8f2e6]",
};

export async function FeaturedSection({ title = "Featured category", collectionSlug, products, theme = "purple", displayMode = "grid", image }: FeaturedSectionProps = {}) {
  const docs = products ?? (await getFeaturedProducts(4));
  const list = toPlain<ProductListItem[]>(docs);

  if (!list.length) return null;

  return (
    <section className={`px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${themeClasses[theme]}`}>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between border-b border-black pb-5">
          <div className="flex items-center gap-3">
            {image && <img src={image} alt="" className="h-12 w-12 rounded-full object-cover" />}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">Shop the latest</p>
              <h2 className="mt-2 text-3xl font-semibold uppercase tracking-[-0.04em] sm:text-5xl">{title}</h2>
            </div>
          </div>
          {collectionSlug && (
            <Link href={`/collection/${collectionSlug}`} className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] sm:flex">
              View all <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        {displayMode === "carousel" ? (
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
            {list.map((product) => (
              <div key={product.id} className="min-w-[260px] flex-1 max-w-[280px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-4">
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
