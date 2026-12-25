import Link from "next/link";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { Heart, Menu, User, ShoppingBag } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
import { getCartItems } from "@/lib/cart";
import { SearchBar } from "@/components/SearchBar";

export async function SiteHeader() {
  // Swallow DB errors here rather than crashing the whole layout (and static
  // builds like /_not-found, which render without a live DB connection) —
  // the header degrades to no category links instead of a 500.
  const categories = await connectToDatabase()
    .then(async () => {
      const productCategories = await Product.findMany({
        where: { isActive: true },
        select: { category: true },
        distinct: ["category"],
      });
      return Category.findMany({
        where: { id: { in: productCategories.map((product) => product.category) } },
        orderBy: { name: "asc" },
      });
    })
    .catch(() => []);

  const session = await getServerSession(authOptions).catch(() => null);
  const cartItems = session?.user ? await getCartItems(session.user.id).catch(() => []) : [];
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="bg-black px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs">
        Complimentary delivery on orders over ₦100,000
      </div>
      <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="text-2xl font-semibold uppercase tracking-[0.24em] text-black">
            MVP
          </Link>

          <div className="hidden md:block flex-1 max-w-sm">
            <Suspense fallback={null}>
              <SearchBar />
            </Suspense>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link href="/account/wishlist" aria-label="Wishlist" className="text-ink">
              <Heart size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/cart" aria-label="Cart" className="relative text-ink">
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-purple-800 px-1 text-[10px] text-paper">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/account" aria-label="Account" className="text-ink">
              <User size={18} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <nav className="mt-4 hidden flex-wrap gap-x-7 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] md:flex">
          <Link href="/search" className="text-black hover:text-neutral-500">New in</Link>
          <Link href="/search" className="text-black hover:text-neutral-500">Dresses</Link>
          <Link href="/search" className="text-black hover:text-neutral-500">Denim</Link>
          <Link href="/search" className="text-black hover:text-neutral-500">Occasion</Link>
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="text-black hover:text-neutral-500">
              {cat.name}
            </Link>
          ))}
        </nav>

        <details className="mt-4 md:hidden">
          <summary className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <Menu size={18} /> Menu
          </summary>
          <nav className="mt-4 grid grid-cols-2 gap-3 border-t border-neutral-200 pt-4 text-xs font-semibold uppercase tracking-[0.12em]">
            <Link href="/search">New in</Link>
            <Link href="/search">Dresses</Link>
            <Link href="/search">Denim</Link>
            <Link href="/search">Occasion</Link>
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`}>{cat.name}</Link>
            ))}
          </nav>
        </details>

        <div className="mt-4 md:hidden">
          <Suspense fallback={null}>
            <SearchBar />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
